// 🔍 Căutarea într-un manual (o listă de articole), fără să încarce alt manual: o folosesc manualele grădiniței și
// after-school-ului din portal (public/js/centru/ajutor.js). Punctează la fel ca manualul școlii (index.js → cauta):
// titlul de 4 ori, cuvintele-cheie de 2 ori, pașii și notele o dată; rădăcina cuvântului (primele 5 litere), fără diacritice.

/** Text fără diacritice, cu litere mici. */
export const fara = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const STOP = new Set('care este sunt pentru cum unde cand cine ceva mai foarte poate pot vreau vrea aveti avem asta acest aceasta acolo daca sau prin din dar despre fara atunci trebuie face fac facem sa si la de pe cu ce nu un o al ale lui lor mea meu ma mi se iar ca intr intro'.split(' '));
// cuvinte pe care oamenii le folosesc altfel decât portalul centrelor
export const SINONIME_CENTRU = {
  elev: 'copil', elevi: 'copii', catalog: 'prezenta', condica: 'prezenta pontaj', absente: 'prezenta absent', absenta: 'prezenta absent',
  mancare: 'meniu hrana', masa: 'meniu hrana portii', bani: 'plata hrana incasari', taxa: 'plata incasari', factura: 'plata incasari csv',
  parinte: 'parinti familie', parintii: 'parinti familie', mama: 'parinti familie', tata: 'parinti familie', link: 'linkul pagina parinti',
  colega: 'educatoare personal', coleg: 'personal', invitatie: 'personal invita', parola: 'parola cont', telefon: 'telefon',
  tabla: 'proiector ecran arata', televizor: 'proiector ecran arata', proiector: 'arata ecran', joc: 'jocul jocuri', poveste: 'povesti',
  noutati: 'nou', versiune: 'nou', ajutor: 'manual kooli',
};
const cuvinte = (s) => fara(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 2 && !STOP.has(w));
const radacina = (w) => w.slice(0, 5);

/** Pregătește căutarea pentru o listă de articole ({ titlu, cuvinte, pasi, note, roluri }). Întoarce cauta(text, rol). */
export function faCautare(articole, sinonime = {}) {
  const index = articole.map((a) => ({
    a,
    titlu: new Set(cuvinte(a.titlu).map(radacina)),
    chei: new Set(cuvinte(a.cuvinte).map(radacina)),
    corp: new Set(cuvinte([...(a.pasi || []), ...(a.note || [])].join(' ')).map(radacina)),
  }));
  return function cauta(text, rol = null) {
    const termeni = [...new Set(cuvinte(text).flatMap((w) => [w, ...cuvinte(sinonime[w] || '')]).map(radacina))];
    if (!termeni.length) return [];
    return index
      .map((x) => {
        let scor = 0;
        for (const t of termeni) scor += (x.titlu.has(t) ? 4 : 0) + (x.chei.has(t) ? 2 : 0) + (x.corp.has(t) ? 1 : 0);
        if (scor && rol && x.a.roluri?.includes(rol)) scor += 1; // întâi articolele rolului, fără să le ascundă pe celelalte
        return { a: x.a, scor };
      })
      .filter((x) => x.scor >= 2)
      .sort((x, y) => y.scor - x.scor)
      .filter((x, _, toate) => x.scor >= toate[0].scor * 0.4) // fără rezultatele mult mai slabe decât cel mai bun
      .map((x) => x.a);
  };
}

/** „🆕 Ce e nou” pentru produs: versiunile care au noutăți pentru grădiniță (sau after-school), cele noi întâi. */
export function ceENou(NOI, produs, cate = 8) {
  return Object.keys(NOI).map(Number).sort((a, b) => b - a)
    .filter((v) => NOI[v]?.[produs]?.length)
    .slice(0, cate)
    .map((v) => ({ versiune: v, data: NOI[v].data || '', puncte: NOI[v][produs] }));
}
