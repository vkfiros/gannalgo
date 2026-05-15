import { createFileRoute } from "@tanstack/react-router";

const SYMBOLS: { key: string; yf: string; label: string; decimals: number }[] = [
  { key: "XAUUSD", yf: "GC=F", label: "XAUUSD", decimals: 2 },
  { key: "XAGUSD", yf: "SI=F", label: "XAGUSD", decimals: 2 },
  { key: "BTCUSD", yf: "BTC-USD", label: "BTCUSD", decimals: 0 },
  { key: "ETHUSD", yf: "ETH-USD", label: "ETHUSD", decimals: 2 },
  { key: "USOIL", yf: "CL=F", label: "USOIL", decimals: 2 },
  { key: "NIFTY50", yf: "%5ENSEI", label: "NIFTY50", decimals: 2 },
  { key: "NASDAQ", yf: "%5EIXIC", label: "NASDAQ", decimals: 2 },
];

async function fetchOne(yf: string) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${yf}?interval=1m&range=1d`;
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`yf ${yf} ${res.status}`);
  const j: any = await res.json();
  const meta = j?.chart?.result?.[0]?.meta;
  if (!meta) throw new Error(`no meta ${yf}`);
  const price = meta.regularMarketPrice ?? meta.previousClose;
  const prev = meta.chartPreviousClose ?? meta.previousClose ?? price;
  return { price: Number(price), prev: Number(prev) };
}

export const Route = createFileRoute("/api/public/prices")({
  server: {
    handlers: {
      GET: async () => {
        const results = await Promise.all(
          SYMBOLS.map(async (s) => {
            try {
              const { price, prev } = await fetchOne(s.yf);
              const change = ((price - prev) / prev) * 100;
              return {
                key: s.key,
                label: s.label,
                price: Number(price.toFixed(s.decimals)),
                changePct: Number(change.toFixed(2)),
                up: change >= 0,
              };
            } catch {
              return { key: s.key, label: s.label, price: null, changePct: null, up: true };
            }
          })
        );
        return new Response(JSON.stringify({ updatedAt: Date.now(), prices: results }), {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=15, s-maxage=15",
            "Access-Control-Allow-Origin": "*",
          },
        });
      },
    },
  },
} as any);
