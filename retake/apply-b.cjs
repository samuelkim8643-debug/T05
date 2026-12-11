const fs = require('node:fs');
let html = fs.readFileSync('index.html', 'utf8');
function replace(before, after, count = 1) {
  const encoded = before.replaceAll("'", '&#x27;');
  if (html.split(encoded).length !== count + 1) throw Error(before);
  html = html.replaceAll(encoded, after.replaceAll("'", '&#x27;'));
}
replace('function showDiff(n)', "function temperature(n) { return n.toFixed(1) + '°C'; }\nfunction showDiff(n)");
replace(" + n + ' °C'", " + temperature(n)");
for (const key of ['row', 'stored', 'item']) {
  replace(key + ".value+' '+" + key + ".unit", 'temperature(' + key + '.value)', key === 'stored' ? 2 : 1);
}
replace("rawValue+' '+rawUnit", "temperature(rawValue)");
fs.writeFileSync('index.html', html);
