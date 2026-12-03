const assets = [
  ["BNB", "binancecoin", 8, 565.46],
  ["Ethereum", "ethereum", 200, 1672.68],
  ["Solana", "solana", null, 72.46]
];
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
export function marketCards(es) {
  return '<h3 class="market-title">' + (es ? "Otras entradas" : "Other entries") + '</h3><div class="market-grid">' +
    assets.map(([name, id, entry, snapshot]) => '<article class="market-card"><h4>' + name + '</h4><p>' +
      (entry ? (es ? "Entrada ≈ " : "Entry ≈ ") + usd.format(entry) : (es ? "Entrada sin cifra publicada" : "Entry price undisclosed")) +
      '</p><strong data-quote="' + id + '">' + usd.format(snapshot) + '</strong><small data-quote-date="' + id + '"><a href="https://www.altlar.com/en/daily-summary/2026-12-03">' + (es ? "Referencia · 3 dic 2026" : "Snapshot · 3 Dec 2026") + '</a></small><a href="https://www.coingecko.com/en/coins/' + (id === "binancecoin" ? "bnb" : id) + '">' +
      (es ? "Ver cotización en CoinGecko" : "See price on CoinGecko") + '</a></article>').join("") + '</div>';
}
export async function updateMarket(es) {
  if (!document.querySelector("[data-quote]")) return;
  try {
    const endpoint = new URL("https://api.coingecko.com/api/v3/simple/price");
    endpoint.search = new URLSearchParams({ ids: assets.map(([, id]) => id).join(","), vs_currencies: "usd", include_last_updated_at: "true" });
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return;
    const prices = await response.json();
    for (const [, id] of assets) {
      const quote = prices[id];
      if (!Number.isFinite(quote?.usd) || !Number.isFinite(quote.last_updated_at)) continue;
      document.querySelector('[data-quote="' + id + '"]').textContent = usd.format(quote.usd);
      document.querySelector('[data-quote-date="' + id + '"]').textContent = new Intl.DateTimeFormat(es ? "es-ES" : "en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(quote.last_updated_at * 1000) + " UTC";
    }
  } catch {
    // The direct quote links remain available if the request times out or is rate-limited.
  }
}
export function scenarios(es) {
  const n = new Intl.NumberFormat(es ? "es-ES" : "en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const crypto = 2.10;
  const sp500 = 7401.26;
  const spTarget = 9606;
  const rows = [
    { name: es ? "Mercado cripto" : "Crypto market", unit: es ? "Capitalización mundial · billones USD" : "Global market cap · USD trillions",
      now: n.format(crypto), then: n.format(crypto * 4), result: "×4 / +300%", ratio: 4,
      credit: es ? "Dato actual: Altlar · Tesis 2030 Capital" : "Current data: Altlar · 2030 Capital thesis",
      source: "https://www.altlar.com/en/daily-summary/2026-12-03" },
    { name: "S&P 500", unit: es ? "Índice de precios · puntos" : "Price index · points",
      now: n.format(sp500), then: new Intl.NumberFormat(es ? "es-ES" : "en-US").format(spTarget),
      result: "+" + Math.round((spTarget / sp500 - 1) * 100) + "%", ratio: spTarget / sp500,
      credit: es ? "Cierre: AP · Proyección: PrimeXBT" : "Close: AP · Forecast: PrimeXBT",
      source: "https://primexbt.com/market-research/s-p-500-price-prediction-forecast/" },
    { name: es ? "Vivienda residencial" : "Residential property", unit: es ? "Índice con base 100" : "Index rebased to 100",
      now: "100", then: "130", result: "+30%", ratio: 1.3, credit: es ? "Escenario 2030 Capital" : "2030 Capital scenario" }
  ];
  const growth = row => row.ratio - 1;
  const equityMultiple = Math.round(growth(rows[0]) / growth(rows[1]));
  const propertyMultiple = Math.round(growth(rows[0]) / growth(rows[2]));
  const summary = es
    ? 'En esta comparativa a 2030, la capitalización cripto crecería cerca de ' + equityMultiple + ' veces lo que subiría el S&P 500 y ' + propertyMultiple + ' veces lo que subiría la vivienda residencial, en términos porcentuales.'
    : 'In this 2030 comparison, crypto market cap would rise by about ' + equityMultiple + ' times the S&P 500 increase and ' + propertyMultiple + ' times the residential property increase, in percentage terms.';
  return '<figure class="scenario"><figcaption>' + (es ? "Referencia · 2–3 dic 2026" : "Reference · 2–3 Dec 2026") + '</figcaption>' +
    rows.map(row => '<article class="market-comparison"><header><div><h3>' + row.name + '</h3><small>' + row.unit + '</small></div><b>' + row.result + '</b></header>' +
      '<dl><div><dt>' + (es ? "Referencia actual" : "Current reference") + '</dt><dd>' + row.now + '</dd></div>' +
      '<div><dt>' + (es ? "Escenario 2030" : "2030 outlook") + '</dt><dd>' + row.then + '</dd></div></dl>' +
      '<div class="comparison-bar" aria-hidden="true" style="--width:' + row.ratio * 25 + '%"><span></span></div>' +
      '<small>' + (row.source ? '<a href="' + row.source + '">' + row.credit + '</a>' : row.credit) +
      (row.name === "S&P 500" ? ' · <a href="https://apnews.com/article/c1173ba9d2de1ad739902e9b68c62b5e">AP</a>' : '') + '</small></article>').join("") + '<p>' + summary + '</p></figure>';
}
