"use client";

import { useEffect, useState } from "react";

const PRIORITY = [
  "USD",
  "EUR",
  "GBP",
  "PKR",
  "JPY",
  "CAD",
  "AUD",
  "CHF",
  "CNY",
  "INR",
  "NZD",
  "SEK",
  "NOK",
  "DKK",
  "PLN",
  "MXN",
  "BRL",
  "ZAR",
  "HKD",
  "SGD",
  "KRW",
  "TRY",
];

function sortCurrencyCodes(codes) {
  const prioritySet = new Set(PRIORITY);
  const prioritized = PRIORITY.filter((code) => codes.includes(code));
  const rest = codes
    .filter((code) => !prioritySet.has(code))
    .sort((a, b) => a.localeCompare(b));
  return [...prioritized, ...rest];
}

function formatMoney(value, currency) {
  if (!Number.isFinite(value)) return "";

  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: 6,
    }).format(value);
  } catch {
    return `${value.toFixed(4)} ${currency}`;
  }
}

export function CurrencyConverter() {
  const [currencies, setCurrencies] = useState([]);
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [result, setResult] = useState(null);
  const [rateDate, setRateDate] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCurrencies() {
      try {
        const response = await fetch("/api/currency/currencies");
        if (!response.ok) {
          const data = await response.json().catch(() => null);
          throw new Error(data?.error ?? "Could not load currency list.");
        }

        const data = await response.json();
        const codes = sortCurrencyCodes(Object.keys(data));
        const list = codes.map((code) => ({
          code,
          label: `${code} — ${data[code]}`,
        }));

        if (!cancelled) {
          setCurrencies(list);
          setStatus("ready");
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setError(
            err instanceof Error ? err.message : "Could not load currencies.",
          );
        }
      }
    }

    void loadCurrencies();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (currencies.length === 0) return;

    const numeric = Number(amount);
    if (amount.trim() === "" || !Number.isFinite(numeric)) {
      setResult(null);
      setRateDate(null);
      setError(null);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          amount: String(numeric),
          from: fromCurrency,
          to: toCurrency,
        });
        const response = await fetch(`/api/currency/convert?${params}`);

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          throw new Error(data?.error ?? "Could not fetch exchange rate.");
        }

        const data = await response.json();
        const converted = data.rates?.[toCurrency];

        if (converted == null) {
          throw new Error("Exchange rate unavailable for that pair.");
        }

        if (!cancelled) {
          setResult(converted);
          setRateDate(data.date ?? null);
          setError(null);
          setStatus("ready");
        }
      } catch (err) {
        if (!cancelled) {
          setResult(null);
          setRateDate(null);
          setError(err instanceof Error ? err.message : "Conversion failed.");
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [amount, currencies.length, fromCurrency, toCurrency]);

  function swapCurrencies() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  }

  const formatted = result == null ? "" : formatMoney(result, toCurrency);

  return (
    <div className="converter unit-converter">
      <div className="unit-panel">
        <label className="unit-field">
          <span className="field-label">Amount</span>
          <input
            className="unit-input"
            type="number"
            inputMode="decimal"
            min="0"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter amount"
            disabled={status === "loading"}
          />
        </label>

        <div className="unit-pair">
          <label className="unit-field">
            <span className="field-label">From</span>
            <select
              className="unit-select"
              value={fromCurrency}
              onChange={(event) => setFromCurrency(event.target.value)}
              disabled={currencies.length === 0}
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className="btn btn-secondary unit-swap"
            onClick={swapCurrencies}
            disabled={currencies.length === 0}
          >
            Swap
          </button>

          <label className="unit-field">
            <span className="field-label">To</span>
            <select
              className="unit-select"
              value={toCurrency}
              onChange={(event) => setToCurrency(event.target.value)}
              disabled={currencies.length === 0}
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="unit-result">
        <p className="ip-label">Result</p>
        {status === "loading" ? (
          <p className="unit-result-value muted">Loading currencies…</p>
        ) : null}

        {status !== "loading" && formatted ? (
          <>
            <p className="unit-result-value">{formatted}</p>
            <p className="ip-meta">
              {amount} {fromCurrency} = {formatted}
              {rateDate ? ` · rates from ${rateDate}` : ""}
            </p>
          </>
        ) : null}

        {status !== "loading" && !formatted && !error ? (
          <p className="unit-result-value muted">Enter a valid amount</p>
        ) : null}
      </div>

      {error ? <p className="error-message">{error}</p> : null}
      <p className="ip-note">
        Live mid-market rates. Includes major world currencies such as PKR.
      </p>
    </div>
  );
}
