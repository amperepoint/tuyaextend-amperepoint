"""Onboarding for the integration-owned LAN source (no Tuya Local required)."""
from __future__ import annotations

import voluptuous as vol
from homeassistant.helpers import selector, device_registry as dr

from .const import (DOMAIN, CONF_SOURCE_PHYSICAL_IDS, CONF_CURRENCY, CONF_TARIFF_ENTITY,
                    CONF_TARIFF_VALUE, DEFAULT_CURRENCY, DEFAULT_TARIFF_VALUE)
from .local_source import (LOCAL_SOURCE, LOCAL_FIELDS, CONTROL_PROFILES,
                           LocalConnectionError, read_local, control_supported,
                           detected_control_profile, discover_device)
from .setup_diagnostics import describe_response
from .setup_diagnostics_download import create_download


def diagnostic_form(flow, step, schema, error, config):
    """Keep retry fields usable and offer a download without creating an entry."""
    url = create_download(flow.hass, error, config, step)
    return flow.async_show_form(
        step_id=f"{step}_error", errors={"base": str(error)}, data_schema=schema,
        description_placeholders={"diagnostic_url": url},
    )


def import_schema(candidates, user_input=None):
    current = user_input or {}
    device_field = vol.Required("local_device_id", default=current["local_device_id"]) if current.get("local_device_id") in candidates else vol.Required("local_device_id")
    return vol.Schema({
        device_field: vol.In({k: v["name"] for k, v in candidates.items()}),
        vol.Optional("local_host", default=current.get("local_host", "")): str,
    })


def local_schema(current=None, *, options=False):
    current = current or {}
    fields = {}
    if not options:
        fields[vol.Required("name", default=current.get("name", "Wallbox PRIME - Local"))] = str
        fields[vol.Required("local_device_id", default=current.get("local_device_id", ""))] = str
    key_marker = vol.Optional("local_key") if options else vol.Required("local_key")
    fields[key_marker] = selector.TextSelector(selector.TextSelectorConfig(type=selector.TextSelectorType.PASSWORD))
    fields[vol.Optional("local_host", default=current.get("local_host", ""))] = str
    fields[vol.Required("local_protocol", default=current.get("local_protocol", "3.5"))] = vol.In(["3.5", "3.4", "3.3"])
    if options:
        fields[vol.Optional("enable_test_controls", default=current.get("local_control_profile") in CONTROL_PROFILES)] = bool
    return vol.Schema(fields)


TARIFF_KEYS = (CONF_TARIFF_VALUE, CONF_CURRENCY, CONF_TARIFF_ENTITY)


def tariff_schema(current=None):
    """Session-cost settings; they never touch the charger, so no LAN read is needed."""
    current = current or {}
    entity = current.get(CONF_TARIFF_ENTITY)
    # A suggested value, unlike a default, can be cleared in the form.
    entity_marker = (vol.Optional(CONF_TARIFF_ENTITY, description={"suggested_value": entity})
                     if entity else vol.Optional(CONF_TARIFF_ENTITY))
    return vol.Schema({
        vol.Required(CONF_TARIFF_VALUE, default=current.get(CONF_TARIFF_VALUE, DEFAULT_TARIFF_VALUE)):
            vol.All(vol.Coerce(float), vol.Range(min=0)),
        vol.Required(CONF_CURRENCY, default=current.get(CONF_CURRENCY, DEFAULT_CURRENCY)): str,
        entity_marker: selector.EntitySelector(
            selector.EntitySelectorConfig(domain=["sensor", "input_number"])),
    })


def cloud_candidates(hass):
    """Read keys from an already authorized HA runtime; never call the cloud here."""
    result = {}
    for entry in hass.config_entries.async_entries("tuya"):
        manager = getattr(getattr(entry, "runtime_data", None), "manager", None)
        for device in getattr(manager, "device_map", {}).values():
            if not getattr(device, "local_key", None):
                continue
            name = str(getattr(device, "name", ""))
            if getattr(device, "category", "") != "qccdz" and not any(
                text in name.lower() for text in ("wallbox", "prime", "ev charger", "ampere")
            ):
                continue
            result[device.id] = {"name": name, "local_device_id": device.id,
                                 "local_key": device.local_key, "local_protocol": "3.5",
                                 "local_product_id": getattr(device, "product_id", None)}
    return result


