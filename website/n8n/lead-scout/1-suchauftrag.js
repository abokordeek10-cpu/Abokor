// Abora Lead-Scout – 1. Suchanfragen des Tages (rotiert über Gewerke × Orte)
//@@EINSTELLUNGEN@@
const E = EINSTELLUNGEN;
const alle = [];
for (const o of E.orte) for (const g of E.gewerke) alle.push(`${g} ${o}`);
const speicher = $getWorkflowStaticData('global');
const start = speicher.naechsteSuche || 0;
const heute = [];
for (let i = 0; i < E.suchenProLauf; i++) heute.push(alle[(start + i) % alle.length]);
speicher.naechsteSuche = (start + E.suchenProLauf) % alle.length;
return heute.map((q) => ({ json: { body: { textQuery: q, languageCode: 'de', regionCode: 'DE', pageSize: 20 }, suche: q } }));
