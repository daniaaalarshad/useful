"use client";

import { useState } from "react";
import { formatConvertedValue, unitConverters } from "@/lib/unitConverters";

export function UnitConverter({ kind }) {
  const config = unitConverters[kind];

  const [amount, setAmount] = useState("1");
  const [fromUnit, setFromUnit] = useState(config.defaults.from);
  const [toUnit, setToUnit] = useState(config.defaults.to);

  const numeric = Number(amount);
  const result =
    amount.trim() === "" || !Number.isFinite(numeric)
      ? null
      : config.convert(numeric, fromUnit, toUnit);

  const formatted = result == null ? "" : formatConvertedValue(result);
  const fromLabel =
    config.units.find((unit) => unit.id === fromUnit)?.label ?? fromUnit;
  const toLabel =
    config.units.find((unit) => unit.id === toUnit)?.label ?? toUnit;

  function swapUnits() {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  }

  return (
    <div className="converter unit-converter">
      <div className="unit-panel">
        <label className="unit-field">
          <span className="field-label">Value</span>
          <input
            className="unit-input"
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter a number"
          />
        </label>

        <div className="unit-pair">
          <label className="unit-field">
            <span className="field-label">From</span>
            <select
              className="unit-select"
              value={fromUnit}
              onChange={(event) => setFromUnit(event.target.value)}
            >
              {config.units.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="btn btn-secondary unit-swap"
            onClick={swapUnits}
          >
            Swap
          </button>

          <label className="unit-field">
            <span className="field-label">To</span>
            <select
              className="unit-select"
              value={toUnit}
              onChange={(event) => setToUnit(event.target.value)}
            >
              {config.units.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="unit-result">
        <p className="ip-label">Result</p>
        {formatted ? (
          <>
            <p className="unit-result-value">{formatted}</p>
            <p className="ip-meta">
              {amount} {fromLabel} = {formatted} {toLabel}
            </p>
          </>
        ) : (
          <p className="unit-result-value muted">Enter a valid number</p>
        )}
      </div>
    </div>
  );
}
