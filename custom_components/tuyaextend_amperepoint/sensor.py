from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import (
    PERCENTAGE,
    UnitOfElectricCurrent,
    UnitOfElectricPotential,
    UnitOfEnergy,
    UnitOfPower,
    UnitOfTemperature,
    UnitOfTime,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.entity import EntityCategory

from .const import CONF_SOURCE_RAW_DP, DOMAIN
from .coordinator import AmperePointCoordinator
from .entity import AmperePointEntity
from .planner import AmperePointPlanner


@dataclass(frozen=True, kw_only=True)
class AmperePointSensorDescription(SensorEntityDescription):
    value_fn: Callable[[dict[str, Any]], Any]


# Created only for entries whose PV sources can be configured.
PV_SENSOR_KEYS = frozenset({"pv_surplus", "session_pv_energy", "session_pv_share", "daily_pv_energy"})

SENSORS: tuple[AmperePointSensorDescription, ...] = (
    AmperePointSensorDescription(
        key="power_energy",
        translation_key="power_energy",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        state_class=SensorStateClass.TOTAL_INCREASING,
        entity_category=EntityCategory.DIAGNOSTIC,
        suggested_display_precision=3,
        value_fn=lambda data: data.get("power_energy_kwh"),
    ),
    AmperePointSensorDescription(
        key="charging_energy",
        translation_key="charging_energy",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        state_class=SensorStateClass.TOTAL_INCREASING,
        suggested_display_precision=3,
        value_fn=lambda data: data.get("charging_energy_kwh"),
    ),
    AmperePointSensorDescription(
        key="status",
        translation_key="status",
        icon="mdi:ev-station",
        value_fn=lambda data: data.get("status"),
    ),
    AmperePointSensorDescription(
        key="power",
        translation_key="power",
        native_unit_of_measurement=UnitOfPower.KILO_WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        value_fn=lambda data: data.get("power_kw"),
    ),
    AmperePointSensorDescription(
        key="session_energy",
        translation_key="session_energy",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        # Session snapshots are not a continuous consumption series.
        suggested_display_precision=2,
        value_fn=lambda data: data.get("session_energy_kwh"),
    ),
    AmperePointSensorDescription(
        key="total_energy",
        translation_key="total_energy",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        # Legacy raw DP1 can reset on Q/VE; use charging_energy for statistics.
        suggested_display_precision=2,
        value_fn=lambda data: data.get("total_energy_kwh"),
    ),
    AmperePointSensorDescription(
        key="last_session_energy",
        translation_key="last_session_energy",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        suggested_display_precision=2,
        value_fn=lambda data: data.get("last_session_energy_kwh"),
    ),
    AmperePointSensorDescription(
        key="temperature",
        translation_key="temperature",
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        device_class=SensorDeviceClass.TEMPERATURE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda data: data.get("temperature_c"),
    ),
    AmperePointSensorDescription(
        key="cp_voltage",
        translation_key="cp_voltage",
        native_unit_of_measurement=UnitOfElectricPotential.VOLT,
        device_class=SensorDeviceClass.VOLTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        entity_category=EntityCategory.DIAGNOSTIC,
        suggested_display_precision=1,
        value_fn=lambda data: data.get("cp_voltage_v"),
    ),
    AmperePointSensorDescription(
        key="session_duration",
        translation_key="session_duration",
        native_unit_of_measurement=UnitOfTime.MINUTES,
        device_class=SensorDeviceClass.DURATION,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        value_fn=lambda data: data.get("session_duration_min"),
    ),
    AmperePointSensorDescription(
        key="pv_surplus",
        translation_key="pv_surplus",
        native_unit_of_measurement=UnitOfPower.WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda data: data.get("surplus_available_w"),
    ),
    # The solar energies are a share of charging_energy, so like the session
    # energies they carry no statistics state class: only the canonical meter
    # may be offered to HA Energy, where a second one would count twice.
    AmperePointSensorDescription(
        key="session_pv_energy",
        translation_key="session_pv_energy",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        suggested_display_precision=2,
        value_fn=lambda data: data.get("session_pv_energy_kwh"),
    ),
    AmperePointSensorDescription(
        key="session_pv_share",
        translation_key="session_pv_share",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda data: data.get("session_pv_share_pct"),
    ),
    AmperePointSensorDescription(
        key="daily_pv_energy",
        translation_key="daily_pv_energy",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        suggested_display_precision=2,
        value_fn=lambda data: data.get("daily_pv_energy_kwh"),
    ),
    AmperePointSensorDescription(
        key="session_cost",
        translation_key="session_cost",
        device_class=SensorDeviceClass.MONETARY,
        # A current-session estimate is not an accumulating money counter.
        suggested_display_precision=2,
        value_fn=lambda data: data.get("session_cost"),
    ),
    AmperePointSensorDescription(
        key="tariff",
        translation_key="tariff",
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=4,
        value_fn=lambda data: data.get("tariff"),
    ),
    AmperePointSensorDescription(
        key="phase_count",
        translation_key="phase_count",
        icon="mdi:sine-wave",
        value_fn=lambda data: data.get("phase_count"),
    ),
    AmperePointSensorDescription(
        key="error",
        translation_key="error",
        icon="mdi:alert-circle-outline",
        value_fn=lambda data: data.get("error"),
    ),
    AmperePointSensorDescription(
        key="system_version",
        translation_key="system_version",
        icon="mdi:chip",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda data: data.get("system_version"),
    ),
    AmperePointSensorDescription(
        key="raw_dp",
        translation_key="raw_dp",
        icon="mdi:database-search",
        entity_category=EntityCategory.DIAGNOSTIC,
        value_fn=lambda data: data.get("raw_dp_count"),
    ),
    AmperePointSensorDescription(
        key="voltage_l1",
        translation_key="voltage_l1",
        native_unit_of_measurement=UnitOfElectricPotential.VOLT,
        device_class=SensorDeviceClass.VOLTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda data: data.get("voltage_l1"),
    ),
    AmperePointSensorDescription(
        key="voltage_l2",
        translation_key="voltage_l2",
        native_unit_of_measurement=UnitOfElectricPotential.VOLT,
        device_class=SensorDeviceClass.VOLTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda data: data.get("voltage_l2"),
    ),
    AmperePointSensorDescription(
        key="voltage_l3",
        translation_key="voltage_l3",
        native_unit_of_measurement=UnitOfElectricPotential.VOLT,
        device_class=SensorDeviceClass.VOLTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=0,
        value_fn=lambda data: data.get("voltage_l3"),
    ),
    AmperePointSensorDescription(
        key="current_l1",
        translation_key="current_l1",
        native_unit_of_measurement=UnitOfElectricCurrent.AMPERE,
        device_class=SensorDeviceClass.CURRENT,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        value_fn=lambda data: data.get("current_l1"),
    ),
    AmperePointSensorDescription(
        key="current_l2",
        translation_key="current_l2",
        native_unit_of_measurement=UnitOfElectricCurrent.AMPERE,
        device_class=SensorDeviceClass.CURRENT,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        value_fn=lambda data: data.get("current_l2"),
    ),
    AmperePointSensorDescription(
        key="current_l3",
        translation_key="current_l3",
        native_unit_of_measurement=UnitOfElectricCurrent.AMPERE,
        device_class=SensorDeviceClass.CURRENT,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=1,
        value_fn=lambda data: data.get("current_l3"),
    ),
    AmperePointSensorDescription(
        key="power_l1",
        translation_key="power_l1",
        native_unit_of_measurement=UnitOfPower.KILO_WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        value_fn=lambda data: data.get("power_l1"),
    ),
    AmperePointSensorDescription(
        key="power_l2",
        translation_key="power_l2",
        native_unit_of_measurement=UnitOfPower.KILO_WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        value_fn=lambda data: data.get("power_l2"),
    ),
    AmperePointSensorDescription(
        key="power_l3",
        translation_key="power_l3",
        native_unit_of_measurement=UnitOfPower.KILO_WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        value_fn=lambda data: data.get("power_l3"),
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    coordinator: AmperePointCoordinator = hass.data[DOMAIN][entry.entry_id]
    surplus = getattr(coordinator, "supports_surplus", True)
    entities: list[SensorEntity] = [
        AmperePointSensor(coordinator, description)
        for description in SENSORS
        if surplus or description.key not in PV_SENSOR_KEYS
    ]
    if planner := getattr(coordinator, "planner", None):
        entities.append(AmperePointPlannerSensor(coordinator, planner))
    async_add_entities(entities)


class AmperePointSensor(AmperePointEntity, SensorEntity):
    entity_description: AmperePointSensorDescription

    def __init__(
        self,
        coordinator: AmperePointCoordinator,
        description: AmperePointSensorDescription,
    ) -> None:
        super().__init__(coordinator, description)
        self._attr_native_unit_of_measurement = description.native_unit_of_measurement

    @property
    def native_value(self) -> Any:
        return self.entity_description.value_fn(self.coordinator.data)

    @property
    def available(self) -> bool:
        if self.entity_description.key in {"charging_energy", "power_energy"}:
            return super().available and self.native_value is not None
        return super().available

    @property
    def native_unit_of_measurement(self) -> str | None:
        if self.entity_description.key == "session_cost":
            return self.coordinator.data.get("currency")
        if self.entity_description.key == "tariff":
            return f"{self.coordinator.data.get('currency', '')}/kWh".strip()
        return super().native_unit_of_measurement

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        if self.entity_description.key == "power_energy":
            return {
                "measurement_method": "power_estimate",
                "incomplete_history": self.coordinator.data.get("power_energy_incomplete", True),
                "power_validation": self.coordinator.data.get("power_validation"),
            }
        if self.entity_description.key == "charging_energy":
            data = self.coordinator.data
            return {
                "measurement_method": data.get("charging_energy_method"),
                "data_quality": data.get("charging_energy_quality"),
                "incomplete_history": data.get("charging_energy_incomplete", False),
                "recording_since": data.get("charging_energy_since"),
                "power_validation": data.get("power_validation"),
                "correction_count": data.get("energy_corrections", 0),
                "excluded_energy_kwh": data.get("excluded_energy_kwh", 0),
                "power_tolerance_percent": 10,
            }
        if self.entity_description.key == "pv_surplus":
            # The dashboard's solar section reads the decision and the flows here.
            data = self.coordinator.data
            return {key: data.get(key) for key in (
                "surplus_mode", "surplus_state", "surplus_reason", "surplus_charging",
                "surplus_current_a", "pv_power_w", "grid_power_w", "house_power_w",
                "battery_power_w", "battery_soc",
            )}
        if self.entity_description.key != "raw_dp":
            return None

        raw_dp = self.coordinator.data.get("raw_dp", {})
        metadata = self.coordinator.data.get("dp_metadata", {})
        attributes: dict[str, Any] = {
            "product_id": self.coordinator.data.get("product_id"),
            "local_host": self.coordinator.data.get("local_host"),
            "read_only": self.coordinator.data.get("read_only", False),
            "local_switch_observed": self.coordinator.data.get("local_switch_observed"),
            "local_diagnostics": self.coordinator.data.get("local_diagnostics", []),
            "local_dp_count": self.coordinator.data.get("local_dp_count"),
            "local_command_status": self.coordinator.data.get("local_command_status"),
            "local_command_error": self.coordinator.data.get("local_command_error"),
            "source_type": self.coordinator.data.get("source_type"),
            "source_online": self.coordinator.data.get("source_online"),
            "raw_dp": raw_dp,
            "dp_metadata": metadata,
        }
        attributes.update({f"raw_{code}": value for code, value in raw_dp.items()})

        source = self.coordinator.native_source
        if source is not None:
            attributes.update(
                {
                    "forward_energy_total_kwh": source.scaled("forward_energy_total"),
                    "power_total_kw": source.scaled("power_total"),
                    "charge_current_a": source.scaled("charge_cur_set"),
                    "energy_charge_kwh": source.scaled("energy_charge"),
                    "temp_current_c": source.scaled("temp_current"),
                    "charge_energy_once_kwh": source.scaled("charge_energy_once"),
                }
            )
        else:
            source_entity = self.coordinator._config(CONF_SOURCE_RAW_DP)
            source_state = (
                self.hass.states.get(source_entity) if source_entity else None
            )
            if source_state is not None:
                attributes.update(
                    {
                        key: value
                        for key, value in source_state.attributes.items()
                        if key not in {"friendly_name", "icon"}
                    }
                )
        return attributes


PLANNER_DESCRIPTION = AmperePointSensorDescription(
    key="planner",
    translation_key="planner",
    icon="mdi:calendar-clock",
    value_fn=lambda data: None,
)


class AmperePointPlannerSensor(AmperePointEntity, SensorEntity):
    def __init__(
        self,
        coordinator: AmperePointCoordinator,
        planner: AmperePointPlanner,
    ) -> None:
        super().__init__(coordinator, PLANNER_DESCRIPTION)
        self.planner = planner

    async def async_added_to_hass(self) -> None:
        await super().async_added_to_hass()
        self.async_on_remove(self.planner.async_add_listener(self.async_write_ha_state))

    @property
    def native_value(self) -> str:
        return self.planner.state

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self.planner.snapshot()