def existing_physical_entry(hass, device_id):
    registry = dr.async_get(hass)
    for entry in hass.config_entries.async_entries(DOMAIN):
        config = {**entry.data, **entry.options}
        if config.get("local_device_id") == device_id or device_id in config.get(CONF_SOURCE_PHYSICAL_IDS, []):
            return entry
        source_id = config.get("source_device_id")
        source = registry.async_get(source_id) if registry and source_id else None
        if source and any(str(identifier[-1]) == device_id for identifier in source.identifiers):
            return entry
    return None


def local_entry_data(previous, credentials):
    # Do not leave cloud/entity command routes behind when migrating an entry.
    data = {k: v for k, v in previous.items()
            if not k.startswith("source_") and k not in LOCAL_FIELDS}
    connection = {key: credentials[key] for key in (*LOCAL_FIELDS, "local_family", "local_control_profile", "local_product_id", "name")
                  if key in credentials}
    return {**data, **connection, "model": "prime", "source_integration": LOCAL_SOURCE,
            CONF_SOURCE_PHYSICAL_IDS: [credentials["local_device_id"]]}


class NativeLocalFlowMixin:
    async def async_step_local(self, user_input=None):
        self._local_candidates = cloud_candidates(self.hass)
        menu = ["local_manual"]
        if self._local_candidates:
            menu.insert(0, "local_import")
        return self.async_show_menu(step_id="local", menu_options=menu)

    async def async_step_local_import(self, user_input=None):
        candidates = cloud_candidates(self.hass)
        errors = {}
        if user_input is not None:
            selected = candidates.get(user_input["local_device_id"])
            if selected:
                credentials = {**selected, "local_host": user_input.get("local_host", "")}
                try:
                    self._local_pending = await self._async_probe_local(credentials)
                    return await self.async_step_local_confirm()
                except LocalConnectionError as err:
                    return diagnostic_form(self, "local_import", import_schema(candidates, user_input), err, credentials)
            else:
                errors["base"] = "device_not_found"
        if not candidates:
            return await self.async_step_local_manual()
        return self.async_show_form(step_id="local_import", errors=errors,
                                    data_schema=import_schema(candidates, user_input))

    async def async_step_local_import_error(self, user_input=None):
        return await self.async_step_local_import(user_input)

    async def _async_probe_local(self, credentials):
        result = await self.hass.async_add_executor_job(read_local, credentials)
        product_id = credentials.get("local_product_id")
        if not product_id:
            # A device status response need not contain its PID. Try the local
            # discovery announcement once during setup, never on every refresh.
            try:
                discovered = await self.hass.async_add_executor_job(discover_device, credentials["local_device_id"])
                product_id = discovered.get("product_id")
            except LocalConnectionError:
                pass  # Missing diagnostic identity must not block a working LAN connection.
        return {**credentials, "local_host": result["host"], "local_family": result["family"],
                "local_product_id": product_id,
                "local_control_profile": detected_control_profile(result["dps"], result["family"])}

    async def async_step_local_manual(self, user_input=None):
        errors = {}
        if user_input is not None:
            try:
                self._local_pending = await self._async_probe_local(dict(user_input))
                return await self.async_step_local_confirm()
            except LocalConnectionError as err:
                return diagnostic_form(self, "local_manual", local_schema(user_input), err, user_input)
        return self.async_show_form(step_id="local_manual", errors=errors,
                                    data_schema=local_schema(user_input))

    async def async_step_local_manual_error(self, user_input=None):
        return await self.async_step_local_manual(user_input)

    async def async_step_local_confirm(self, user_input=None):
        pending = self._local_pending
        existing = existing_physical_entry(self.hass, pending["local_device_id"])
        if user_input is not None:
            if existing:
                data = local_entry_data({**existing.data, **existing.options}, pending)
                # Preserve saved windows but do not resume old automation simply
                # because the user switches to a newly control-capable transport.
                data["local_pause_planner"] = True
                self.hass.config_entries.async_update_entry(existing, data=data, options={})
                await self.hass.config_entries.async_reload(existing.entry_id)
                return self.async_abort(reason="local_migrated")
            await self.async_set_unique_id(f"{DOMAIN}_local_{pending['local_device_id']}")
            self._abort_if_unique_id_configured()
            return self.async_create_entry(title=pending["name"], data=local_entry_data({}, pending))
        step = "local_confirm" if pending.get("local_control_profile") else "local_confirm_read_only"
        return self.async_show_form(step_id=step, data_schema=vol.Schema({}),
                                   description_placeholders={"name": pending["name"],
                                    "host": pending["local_host"],
                                    "action": "migration" if existing else "new"})

    async def async_step_local_confirm_read_only(self, user_input=None):
        return await self.async_step_local_confirm(user_input)


