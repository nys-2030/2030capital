export function tradeChart(levels, es) {
  const { entry, exit, approximate } = levels;
  const decimal = new Intl.NumberFormat(es ? "es-ES" : "en-US", { maximumFractionDigits: 3, minimumFractionDigits: exit % 1 === 0 ? 0 : 2 });
  const money = value => (approximate ? "≈ " : "") + (es ? decimal.format(value) + " USD" : "$" + decimal.format(value));
  const multiple = (approximate ? "≈ " : "") + "×" + Math.round(exit / entry);
  const rows = [
    [es ? "Entrada" : "Entry", entry, "entry"],
    [es ? "Salida" : "Exit", exit, "exit"]
  ];
  return '<figure class="trade-chart"><figcaption>' +
    '<span>' + (es ? "Precio por token" : "Price per token") + '</span><strong>' + multiple + '</strong></figcaption>' +
    rows.map(([label, amount, type]) =>
      '<div class="trade-row"><span>' + label + '</span><strong>' + money(amount) + '</strong>' +
      '<div class="trade-track" aria-hidden="true"><div class="' + type + '" style="width:' + amount / exit * 100 + '%"></div></div></div>'
    ).join("") + '<p>' + (es ? "Dos precios de operación en la misma escala." : "Two trade prices on the same scale.") + '</p></figure>';
}
