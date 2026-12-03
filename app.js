import { clubPage } from "./club.js";
import { config } from "./config.js";
import { copy } from "./content.js";
import { legal, form } from "./legal.js";
import { tradeChart } from "./trades.js";
import { marketCards, updateMarket, scenarios } from "./market.js";

const url = new URL(location.href);
const requestedLanguage = url.searchParams.get("lang");
const browserLanguages = globalThis.navigator?.languages || [globalThis.navigator?.language];
const browserLanguage = browserLanguages
  .map(value => value?.toLowerCase().split("-")[0])
  .find(value => value === "es" || value === "en");
const lang = ["es", "en"].includes(requestedLanguage) ? requestedLanguage : browserLanguage || "en";
const es = lang === "es";
document.documentElement.lang = lang;
const tr = key => copy[key][lang];
const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const page = url.searchParams.get("doc");
const club = url.searchParams.get("view") === "club" ? clubPage(lang, page) : null;
const staging = config.mode === "staging";
const approved = config.mode === "approved-private" && config.launchApproved && config.legal.entity && config.legal.status;
const investment = staging || approved;
const restricted = config.mode === "restricted";
const root = "?lang=" + lang;
const labels = tr("nav");
const brand = '<a class="brand" href="' + root + (club ? "&amp;view=club" : "") + '" aria-label="2030 Capital"><img src="./assets/symbol.svg" alt="" width="41" height="41"><img src="./assets/wordmark.svg" alt="2030 Capital" width="76" height="30"></a>';
const button = (label, href, style = "") => '<a class="button ' + style + '" href="' + esc(href) + '">' + label + '</a>';
const links = (includeAccess = false) => Object.entries(labels)
  .filter(([id]) => (investment || id === "thesis" || id === "founder") && (includeAccess || id !== "access"))
  .map(([id, label]) => '<a href="' + root + '#' + id + '">' + label + '</a>').join("");
const switcher = ["en","es"].map(code => {
  const translated = new URL(url);
  translated.searchParams.set("lang", code);
  return '<a href="' + esc(translated.search + translated.hash) + '" lang="' + code + '" ' + (lang === code ? 'aria-current="true"' : '') + '>' + code.toUpperCase() + '</a>';
}).join("<span aria-hidden='true'>/</span>");
const productNav = '<nav class="product-nav" aria-label="' + (es ? "Fondo y Club" : "Fund and Club") + '"><a href="' + root + '"' +
  (!club ? ' aria-current="page"' : '') + '>' + (es ? "Fondo" : "Fund") + '</a><a href="' + root + '&amp;view=club"' +
  (club ? ' aria-current="page"' : '') + '>Club</a></nav>';
const header = '<header class="header"><div class="wrap">' + brand + productNav + '<nav class="desktop-nav" aria-label="' + (es ? "Navegación" : "Navigation") + '">' + (restricted || club ? "" : links()) + '</nav><div class="controls"><div class="languages">' + switcher + '</div>' + (investment && !restricted && !club ? button(labels["access"],root+"#access","outline headcta") : "") + (!restricted && !club ? '<button class="menu" aria-expanded="false" aria-controls="mobile-panel">' + (es ? "MENÚ" : "MENU") + '</button>' : "") + '</div></div><nav hidden class="mobile-panel" id="mobile-panel">' + (club ? "" : links(true)) + '</nav></header>';
const eyebrow = label => '<div class="eyebrow">' + label + '</div>';
const lead = label => '<p class="lead">' + label + '</p>';
const section = (id, html, css = "") => '<section id="' + id + '" class="section ' + css + '"><div class="wrap">' + html + '</div></section>';
const accordion = entries => '<div class="accordion">' + entries.map(([title, text]) => '<details><summary>' + title + '</summary><p>' + text + '</p></details>').join("") + '</div>';
const footer = '<footer class="footer"><div class="wrap">' + brand + '<p class="lead">' + tr("footer")[0] + '</p><nav class="footer-links" aria-label="' + (es ? "Información legal" : "Legal information") + '">' + Object.entries(legal).map(([id, entry]) => '<a href="' + root + '&amp;doc=' + id + '">' + entry[lang][0] + '</a>').join("") + '</nav><p class="note">' + tr("footer")[1] + '</p><button id="preferences">' + tr("cookie")[0] + '</button></div></footer>';
const cookies = '<dialog class="consent" aria-labelledby="cookie-title"><p id="cookie-title"><strong>' + tr("cookie")[0] + '</strong></p><p>' + tr("cookie")[1] + '</p><div class="consent-actions"><button class="button outline" data-choice="reject">' + tr("cookie")[2] + '</button><button class="button outline" data-choice="accept">' + tr("cookie")[3] + '</button></div></dialog>';
const [headline, thesisText] = tr("thesis");
const [chartTitle, , source, historical, projection] = tr("data");
const observations = config.debtSeries.vintage ? config.debtSeries.observations.filter(item => Number.isFinite(item.value) && ["historical","forecast"].includes(item.status)) : [];
const maxDebt = Math.max(100, ...observations.map(item => item.value));
const chart = observations.length ? '<details open class="chart"><summary>' + chartTitle + '</summary><p>' +
  esc(config.debtSeries.vintage) + '</p>' + observations.map(({ year, value, status }) =>
    '<div class="chart-row ' + status + '"><span>' + esc(year) + ' · ' + (status === "historical" ? historical : projection) +
    '</span><b aria-hidden="true" style="width:' + value / maxDebt * 100 + '%"></b><span>' +
    (status === "historical" ? '≈ ' : '') + value + '%</span></div>'
  ).join("") + '<p><a class="textlink" href="' + esc(config.debtSeries.source) + '">' + source + ' · IMF Fiscal Monitor</a></p></details>' : "";
