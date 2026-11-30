// Abora Lead-Scout – 2. Treffer filtern: Sterne, Bewertungen, Website, noch nicht gemeldet
//@@EINSTELLUNGEN@@
const E = EINSTELLUNGEN;
const speicher = $getWorkflowStaticData('global');
speicher.gesehen = speicher.gesehen || {};
const kandidaten = new Map();
for (const item of $input.all()) {
  for (const p of item.json.places || []) {
    if (!p.id || kandidaten.has(p.id) || speicher.gesehen[p.id]) continue;
    if (p.businessStatus && p.businessStatus !== 'OPERATIONAL') continue;
    if ((p.rating || 0) < E.minSterne || (p.userRatingCount || 0) < E.minBewertungen) continue;
    if (!p.websiteUri || /facebook\.|instagram\.|my-hammer|gelbeseiten|11880|werkenntdenbesten/i.test(p.websiteUri)) continue;
    kandidaten.set(p.id, {
      placeId: p.id, name: p.displayName?.text || '', adresse: p.formattedAddress || '', sterne: p.rating,
      bewertungen: p.userRatingCount, website: p.websiteUri, telefon: p.nationalPhoneNumber || '',
      maps: p.googleMapsUri || `https://www.google.com/maps/place/?q=place_id:${p.id}`,
    });
  }
}
const liste = [...kandidaten.values()].sort((a, b) => b.bewertungen - a.bewertungen).slice(0, E.leadsProLauf);
if (!liste.length) return [{ json: { leer: true } }];
return liste.map((l) => ({ json: l }));
