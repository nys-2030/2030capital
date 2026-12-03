const pair = (en, es) => ({ en, es });
export const copy = {
  staging: pair("Private preview · Pre-launch", "Vista privada · Prelanzamiento"),
  timeframe: pair("2027 — 2030 / A defined investment horizon", "2027 — 2030 / Un horizonte de inversión definido"),
  hero: pair(["Is not a date.", "It’s a turning point."], ["No es una fecha.", "Es un punto de inflexión."]),
  sub: pair("A digital asset fund with a clear plan. Find the opportunity, invest with discipline and prepare an orderly exit around 2030.", "Un fondo de activos digitales con un plan claro. Encontrar la oportunidad, invertir con criterio y preparar la salida en torno a 2030."),
  by: pair("Founded by Mani Thawani", "Fundado por Mani Thawani"),
  discover: pair("Discover the thesis", "Descubre la tesis"),
  nav: pair(
    { terms: "The Fund", thesis: "The Thesis", strategy: "The Strategy", founder: "The Founder", "track-record": "Track Record", access: "Private Access" },
    { terms: "El fondo", thesis: "La tesis", strategy: "La estrategia", founder: "El fundador", "track-record": "Trayectoria", access: "Acceso privado" }
  ),
  fund: pair({
    title: "Know what you’re investing in.",
    cta: "How the fund works",
    intro: "Your investment starts at the fund’s value per share on the day you enter. From there, your results are yours: we track what your investment earns and review performance annually.",
    metrics: [
      ["Investment range", "Per investor, in USD."],
      ["Entry fee", "Paid when you invest."],
      ["Annual performance fee", "Only on new gains on your investment."],
      ["Growth target", "Long-term goal for assets under management."]
    ],
    details: "See fund terms",
    risk: "See the fee details above."
  }, {
    title: "Invierte con un plan claro.",
    cta: "Cómo funciona el fondo",
    intro: "Entras al valor por participación del día. A partir de ahí, lo que cuenta es tu inversión: seguimos su evolución y revisamos tus resultados cada año.",
    metrics: [
      ["Rango de inversión", "Por inversor, en USD."],
      ["Comisión de entrada", "Se paga al invertir."],
      ["Comisión anual de resultados", "Solo sobre las ganancias nuevas de tu inversión."],
      ["Objetivo de crecimiento", "Meta a largo plazo de activos bajo gestión."]
    ],
    details: "Ver las condiciones del fondo",
    risk: "Consulta arriba cómo se calculan las comisiones."
  }),
  thesis: pair(["Where we see the opportunity.", "We see room for digital assets to grow as financial infrastructure changes. At the same time, rising debt and tighter liquidity could put pressure on markets around 2030. We adjust exposure based on what the market does. That is how we put the 2030 thesis into practice."], ["Dónde vemos la oportunidad.", "Vemos margen para que los activos digitales crezcan a medida que cambia la infraestructura financiera. Al mismo tiempo, el aumento de la deuda y una menor liquidez podrían presionar a los mercados en torno a 2030. Ajustamos la exposición según lo que haga el mercado. Así llevamos la tesis de 2030 a la práctica."]),
  pillars: pair([
    ["Public debt", "Rising debt and refinancing costs can reduce governments’ room for maneuver."],
    ["Technological change", "AI, tokenization and programmable finance can change how capital moves while increasing market concentration and valuation risk."],
    ["The liquidity cycle", "Rates, credit conditions and expectations affect valuations. Less liquidity can amplify deleveraging."]
  ], [
    ["Deuda pública", "El aumento de la deuda y de los costes de refinanciación puede reducir el margen de maniobra de los gobiernos."],
    ["Cambio tecnológico", "La IA, la tokenización y las finanzas programables pueden cambiar cómo se mueve el capital y aumentar la concentración y el riesgo de valoración."],
    ["El ciclo de liquidez", "Los tipos de interés, el crédito y las expectativas influyen en las valoraciones. Menos liquidez puede amplificar el desapalancamiento."]
  ]),
  data: pair(["Global public debt · % of GDP", "The historical and projected series will appear once the source vintage and observations are approved.", "Source", "Historical", "Projection"], ["Deuda pública mundial · % del PIB", "La serie histórica y proyectada se mostrará una vez aprobadas la edición de la fuente y las observaciones.", "Fuente", "Histórico", "Proyección"]),
  cycle: pair(["The investment window", "From the first investment to the exit.", "These milestones reflect strategic intentions. Execution and liquidity depend on market conditions and the definitive fund documents."], ["La ventana de inversión", "De la primera inversión a la salida.", "Estos hitos reflejan intenciones estratégicas. La ejecución y la liquidez dependen del mercado y de la documentación definitiva."]),
  timeline: pair([["Build exposure", "Start building positions in digital assets with room to grow."], ["Rotate into growth", "As leadership shifts, rotate some capital into tokens with greater upside potential."], ["Rotate toward Bitcoin", "Our thesis is that Bitcoin can lead the final leg of the cycle. Rotate toward it and start taking profits late in 2029."], ["Close the cycle", "Continue selling in early 2030 and aim to close all positions in an orderly manner."]],
    [["Empezar a invertir", "Construimos posiciones en activos digitales con margen de crecimiento."], ["Rotar hacia los tokens con más potencial", "Cuando cambia el liderazgo del mercado, rotamos parte del capital hacia los tokens donde vemos más recorrido."], ["Volver a Bitcoin", "Nuestra tesis es que Bitcoin liderará el tramo final del ciclo. Rotamos hacia Bitcoin y empezamos a recoger beneficios a finales de 2029."], ["Cerrar el ciclo", "Seguimos vendiendo a principios de 2030 con el objetivo de liquidar todas las posiciones de forma ordenada."]]),
  strategy: pair("Where we put capital to work.", "Dónde ponemos el capital a trabajar."),
  modules: pair([
    ["High-conviction digital assets", "Selected networks, digital assets and decentralized infrastructure."],
    ["Emerging crypto narratives", "Research across exchanges, tokenization, AI and emerging blockchain sectors."],
    ["Opportunistic trading", "Tactical trades in digital assets and, where permitted, derivatives and CFDs."],
    ["Tactical exposure", "Reassess and adjust risk as valuations, liquidity and conditions evolve."],
    ["Strategic liquidity", "We keep part of the portfolio in cash equivalents and stablecoins so we can adjust positions and invest when new opportunities arise."],
    ["Hedging & derivatives", "We use hedges and permitted derivatives selectively to adjust our exposure as the market cycle changes."]
  ], [
    ["Activos digitales de alta convicción", "Selección de redes, activos digitales e infraestructura descentralizada."],
    ["Tendencias cripto emergentes", "Investigación en plataformas, tokenización, IA y sectores emergentes de blockchain."],
    ["Operativa oportunista", "Operaciones tácticas en activos digitales y, cuando se permita, derivados y CFD."],
    ["Exposición táctica", "Reevaluación del riesgo según cambien las valoraciones, la liquidez y el mercado."],
    ["Liquidez estratégica", "Mantenemos parte de la cartera en equivalentes de efectivo y monedas estables para ajustar posiciones y aprovechar nuevas oportunidades."],
    ["Coberturas y derivados", "Usamos coberturas y derivados autorizados de forma selectiva para ajustar nuestra exposición en cada fase del ciclo."]
  ]),
  founder: pair(["Founder", "Manish Thawani has spent more than a decade in digital assets, as an investor and entrepreneur.", "His business group reports a valuation above $100M and access to data on more than one million active traders. That experience informs how he studies market cycles and develops trading strategies.", "Started investing in digital assets", "In the industry", "Entrepreneur Middle East · July 2022", "In the media", "Coverage of Manish Thawani’s previous work."],
    ["Fundador", "Manish Thawani lleva más de una década en los activos digitales como inversor y empresario.", "Su grupo empresarial declara una valoración superior a 100 millones de dólares y acceso a datos de más de un millón de traders activos. Esa experiencia le ayuda a estudiar los ciclos del mercado y a desarrollar estrategias de inversión.", "Empezó a invertir en activos digitales", "En la industria", "Entrepreneur Middle East · julio de 2022", "En los medios", "Cobertura de la trayectoria de Manish Thawani."]),
  record: pair(["Four decisions that shaped my career.", "From my first million in XRP to building trading businesses and investing in Hyperliquid.", "The XRP investment was audited. He publicly shared his Cardano (ADA) investment, with a 92× price multiple, during a live broadcast."],
    ["Cuatro decisiones que marcaron mi trayectoria.", "Desde mi primer millón con XRP hasta crear empresas de fondeo e invertir en Hyperliquid.", "La inversión en XRP fue auditada. La inversión en Cardano (ADA), con un múltiplo de ×92 en precio, la compartió públicamente en directo."]),
  cases: pair([["XRP", "My first million", "I invested in XRP through a private fund in 2017, before the boom. By 2018, XRP had helped me reach my first million dollars."], ["ADA", "Buying Cardano during COVID", "In 2020, I invested $150,000 in Cardano at $0.025. At my $2.30 exit price, that was 92× on the token price and an implied gross value of $13.8M. I shared the investment publicly."], ["PROP", "From funded traders to algorithms", "I built funded trading businesses before the sector took off. With access to data on over a million active traders, I began developing trading algorithms. I recorded annual figures of up to 40% for some strategies. These figures lack a published methodology."], ["HYPE", "Looking for opportunity in an uncertain year", "In 2025–26, I backed Hyperliquid. I entered at around $20 and exited around $100, roughly 5× on price."]],
    [["XRP", "Mi primer millón", "Invertí en XRP a través de un fondo privado en 2017, antes del boom. En 2018, esa inversión me ayudó a alcanzar mi primer millón de dólares."], ["ADA", "Invertir en Cardano en plena pandemia", "En 2020 invertí 150.000 USD en Cardano a 0,025 USD. Con una salida a 2,30 USD, el precio se multiplicó por 92 y el valor bruto implícito fue de 13,8 millones USD. Compartí la inversión públicamente."], ["PROP", "De las empresas de fondeo a los algoritmos", "Creé empresas de fondeo antes del boom del sector. Con acceso a datos de más de un millón de traders activos, empecé a desarrollar algoritmos de trading. En algunas estrategias registré cifras de hasta el 40% anual. Esas cifras carecen de una metodología publicada."], ["HYPE", "Buscar oportunidades en un año incierto", "En 2025–26 aposté por Hyperliquid. Entré cerca de 20 USD y salí en torno a 100 USD, aproximadamente un ×5 en precio."]]),
  terms: pair(["Fund terms", "All terms are subject to legal approval and definitive documentation.", ["Investment range", "Entry fee", "Annual performance fee on positive profits", "Base currency", "First valuation date", "First planned settlement window", "Proposed subscription assets", "Proposed structure", "Performance fee basis"], ["BVI Incubator Fund", "New gains per investor"], [
    ["How the fees work", "You pay 3% when you invest. On December 31, we calculate your gains from the day you joined. We charge 30% only on new gains. If you don’t make a gain, we charge nothing in performance fees."],
    ["NAV and subscriptions", "You buy shares at their value on your entry date. The fund tracks your results from that point. The same principle applies to additional contributions."],
    ["When you can invest", "You can invest at any time. Each December 31, we value your investment and calculate your gains from your entry date."],
    ["Annual audit", "The fund’s financial statements will be audited every year."]
  ]], ["Condiciones del fondo", "Todas las condiciones dependen de la aprobación jurídica y de la documentación definitiva.", ["Rango de inversión", "Comisión de entrada", "Comisión anual sobre beneficios positivos", "Divisa base", "Primera fecha de valoración", "Primer periodo previsto de liquidación", "Activos de suscripción propuestos", "Estructura propuesta", "Base de la comisión de resultados"], ["Fondo incubador de las Islas Vírgenes Británicas", "Ganancias nuevas de cada inversor"], [
    ["Cómo funcionan las comisiones", "Pagas un 3% al entrar. El 31 de diciembre calculamos cuánto has ganado desde el día en que entraste. Solo cobramos el 30% sobre las ganancias nuevas. Si no ganas, no cobramos nada por resultados."],
    ["Valor liquidativo y suscripciones", "Compras participaciones al valor del día en que entras. El fondo calcula tus resultados desde ese momento. El mismo principio se aplica a las nuevas aportaciones."],
    ["Cuándo puedes invertir", "Puedes invertir en cualquier momento. Cada 31 de diciembre valoramos tu inversión y calculamos el beneficio desde el día en que entraste."],
    ["Auditoría anual", "Las cuentas del fondo se auditarán cada año."]
  ]]),
  access: pair(["Let’s talk about your investment.", "Bring your questions. We’ll walk through where we invest, how your fees work and when we calculate your gains.", "Application unavailable in preview", "Apply for private access", ["Submit a request", "Individual review", "Private meeting"], "See the fund documents for investment terms."], ["Hablemos de tu inversión.", "Trae tus preguntas. Te explicamos en qué invertimos, cómo se calculan tus comisiones y cuándo calculamos tus beneficios.", "Solicitud no disponible en la vista previa", "Solicitar acceso privado", ["Enviar solicitud", "Revisión individual", "Reunión privada"], "Consulta la documentación del fondo para conocer las condiciones de inversión."]),
  faq: pair("Frequently asked questions", "Preguntas frecuentes"),
  questions: pair([
    ["What do I pay?", "3% when you invest. On December 31, we charge 30% only on new gains. If you don’t make a gain, we charge nothing in performance fees."],
    ["What is 2030 Capital?", "A digital asset fund founded by Manish Thawani with an exit horizon around 2030."],
    ["Why 2030?", "The founder sees the years around 2030 as a possible macroeconomic turning point. Its timing and occurrence are uncertain."],
    ["Who makes investment decisions?", "Mani Thawani is the intended CIO, subject to governance and oversight."],
    ["Will leverage be used?", "Selective leverage may be used if permitted. It can magnify losses and trigger liquidation."],
    ["Does the founder invest personally?", "Yes. Manish Thawani invests his own capital in the fund."],
    ["Can anyone apply?", "We review your country of residence and investor eligibility under local rules."],
    ["What happens around 2030?", "An orderly exit is contemplated, subject to market liquidity and legal obligations."]
  ], [
    ["¿Qué comisiones pago?", "Un 3% al entrar. El 31 de diciembre cobramos el 30% solo sobre las ganancias nuevas. Si no ganas, no cobramos nada por resultados."],
    ["¿Qué es 2030 Capital?", "Un fondo de activos digitales fundado por Manish Thawani con horizonte de salida en torno a 2030."],
    ["¿Por qué 2030?", "El fundador ve los años cercanos a 2030 como un posible punto de inflexión macroeconómico. Tanto el momento como la materialización son inciertos."],
    ["¿Quién toma las decisiones de inversión?", "Mani Thawani asumiría la dirección de inversiones bajo la gobernanza y la supervisión aplicables."],
    ["¿Se utilizará apalancamiento?", "Podría utilizarse de forma selectiva cuando se autorice. Puede amplificar pérdidas y provocar liquidaciones."],
    ["¿Invierte personalmente el fundador?", "Sí. Manish Thawani invierte su propio capital en el fondo."],
    ["¿Puede solicitar acceso cualquiera?", "Dependería de la residencia, la legislación local, la clasificación del inversor y la revisión individual."],
    ["¿Qué ocurre en torno a 2030?", "Se contempla una salida ordenada según la liquidez del mercado y las obligaciones legales."]
  ]),
  manifesto: pair([
    "Every cycle has a turning point.",
    "Markets move in cycles. New technologies emerge. Entire industries are transformed. Capital moves. Convictions are tested.",
    "2030 Capital was conceived around one defined investment philosophy: understand the opportunities of the coming years, adapt as conditions change, and recognize when the original thesis has reached its conclusion.",
    "The plan is simple to explain: know what we own, know why we own it and know what would make us sell."
  ], [
    "Todo ciclo tiene un punto de inflexión.",
    "Los mercados se mueven por ciclos. Surgen nuevas tecnologías. Industrias enteras se transforman. El capital se mueve. Las convicciones se ponen a prueba.",
    "2030 Capital nace de una filosofía de inversión definida: comprender las oportunidades de los próximos años, adaptarse cuando cambien las condiciones y reconocer cuándo se ha agotado la tesis original.",
    "El plan se explica en tres pasos: saber qué compramos, por qué lo compramos y qué nos haría vender."
  ]),
  footer: pair(["One thesis. Three years. A defined exit horizon.", "Investment terms, eligibility and risks are covered in the fund documents and the risk disclosure."], ["Una tesis. Tres años. Un horizonte de salida definido.", "Consulta las condiciones de inversión, los requisitos de acceso y los riesgos en la documentación del fondo y en la divulgación de riesgos."]),
  cookie: pair(["Cookie preferences", "This preview uses local storage to remember your choice. No optional cookies or analytics are installed in the preview.", "Reject optional", "Accept optional"], ["Preferencias de cookies", "Esta vista previa guarda tu elección en este dispositivo. No utiliza cookies opcionales ni herramientas analíticas.", "Rechazar opcionales", "Aceptar opcionales"])
};
