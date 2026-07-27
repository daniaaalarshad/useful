import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const API_BASE = "https://open.er-api.com/v6";
const CODE_PATTERN = /^[A-Z]{3}$/;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const amount = Number(searchParams.get("amount"));
    const from = String(searchParams.get("from") ?? "").toUpperCase();
    const to = String(searchParams.get("to") ?? "").toUpperCase();

    if (!Number.isFinite(amount)) {
      return NextResponse.json(
        { error: "Enter a valid amount." },
        { status: 400 },
      );
    }

    if (!CODE_PATTERN.test(from) || !CODE_PATTERN.test(to)) {
      return NextResponse.json(
        { error: "Invalid currency code." },
        { status: 400 },
      );
    }

    if (from === to) {
      return NextResponse.json({
        amount,
        base: from,
        date: null,
        rates: { [to]: amount },
      });
    }

    const response = await fetch(`${API_BASE}/latest/${from}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Could not fetch exchange rate." },
        { status: 502 },
      );
    }

    const data = await response.json();
    if (data.result !== "success" || data.rates?.[to] == null) {
      return NextResponse.json(
        { error: "Exchange rate unavailable for that pair." },
        { status: 502 },
      );
    }

    const rate = data.rates[to];
    const converted = amount * rate;
    const date =
      typeof data.time_last_update_utc === "string"
        ? data.time_last_update_utc.slice(0, 16)
        : null;

    return NextResponse.json({
      amount,
      base: from,
      date,
      rates: { [to]: converted },
    });
  } catch (error) {
    console.error("Currency convert proxy failed:", error);
    return NextResponse.json(
      { error: "Could not fetch exchange rate." },
      { status: 502 },
    );
  }
}
