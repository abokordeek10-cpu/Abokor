// Abora Lead-Scout – 4. Impressum und Startseite OHNE KI auswerten (feste Regeln, keine Kosten)
const vorher = $('Impressum finden').all();
const ohneTags = (h) => String(h || '').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|tr|h\d)>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&#64;|&commat;|\s?\[at\]\s?|\s?\(at\)\s?/gi, '@').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/[ \t]+/g, ' ');
const blocklisteMail = /(example|beispiel|domain|sentry|wixpress|jimdo|ionos|strato|webador|wordpress|\.png|\.jpg)/i;
const nachname = (n) => (n || '').trim().split(/\s+/).pop();

return $input.all().map((item, i) => {
  const l = vorher[i].json;
  const imp = ohneTags(item.json.data);
  const start = l.startseite || '';
  const domain = (() => { try { return new URL(l.website).hostname.replace(/^www\./, ''); } catch (e) { return ''; } })();

  // E-Mail: nur was im Impressum steht; bevorzugt die eigene Domain, dann info@/kontakt@
  const mails = [...new Set((imp.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || []).map((m) => m.toLowerCase()))]
    .filter((m) => !blocklisteMail.test(m));
  mails.sort((a, b) => (b.endsWith(domain) - a.endsWith(domain)) || (/^(info|kontakt|mail|office|post)@/.test(b) - /^(info|kontakt|mail|office|post)@/.test(a)));
  const email = mails[0] || null;

  // Inhaber / Geschäftsführer
  const m = imp.match(/(?:Inhaber(?:in)?|Geschäftsführer(?:in)?|Geschäftsführung|Vertreten durch(?: den Geschäftsführer)?|Vertretungsberechtigte[rn]?)\s*:?\s*((?:(?:Herr|Frau|Dipl\.-Ing\.|Dr\.)\s+)?[A-ZÄÖÜ][a-zäöüß]+(?:[- ][A-ZÄÖÜ][a-zäöüß]+){1,2})/);
  const inhaber = m ? m[1].replace(/^(Herr|Frau)\s+/, '').trim() : null;
  const frau = m && /Frau\s/.test(m[0]) || /Inhaberin|Geschäftsführerin/.test(m ? m[0] : '');
  const anrede = inhaber ? `Guten Tag ${frau ? 'Frau' : 'Herr'} ${nachname(inhaber)}` : 'Guten Tag';

  // Gründungsjahr / Meisterbetrieb
  const jahr = ((start + ' ' + imp).match(/(?:seit|gegründet(?: im Jahr| in)?|Gründung|since)\s*(1[89]\d{2}|20[0-2]\d)/i) || [])[1] || null;
  const meister = /Meisterbetrieb|Meister-?\s?und\s?Innungsfachbetrieb|Innungsfachbetrieb/i.test(start + imp);

  // Einstiegssatz nur aus belegten Fakten
  const ort = (l.adresse.match(/\d{5}\s+([^,]+)/) || [])[1] || '';
  let einstieg;
  if (jahr) einstieg = `Sie sind seit ${jahr} ${meister ? 'als Meisterbetrieb ' : ''}${ort ? 'in ' + ort + ' ' : ''}für Ihre Kunden da, das ist eine starke Geschichte.`;
  else if (l.bewertungen >= 30) einstieg = `${l.sterne} Sterne bei ${l.bewertungen} Google-Bewertungen, Ihre Kunden sind offensichtlich sehr zufrieden.`;
  else einstieg = `ich habe mir Ihren Betrieb${ort ? ' in ' + ort : ''} angesehen und schreibe Ihnen deshalb direkt.`;

  return { json: { ...l, impressum: imp.slice(0, 200), email, inhaber, anrede, jahr, meister, einstieg } };
});
