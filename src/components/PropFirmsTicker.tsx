const FIRMS: { name: string; domain: string }[] = [
  { name: "FTMO", domain: "ftmo.com" },
  { name: "FundedNext", domain: "fundednext.com" },
  { name: "The Funded Trader", domain: "thefundedtraderprogram.com" },
  { name: "E8 Markets", domain: "e8markets.com" },
  { name: "Topstep", domain: "topstep.com" },
  { name: "Apex Trader Funding", domain: "apextraderfunding.com" },
  { name: "TakeProfit Trader", domain: "takeprofittrader.com" },
  { name: "Earn2Trade", domain: "earn2trade.com" },
  { name: "Maven Trading", domain: "maventrading.com" },
  { name: "Alpha Capital", domain: "alphacapitalgroup.uk" },
  { name: "Funded Engineer", domain: "fundedengineer.com" },
  { name: "Blueberry Funded", domain: "blueberryfunded.com" },
  { name: "City Traders Imperium", domain: "citytradersimperium.com" },
  { name: "OFP Funding", domain: "ofpfunding.com" },
  { name: "Bybit", domain: "bybit.com" },
  { name: "Binance", domain: "binance.com" },
  { name: "Crypto Fund Trader", domain: "cryptofundtrader.com" },
  { name: "Hola Prime", domain: "holaprime.com" },
  { name: "FundedBull", domain: "fundedbull.com" },
  { name: "MyFundedFX", domain: "myfundedfx.com" },
];

export function PropFirmsTicker() {
  const row = (
    <div className="flex items-center shrink-0" style={{ gap: 48, paddingRight: 48 }}>
      {FIRMS.map((f, i) => (
        <div
          key={i}
          className="flex items-center gap-3 whitespace-nowrap"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          <img
            src={`https://logo.clearbit.com/${f.domain}`}
            alt={f.name}
            loading="lazy"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
            style={{
              width: 22, height: 22, borderRadius: 6, objectFit: "contain",
              background: "rgba(255,255,255,0.95)", padding: 2,
            }}
          />
          <span className="font-display" style={{ fontSize: 14, letterSpacing: "0.08em" }}>
            {f.name}
          </span>
        </div>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y border-white/5 py-5" style={{ background: "rgba(255,255,255,0.02)" }}>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10"
        style={{ width: 80, background: "linear-gradient(to right, #0A0A0A, transparent)" }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10"
        style={{ width: 80, background: "linear-gradient(to left, #0A0A0A, transparent)" }}
      />
      <div className="text-[10px] uppercase tracking-[0.3em] text-teal/70 px-6 mb-3">
        Compatible with the world's top prop firms
      </div>
      <div className="flex" style={{ animation: "tickerScroll 60s linear infinite", width: "max-content" }}>
        {row}
        {row}
      </div>
    </div>
  );
}
