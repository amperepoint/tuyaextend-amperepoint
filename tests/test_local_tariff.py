"""LAN entries set the session-cost tariff without contacting the charger."""
import json
from pathlib import Path
import sys
from types import SimpleNamespace
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).parent))
from support import load_integration_module, install_homeassistant_stubs  # noqa: E402

SELECTOR = SimpleNamespace(
    EntitySelector=lambda config: str, EntitySelectorConfig=lambda **kw: kw,
    TextSelector=lambda config: str, TextSelectorConfig=lambda **kw: kw,
    TextSelectorType=SimpleNamespace(PASSWORD="password"))

install_homeassistant_stubs()
if not hasattr(sys.modules["homeassistant.helpers"], "selector"):
    sys.modules["homeassistant.helpers"].selector = SELECTOR
flow_module = load_integration_module("local_flow")
const = load_integration_module("const")
ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components/tuyaextend_amperepoint"
LAN_DATA = {"source_integration": "amperepoint_local", "local_device_id": "test-device",
            "local_key": "0123456789abcdef", "local_host": "192.168.0.253",
            "local_protocol": "3.5", "name": "Test PRIME"}


class Options(flow_module.NativeLocalOptionsMixin):
    def __init__(self, data, options=None):
        self.changes, self.reloaded = [], []

        async def reload(entry_id):
            self.reloaded.append(entry_id)

        self._config_entry = SimpleNamespace(entry_id="lan-entry", data=data, options=options or {})
        self.hass = SimpleNamespace(config_entries=SimpleNamespace(
            async_update_entry=lambda entry, **kw: self.changes.append(kw), async_reload=reload))

    def async_show_form(self, **kw): return {"type": "form", **kw}
    def async_show_menu(self, **kw): return {"type": "menu", **kw}
    def async_abort(self, **kw): return {"type": "abort", **kw}


class TariffOptionsTests(unittest.IsolatedAsyncioTestCase):
    async def test_menu_offers_connection_and_tariff(self):
        result = await Options(LAN_DATA).async_step_local_options()
        self.assertEqual(result["step_id"], "local_options")
        self.assertEqual(result["menu_options"], ["local_connection", "local_tariff"])

    async def test_form_starts_from_the_defaults_the_cost_uses(self):
        with patch.object(flow_module, "selector", SELECTOR):
            form = await Options(LAN_DATA).async_step_local_tariff()
        values = form["data_schema"]({})
        self.assertEqual(values[const.CONF_TARIFF_VALUE], const.DEFAULT_TARIFF_VALUE)
        self.assertEqual(values[const.CONF_CURRENCY], const.DEFAULT_CURRENCY)
        self.assertNotIn(const.CONF_TARIFF_ENTITY, values)

    async def test_saving_keeps_the_tariff_in_data_without_reading_the_charger(self):
        flow = Options(LAN_DATA, options={const.CONF_TARIFF_VALUE: 9.9, "other": 1})
        with patch.object(flow_module, "read_local") as read:
            result = await flow.async_step_local_tariff({
                const.CONF_TARIFF_VALUE: "0.95", const.CONF_CURRENCY: " PLN ",
                const.CONF_TARIFF_ENTITY: "sensor.g12_price"})
        read.assert_not_called()
        self.assertEqual(result["reason"], "local_tariff_updated")
        data = flow.changes[0]["data"]
        self.assertEqual(data[const.CONF_TARIFF_VALUE], 0.95)
        self.assertEqual(data[const.CONF_CURRENCY], "PLN")
        self.assertEqual(data[const.CONF_TARIFF_ENTITY], "sensor.g12_price")
        self.assertEqual(data["local_host"], "192.168.0.253")
        # A stale option copy would override the new value in the coordinator.
        self.assertEqual(flow.changes[0]["options"], {"other": 1})
        self.assertEqual(flow.reloaded, ["lan-entry"])

    async def test_clearing_the_entity_removes_it(self):
        flow = Options({**LAN_DATA, const.CONF_TARIFF_ENTITY: "sensor.old"})
        await flow.async_step_local_tariff({const.CONF_TARIFF_VALUE: 1.0, const.CONF_CURRENCY: "PLN"})
        self.assertNotIn(const.CONF_TARIFF_ENTITY, flow.changes[0]["data"])

    def test_connection_update_keeps_the_tariff(self):
        data = flow_module.local_entry_data(
            {**LAN_DATA, const.CONF_TARIFF_VALUE: 0.95, const.CONF_CURRENCY: "EUR"},
            {**LAN_DATA, "local_family": "prime_split"})
        self.assertEqual(data[const.CONF_TARIFF_VALUE], 0.95)
        self.assertEqual(data[const.CONF_CURRENCY], "EUR")

    def test_translations_name_the_new_steps(self):
        for path in ("strings.json", "translations/en.json", "translations/pl.json"):
            translations = json.loads((COMPONENT / path).read_text(encoding="utf-8"))
            steps = translations["options"]["step"]
            self.assertEqual(set(steps["local_options"]["menu_options"]),
                             {"local_connection", "local_tariff"})
            self.assertEqual(set(steps["local_tariff"]["data"]),
                             {const.CONF_TARIFF_VALUE, const.CONF_CURRENCY, const.CONF_TARIFF_ENTITY})
            self.assertIn("local_tariff_updated", translations["options"]["abort"])

    def test_lan_options_open_the_menu(self):
        source = (COMPONENT / "config_flow.py").read_text(encoding="utf-8")
        self.assertIn("return await self.async_step_local_options()", source)


if __name__ == "__main__":
    unittest.main()
