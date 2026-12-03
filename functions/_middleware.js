const spanishCountries = new Set([
  "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "ES", "GQ", "GT",
  "HN", "MX", "NI", "PA", "PE", "PR", "PY", "SV", "UY", "VE"
]);
const englishCountries = new Set(["AU", "CA", "GB", "IE", "NZ", "US"]);

export function onRequest({ request, next }) {
  if (request.method !== "GET") return next();
  const url = new URL(request.url);
  if (url.pathname !== "/" && url.pathname !== "/index.html") return next();
  if (["es", "en"].includes(url.searchParams.get("lang"))) return next();

  const country = request.cf?.country;
  const language = spanishCountries.has(country) ? "es" : englishCountries.has(country) ? "en" : null;
  if (!language) return next();

  url.searchParams.set("lang", language);
  return new Response(null, {
    status: 302,
    headers: { Location: url.href, "Cache-Control": "private, no-store" }
  });
}