const [cycleLabel, cycleTitle, cycleNote] = tr("cycle");
const [role, bio1, bio2, since, years, photo, press, pressNote] = tr("founder");
const pressEntries = config.press.filter(item => staging || item.approved);
const [recordTitle, recordIntro, recordNote] = tr("record");
const cases = tr("cases").filter((_, index) => staging || config.approvedCases.includes(tr("cases")[index][0]));
const storyImages = { XRP: 0, ADA: 1, PROP: 2, HYPE: 3 };
const storyBadges = { XRP: "2017–2018", ADA: "2020", PROP: "1M+ traders", HYPE: "2025–2026" };
const tradeCards = cases.map(([asset, title, text]) => {
  const levels = config.tradeLevels[asset];
  return '<article class="trade-card"><img class="story-art" src="' + esc(["./assets/story-0.webp", "./assets/story-1.webp", "./assets/story-2.webp", "./assets/story-3.webp"][storyImages[asset]]) +
    '" alt="" loading="lazy"><div class="trade-token"><strong>' + (asset === "PROP" ? (es ? "FONDEO" : "FUNDED TRADING") : asset) +
    '</strong><span>' + storyBadges[asset] + '</span></div><h3>' + title + '</h3><p>' + text + '</p>' +
    (levels ? tradeChart(levels, es) : "") + '</article>';
}).join("");
const [, termsNote, termLabels, extras, termDetails] = tr("terms");
const termsValues = [...Object.values(config.terms), ...extras];
const fund = tr("fund");
const growthTarget = es ? config.growthTargetMillions + " M USD" : "$" + config.growthTargetMillions + "M";
const fundFigures = [config.terms.investmentRange, config.terms.management, config.terms.performance, growthTarget];
const fundSection = section("terms",
  eyebrow(labels.terms) + '<h2>' + fund.title + '</h2>' + lead(fund.intro) +
  '<dl class="fund-figures">' + fund.metrics.map(([label, description], i) =>
    '<div><dt>' + label + '</dt><dd><strong>' + esc(fundFigures[i]) + '</strong><span>' + description + '</span></dd></div>'
  ).join("") + '</dl>' +
  '<details class="fund-terms"><summary>' + fund.details + '</summary><p>' + termsNote + '</p>' +
  '<dl class="term-list">' + termLabels.slice(3).map((label, i) =>
    '<div><dt>' + label + '</dt><dd>' + esc(termsValues[i + 3]) + '</dd></div>'
  ).join("") + '</dl></details>' + accordion(termDetails) + '<p class="note">' + fund.risk + '</p>',
  "fund-overview"
);
const [accessTitle, accessIntro, accessDisabled, , steps, accessNote] = tr("access");
let formUrl;
try {
  const candidate = new URL(config.googleFormUrl);
  if (candidate.protocol === "https:" && (candidate.hostname === "forms.gle" || (candidate.hostname === "docs.google.com" && candidate.pathname.startsWith("/forms/")))) {
    candidate.searchParams.set("hl", lang);
    formUrl = candidate.href;
  }
} catch {}
const showApplication = !restricted && (club || investment) && Boolean(formUrl);
const applicationLabel = es ? "Enviar solicitud" : "Submit application";
const applicationAction = (style = "") => '<a class="button ' + style + '" data-application aria-haspopup="dialog" href="' + esc(formUrl) + '">' + applicationLabel + '</a>';
const applicationDialog = showApplication ? '<dialog class="application-dialog" aria-labelledby="application-title"><header><h2 id="application-title">' + applicationLabel +
  '</h2><form method="dialog"><button class="button outline">' + (es ? "Volver a la página" : "Back to page") + '</button></form></header>' +
  '<iframe title="' + applicationLabel + ' · Google Forms"></iframe><p><a href="' + esc(formUrl) + '" target="_blank" rel="noopener">' +
  (es ? "Abrir en Google Forms" : "Open in Google Forms") + '</a></p></dialog>' : "";
