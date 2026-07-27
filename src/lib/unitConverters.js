export const unitConverters = {
  length: {
    defaults: { from: "m", to: "ft" },
    units: [
      { id: "mm", label: "Millimeters (mm)", toBase: 0.001 },
      { id: "cm", label: "Centimeters (cm)", toBase: 0.01 },
      { id: "m", label: "Meters (m)", toBase: 1 },
      { id: "km", label: "Kilometers (km)", toBase: 1000 },
      { id: "in", label: "Inches (in)", toBase: 0.0254 },
      { id: "ft", label: "Feet (ft)", toBase: 0.3048 },
      { id: "yd", label: "Yards (yd)", toBase: 0.9144 },
      { id: "mi", label: "Miles (mi)", toBase: 1609.344 },
    ],
    convert(value, fromId, toId) {
      const from = this.units.find((unit) => unit.id === fromId);
      const to = this.units.find((unit) => unit.id === toId);
      if (!from || !to) return null;
      return (value * from.toBase) / to.toBase;
    },
  },
  weight: {
    defaults: { from: "kg", to: "lb" },
    units: [
      { id: "mg", label: "Milligrams (mg)", toBase: 0.001 },
      { id: "g", label: "Grams (g)", toBase: 1 },
      { id: "kg", label: "Kilograms (kg)", toBase: 1000 },
      { id: "oz", label: "Ounces (oz)", toBase: 28.349523125 },
      { id: "lb", label: "Pounds (lb)", toBase: 453.59237 },
      { id: "st", label: "Stone (st)", toBase: 6350.29318 },
    ],
    convert(value, fromId, toId) {
      const from = this.units.find((unit) => unit.id === fromId);
      const to = this.units.find((unit) => unit.id === toId);
      if (!from || !to) return null;
      return (value * from.toBase) / to.toBase;
    },
  },
  temperature: {
    defaults: { from: "C", to: "F" },
    units: [
      { id: "C", label: "Celsius (°C)" },
      { id: "F", label: "Fahrenheit (°F)" },
      { id: "K", label: "Kelvin (K)" },
    ],
    toKelvin(value, fromId) {
      if (fromId === "C") return value + 273.15;
      if (fromId === "F") return ((value - 32) * 5) / 9 + 273.15;
      if (fromId === "K") return value;
      return null;
    },
    fromKelvin(value, toId) {
      if (toId === "C") return value - 273.15;
      if (toId === "F") return ((value - 273.15) * 9) / 5 + 32;
      if (toId === "K") return value;
      return null;
    },
    convert(value, fromId, toId) {
      const kelvin = this.toKelvin(value, fromId);
      if (kelvin == null) return null;
      return this.fromKelvin(kelvin, toId);
    },
  },
};

export function formatConvertedValue(value) {
  if (!Number.isFinite(value)) return "";

  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 0.0001 || abs >= 1_000_000)) {
    return value.toExponential(6);
  }

  return Number(value.toPrecision(10)).toString();
}
