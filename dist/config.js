export const config = {
  mode: "staging", // staging | corporate | approved-private | restricted
  launchApproved: false,
  legal: { entity: "BM Development ED Ltd.", manager: "", address: "", registration: "2194682", jurisdiction: "British Virgin Islands", incorporated: "2025-11-28", status: "", domain: "", contact: "", auditor: "" },
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfmyytVUb4DHKZjpy0ekenuQ7vnJKlMzOlawK6udf1NO7iYIw/viewform",
  eligibleJurisdictions: [],
  founderPhoto: "./assets/manish-cover.webp",
  press: [
    { title: "Forbes Funds | Aprende y gana: Mani Thawani, fundador y CEO de Mundo Crypto", date: "2022-11", url: "https://forbes.es/forbes-funds/193656/forbes-funds-aprende-y-gana-mani-thawani-fundador-y-ceo-de-mundo-crypto/", approved: false },
    { title: "Educar en criptoactivos y blockchain", date: "2022-12", url: "https://forbes.es/start-ups/208173/educar-en-criptoactivos-y-blockchain/", approved: false }
  ],
  terms: { investmentRange: "$100K – $1M", management: "3%", performance: "30%", base: "USD", firstValuation: "2027-12-31", firstSettlement: "2028-01", assets: "USDT / USDC" },
  growthTargetMillions: 100,
  approvedCases: [],
  tradeLevels: { ADA: { entry: 0.025, exit: 2.30, period: "2020–2021" }, HYPE: { entry: 20, exit: 100, period: "2025–2026", approximate: true } },
  // An approved series must include a source URL, vintage, and individual observations with a status.
  debtSeries: { source: "https://www.imf.org/en/publications/fm/issues/2026/04/15/fiscal-monitor-april-2026", vintage: "Fiscal Monitor · 04/2026", observations: [{ year: 2025, value: 94, status: "historical" }, { year: 2029, value: 100, status: "forecast" }] },
  // Optional integrations remain disabled in this preview. Cookie preference is stored locally.
};
