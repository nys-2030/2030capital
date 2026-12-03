const operator = {
  name: "EVIVA E D COMPUTER TRAINING LLC",
  registration: "1738990",
  address: "3201, Ubora Tower, Business Bay, Dubai"
};

const clubContent = {
  es: {
    flag: "Club educativo de Manish Thawani",
    title: "Objetivo ×25.",
    current: "Objetivo actual tras 2026: ×17,8",
    intro: "Abre el cuaderno de mi cartera. Te explico qué veo en un activo, qué me lleva a entrar y qué tendría que pasar para cambiar de idea. La decisión de replicar una operación es tuya.",
    cta: "Así funciona el Club",
    portfolio: "La hoja de ruta de la cartera",
    metrics: [
      ["×25", "Objetivo original", "El punto de partida de la cartera del Club."],
      ["×17,8", "Objetivo actual tras 2026", "La meta que guía la siguiente etapa."]
    ],
    metricNote: "El objetivo actual está 7,2 puntos de múltiplo por debajo del original.",
    workshop: "De la idea a la operación.",
    steps: [
      ["Te enseño mi tesis", "Comparto lo que compro, por qué me interesa y qué señales estoy siguiendo."],
      ["Estudias la decisión", "Ves qué peso tiene la posición y qué me llevaría a mantenerla, reducirla o cerrarla."],
      ["Decides por tu cuenta", "Puedes seguir el análisis, practicar sin operar o replicar una idea por tu cuenta con el importe que elijas."]
    ],
    exampleTitle: "Cómo leer una tesis",
    example: [
      ["¿Qué estoy buscando?", "Una razón concreta para invertir. Por ejemplo, que más personas estén usando un protocolo y que ese crecimiento pueda traducirse en demanda para el token."],
      ["¿Qué me haría cambiar de idea?", "Si el uso cae durante varios meses o el token deja de capturar valor del protocolo, vuelvo a estudiar la posición."],
      ["¿Qué puedes hacer tú?", "Anota qué datos confirmarían la tesis y cuáles la invalidarían. Contrasta esos datos antes de decidir si quieres operar."]
    ],
    responsible: "Quién está detrás del Club",
    founder: "Manish Thawani comparte y explica las decisiones de su cartera. EVIVA E D COMPUTER TRAINING LLC es la empresa responsable de la actividad educativa.",
    footer: "Club educativo de Manish Thawani",
    registration: "Registro mercantil",
    docs: {
      disclaimer: ["Aviso legal", "EVIVA E D COMPUTER TRAINING LLC opera el Club educativo. Manish Thawani presenta análisis de mercado, decisiones de su cartera y ejemplos didácticos. El Club no gestiona capital de sus miembros ni ejecuta operaciones en su nombre.", "El material es general y no constituye asesoramiento personalizado ni una oferta. Cada persona decide de manera independiente si opera. Los activos digitales pueden perder valor y los resultados pasados no garantizan resultados futuros."],
      terms: ["Términos del Club", "Estos términos regulan el uso del contenido educativo ofrecido por EVIVA E D COMPUTER TRAINING LLC. El usuario puede estudiar los materiales para su uso personal. La redistribución comercial requiere permiso.", "Los ejemplos pueden cambiar con el mercado. Las decisiones de replicar, el momento de ejecución, el importe, las comisiones y las obligaciones fiscales corresponden al usuario. Antes de contratar, revisa las condiciones comerciales vigentes, incluidos precio, acceso, renovación y cancelación."],
      privacy: ["Privacidad del Club", "EVIVA E D COMPUTER TRAINING LLC es responsable de la actividad educativa del Club. Las solicitudes se envían mediante el formulario de Google enlazado, que también se utiliza para el Fondo. Consulta la información de privacidad del formulario antes de enviar tus datos."]
    }
  },
  en: {
    flag: "Manish Thawani’s education club",
    title: "The ×25 goal.",
    current: "Current target after 2026: ×17.8",
    intro: "Open my portfolio notebook. I explain what I see in an asset, why I enter, and what would make me change my mind. Whether you copy a trade is up to you.",
    cta: "How the Club works",
    portfolio: "The portfolio roadmap",
    metrics: [
      ["×25", "Original target", "The starting goal for the Club portfolio."],
      ["×17.8", "Current target after 2026", "The goal for the next stage."]
    ],
    metricNote: "The current target is 7.2 multiple points below the original goal.",
    workshop: "From idea to trade.",
    steps: [
      ["See my thesis", "I share what I buy, why it interests me and what signals I’m watching."],
      ["Study the decision", "See how I size the position and what would make me hold it, reduce it or exit."],
      ["Make your own call", "Follow the analysis, practice without trading or copy an idea independently at a size you choose."]
    ],
    exampleTitle: "How to read a thesis",
    example: [
      ["What am I looking for?", "A specific reason to invest. For example, more people are using a protocol, and that growth could translate into demand for its token."],
      ["What would change my mind?", "If usage falls for several months or the token stops capturing value from the protocol, I reassess the position."],
      ["What can you do?", "Write down what would confirm the thesis and what would invalidate it. Check the data before choosing whether to trade."]
    ],
    responsible: "Who runs the Club",
    founder: "Manish Thawani shares and explains his portfolio decisions. EVIVA E D COMPUTER TRAINING LLC is responsible for the educational activity.",
    footer: "Manish Thawani’s education club",
    registration: "Company registration",
    docs: {
      disclaimer: ["Legal notice", "EVIVA E D COMPUTER TRAINING LLC operates the education club. Manish Thawani shares market analysis, portfolio decisions and examples for learning. The Club does not manage members’ money or execute trades for them.", "The content is general and does not constitute personal advice or an offer. Each person decides independently whether to trade. Digital assets can lose value and past results do not guarantee future outcomes."],
      terms: ["Club terms", "These terms govern use of the educational content offered by EVIVA E D COMPUTER TRAINING LLC. Members may study the material for personal use. Commercial redistribution requires permission.", "Examples can change as markets move. Members are responsible for any decision to copy a trade, timing, position size, fees and tax obligations. Review the current commercial terms, including price, access, renewal and cancellation, before signing up."],
      privacy: ["Club privacy", "EVIVA E D COMPUTER TRAINING LLC is responsible for the Club’s educational activity. Applications are submitted through the linked Google Form, which is also used for the Fund. Review the privacy information in the form before submitting your details."]
    }
  }
};

