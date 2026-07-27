import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const API_BASE = "https://open.er-api.com/v6";

function currencyName(code) {
  try {
    const name = new Intl.DisplayNames(["en"], { type: "currency" }).of(code);
    return name || code;
  } catch {
    return code;
  }
}

export async function GET() {
  try {
    const response = await fetch(`${API_BASE}/latest/USD`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Could not load currency list." },
        { status: 502 },
      );
    }

    const data = await response.json();
    if (data.result !== "success" || !data.rates) {
      return NextResponse.json(
        { error: "Could not load currency list." },
        { status: 502 },
      );
    }

    const currencies = {};
    for (const code of Object.keys(data.rates)) {
      currencies[code] = currencyName(code);
    }

    // Ensure base currency is present.
    currencies.USD = currencyName("USD");

    return NextResponse.json(currencies);
  } catch (error) {
    console.error("Currency list proxy failed:", error);
    return NextResponse.json(
      { error: "Could not load currency list." },
      { status: 502 },
    );
  }
}