const company = config.legal;
const incorporationDate = new Intl.DateTimeFormat(es ? "es-ES" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(company.incorporated + "T00:00:00Z"));
const companyBlock = company.entity ? '<div class="company-block"><h3>' + (es ? "Operador del sitio" : "Website operator") + '</h3><p><strong>' + esc(company.entity) + '</strong><br>' + (es ? "Sociedad constituida en las Islas Vírgenes Británicas el " : "Company incorporated in the British Virgin Islands on ") + esc(incorporationDate) + '.<br>' + (es ? "Número de sociedad BVI" : "BVI company number") + ' ' + esc(company.registration) + '</p></div>' : "";
const hero = '<section id="top" class="hero"><div class="wrap hero-inner">' + eyebrow(tr("timeframe")) + '<h1><span>2030</span><em>' + tr("hero")[0] + '<br><i>' + tr("hero")[1] + '</i></em></h1><p class="hero-copy">' + tr("sub") + '</p><div class="micro">' + tr("by") + '</div><div class="hero-actions">' + (investment ? button(fund.cta,"#terms") : "") + button(tr("discover"),"#thesis",investment ? "outline" : "") + '</div><div class="hero-bottom"><span class="micro">' + (staging ? tr("staging") : "2030 CAPITAL") + '</span><a href="#' + (investment ? "terms" : "thesis") + '" class="micro">' + (es ? "Explorar ↓" : "Explore ↓") + '</a></div></div></section>';
const landing = hero +
  (investment ? fundSection : "") +
  section("thesis", eyebrow(labels["thesis"]) + '<h2>' + headline + '</h2>' + lead(thesisText) + '<div class="pillars">' + tr("pillars").map(([title,text]) => '<div class="pillar"><strong>' + title + '</strong><p>' + text + '</p></div>').join("") + '</div>' + chart, "light") +
  section("horizon", eyebrow(cycleLabel) + '<h2>' + cycleTitle + '</h2><div class="timeline">' + tr("timeline").map(([title,text], i) => '<details ' + (i === 0 ? 'open' : '') + '><summary><b>' + (2027+i) + '</b><span>' + title + '</span></summary><p>' + text + '</p></details>').join("") + '</div><p class="note">' + cycleNote + '</p>', "chapter") +
  (investment ? section("strategy", eyebrow(labels["strategy"]) + '<h2>' + tr("strategy") + '</h2><div class="tiles">' + tr("modules").map(([title,text]) => '<article class="tile"><h3>' + title + '</h3><p>' + text + '</p></article>').join("") + '</div>') : "") +
  (investment ? section("benchmarks", "<h2>" + (es ? "Comparación de mercados a 2030" : "Market comparison through 2030") + "</h2>" + scenarios(es), "chapter") : "") +
  section("founder", '<div class="split"><div>' + eyebrow(labels["founder"]) + '<h2>Manish Thawani.</h2>' + lead(role) + '<div class="facts"><div><strong>2015</strong>' + since + '</div><div><strong>' + (es ? '10+ años' : '10+ years') + '</strong>' + years + '</div></div><p>' + bio1 + '</p><p>' + bio2 + '</p></div><div class="imageframe founder-cover">' + (config.founderPhoto ? '<img src="' + esc(config.founderPhoto) + '" alt="Manish Thawani · Entrepreneur Middle East" loading="lazy"><span class="micro">' + photo + '</span>' : '<span class="micro">' + photo + '</span>') + '</div></div>' + (pressEntries.length ? accordion([[press, pressEntries.map(item => '<a class="textlink" href="' + esc(item.url) + '">' + esc(item.title) + '</a> · ' + esc(item.date)).join("<br>") + '<br><br>' + pressNote]]) : ""), "chapter") +
  (investment && cases.length ? section("track-record", eyebrow(labels["track-record"] + ' · Mani Thawani') + '<h2>' + recordTitle + '</h2>' + lead(recordIntro) + '<div class="trade-grid">' + tradeCards + '</div><p class="note trade-note">' + recordNote + '</p>' + (staging ? marketCards(es) : ""), "track") : investment ? section("track-record", '<h2>' + labels["track-record"] + '</h2>' + lead(es ? "Los casos se publicarán tras su aprobación." : "Case studies will appear after approval."), "track") : "") +
  (investment ? section("access", eyebrow(labels["access"]) + '<h2>' + accessTitle + '</h2><div class="access-range">' + config.terms.investmentRange + '</div>' + lead(accessIntro) + '<ol class="process">' + steps.map(step => '<li>' + step + '</li>').join("") + '</ol>' + (showApplication ? applicationAction() : '<p class="note">' + accessDisabled + '</p>' + (staging ? button(es ? "Ver borrador del formulario" : "View application draft",root+"&doc=application","outline") : "")) + '<p class="note">' + accessNote + '</p>', "access") : "") +
  section("faq", '<div class="measure">' + eyebrow("FAQ") + '<h2>' + tr("faq") + '</h2>' + accordion(investment ? tr("questions") : tr("questions").slice(1,3)) + '</div>') +
  section("manifesto", '<img src="./assets/symbol.svg" alt=""><h2>' + tr("manifesto")[0] + '</h2>' + tr("manifesto").slice(1).map(text => '<p>' + text + '</p>').join(""), "manifesto");