class NativeLocalOptionsMixin:
    async def async_step_local_options(self, user_input=None):
        return self.async_show_menu(step_id="local_options",
                                    menu_options=["local_connection", "local_tariff"])

    async def async_step_local_tariff(self, user_input=None):
        entry = self._config_entry
        if user_input is not None:
            data = {**entry.data,
                    CONF_TARIFF_VALUE: float(user_input[CONF_TARIFF_VALUE]),
                    CONF_CURRENCY: str(user_input[CONF_CURRENCY]).strip() or DEFAULT_CURRENCY}
            if user_input.get(CONF_TARIFF_ENTITY):
                data[CONF_TARIFF_ENTITY] = user_input[CONF_TARIFF_ENTITY]
            else:
                data.pop(CONF_TARIFF_ENTITY, None)
            # LAN entries keep their settings in data; drop stale option copies.
            options = {k: v for k, v in entry.options.items() if k not in TARIFF_KEYS}
            self.hass.config_entries.async_update_entry(entry, data=data, options=options)
            await self.hass.config_entries.async_reload(entry.entry_id)
            return self.async_abort(reason="local_tariff_updated")
        return self.async_show_form(step_id="local_tariff",
                                    data_schema=tariff_schema({**entry.data, **entry.options}))

    async def async_step_local_connection(self, user_input=None):
        current = {**self._config_entry.data, **self._config_entry.options}
        errors = {}
        if user_input is not None:
            credentials = {**current, **user_input}
            if not user_input.get("local_key"):
                credentials["local_key"] = current.get("local_key", "")
            try:
                result = await self.hass.async_add_executor_job(read_local, credentials)
                credentials["local_host"] = result["host"]
                credentials["local_family"] = result["family"]
                credentials["local_control_profile"] = (
                    detected_control_profile(result["dps"], result["family"])
                    if user_input.get("enable_test_controls") else None)
                if user_input.get("enable_test_controls") and not control_supported(credentials, result["dps"], result["family"]):
                    err = LocalConnectionError("local_unsupported")
                    err.diagnostics = describe_response({"dps": result["dps"]}, credentials)
                    err.diagnostics["controls_verified"] = False
                    raise err
                self.hass.config_entries.async_update_entry(
                    self._config_entry, data=local_entry_data(current, credentials), options={})
                await self.hass.config_entries.async_reload(self._config_entry.entry_id)
                return self.async_abort(reason="local_updated")
            except LocalConnectionError as err:
                return diagnostic_form(self, "local_connection", local_schema(credentials, options=True), err, credentials)
        return self.async_show_form(step_id="local_connection", errors=errors,
                                    data_schema=local_schema(current, options=True))

    async def async_step_local_connection_error(self, user_input=None):
        return await self.async_step_local_connection(user_input)