export function clubPage(lang, doc) {
  const c = clubContent[lang];
  const identity = '<strong>' + operator.name + '</strong><br>' + c.registration + ' ' + operator.registration + '<br>' + operator.address;
  const root = '?lang=' + lang + '&amp;view=club';
  const legalLinks = Object.entries(c.docs).map(([id, entry]) =>
    '<a href="' + root + '&amp;doc=' + id + '">' + entry[0] + '</a>'
  ).join("");
  const footer = '<footer class="footer club-footer"><div class="wrap"><strong>' + c.footer + '</strong><nav class="footer-links">' + legalLinks + '</nav><p class="note">' + identity + '</p></div></footer>';
  const legal = Object.hasOwn(c.docs, doc) ? c.docs[doc] : null;
  if (legal) {
    return { title: legal[0] + ' | 2030 Club', footer,
      main: () => '<article class="section legal"><div class="wrap measure"><h2>' + legal[0] + '</h2><p class="company-block">' + identity + '</p>' +
        legal.slice(1).map(paragraph => '<p>' + paragraph + '</p>').join("") +
        '<a class="button outline" href="' + root + '">' + (lang === "es" ? "Volver al Club" : "Back to the Club") + '</a></div></article>' };
  }

  const main = (application) => '<section class="club-hero"><div class="wrap"><p class="eyebrow">' + c.flag + '</p><h1>' + c.title + '</h1><p class="club-current">' + c.current + '</p><p class="lead">' + c.intro +
    '</p><div class="hero-actions">' + application + '<a class="button outline" href="#club-workshop">' + c.cta + '</a></div></div></section>' +
    '<section class="section club-roadmap"><div class="wrap"><h2>' + c.portfolio + '</h2><div class="club-grid club-metrics">' +
    c.metrics.map(([value, title, text]) => '<article><strong>' + value + '</strong><h3>' + title + '</h3><p>' + text + '</p></article>').join("") +
    '</div><p class="note">' + c.metricNote + '</p></div></section>' +
    '<section id="club-workshop" class="section club-workshop"><div class="wrap"><h2>' + c.workshop + '</h2><div class="club-grid">' +
    c.steps.map(([title, text]) => '<article><h3>' + title + '</h3><p>' + text + '</p></article>').join("") +
    '</div><div class="club-example"><h3>' + c.exampleTitle + '</h3>' + c.example.map(([title, text], index) =>
      '<details' + (index === 0 ? ' open' : '') + '><summary>' + title + '</summary><p>' + text + '</p></details>').join("") +
    '</div></div></section>' +
    '<section class="section club-operator"><div class="wrap measure"><h2>' + c.responsible + '</h2><p class="lead">' + c.founder +
    '</p><p class="company-block">' + identity + '</p><a href="' + root + '&amp;doc=disclaimer">' + c.docs.disclaimer[0] + '</a></div></section>';
  return { title: '2030 Club | Manish Thawani', footer, main };
}