const legalEntry = !club && Object.hasOwn(legal,page) ? legal[page][lang] : null;
const docs = legalEntry ? '<article class="section legal"><div class="wrap measure">' + eyebrow(es ? "Borrador legal" : "Legal draft") + '<h2>' + legalEntry[0] + '</h2>' + (['disclaimer','terms','contact','regulatory'].includes(page) ? companyBlock : '') + legalEntry.slice(1).map(([title, text]) => '<h3>' + title + '</h3><p>' + text + '</p>').join("") + button(es ? "Volver al inicio" : "Back to homepage",root,"outline") + '</div></article>' : "";
const formDoc = !club && page === "application" && staging ? '<article class="section legal"><div class="wrap measure">' + eyebrow(tr("staging")) + '<h2>' + form[lang][0] + '</h2>' + lead(form[lang][1]) + '<ol>' + form[lang][2].map(question => '<li>' + question + '</li>').join("") + '</ol>' + lead(form[lang][3]) + button(labels["access"],root+"#access","outline") + '</div></article>' : "";
document.querySelector("#app").innerHTML = header + '<main>' + (club?.main(showApplication && !page ? applicationAction() : "") || docs || formDoc || (restricted ? section("restricted",'<h2>' + (es ? "Acceso restringido" : "Access restricted") + '</h2>',"legal") : landing)) + '</main>' + (club ? club.footer : footer) + cookies + (showApplication && !page ? '<aside class="application-bar">' + applicationAction() + '</aside>' + applicationDialog : "");
if (club) document.title = club.title;
if (legalEntry) document.title = legalEntry[0] + " | 2030 Capital";
const menu = document.querySelector(".menu");
const panel = document.querySelector(".mobile-panel");
function toggleMenu(open) {
  panel.hidden = !open;
  menu?.setAttribute("aria-expanded", String(open));
}
menu?.addEventListener("click", () => toggleMenu(panel.hidden));
panel.addEventListener("click", event => { if (event.target.closest("a")) toggleMenu(false); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !panel.hidden) { toggleMenu(false); menu.focus(); } });
const dialog = document.querySelector(".consent");
document.querySelector("#preferences")?.addEventListener("click", () => dialog.showModal());
dialog.addEventListener("click", event => {
  const choice = event.target.closest("[data-choice]")?.dataset.choice;
  if (!choice) return;
  try { localStorage.setItem("capital-cookie-choice",choice); } catch {}
  dialog.close();
});
if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"}));
void updateMarket(es);

const application = document.querySelector(".application-dialog");
document.querySelector("#app").addEventListener("click", event => {
  const action = event.target.closest("[data-application]");
  if (!action || !application || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const frame = application.querySelector("iframe");
  if (!frame.hasAttribute("src")) {
    const embed = new URL(formUrl);
    embed.searchParams.set("embedded", "true");
    frame.src = embed.href;
  }
  application.showModal();
});
