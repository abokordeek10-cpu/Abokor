// Abora Lead-Scout – 3. Impressum-Adresse auf der Startseite finden
const leads = $('Filtern').all();
return $input.all().map((item, i) => {
  const l = leads[i].json;
  const html = String(item.json.data || '');
  let link = null;
  const m = html.match(/href=["']([^"']*impressum[^"']*)["']/i);
  try { link = m ? new URL(m[1], l.website).href : null; } catch (e) { link = null; }
  if (!link) link = l.website.replace(/\/+$/, '') + '/impressum';
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 3000);
  return { json: { ...l, impressumUrl: link, startseite: text } };
});
