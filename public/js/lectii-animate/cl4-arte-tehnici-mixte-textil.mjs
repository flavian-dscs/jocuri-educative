// Arte vizuale și abilități practice, clasa a IV-a: tehnici mixte și pictura pe textil – tehnica mixtă (mai multe
// tehnici în aceeași lucrare); acuarela pentru suprafețe mari, apoi, după uscare, creioanele colorate pentru detalii;
// creioanele acuarelabile; pictura pe textil cu culori pentru textile și termofixare (adultul calcă pe dos), pânza de
// bumbac spălată și întinsă, cartonul din interior, schița transferată; alte suporturi (ceramică, sticlă cu contur în
// relief, lemn șlefuit) și alegerea materialului după mesaj; atelierul: săculețul de pânză cu un mesaj, cu șorț, culori
// netoxice și fierul de călcat doar la adult. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-tehnici-mixte-textil', titlu: 'Tehnici mixte și pictura pe textil', icon: '👕', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-tehnici-mixte-textil'] };
export const CAPITOLE = ['Pornim', 'Tehnici mixte', 'Pictura pe textil', 'Alte suporturi', 'Atelierul', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const IMG = (k, img, x, y, m, h) => ({ k, img, x, y, m, h });

// fluturele în tehnică mixtă: întâi pete de acuarelă, apoi detaliile cu creioanele colorate
const fluture = (creion) => svg(
  '<defs><filter id="u"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="240" height="200" rx="10" fill="#fdfcf7"/>' +
    '<g filter="url(#u)" opacity=".75"><ellipse cx="78" cy="72" rx="52" ry="40" fill="#fb923c"/><ellipse cx="162" cy="72" rx="52" ry="40" fill="#fb923c"/>' +
    '<ellipse cx="88" cy="138" rx="36" ry="30" fill="#38bdf8"/><ellipse cx="152" cy="138" rx="36" ry="30" fill="#38bdf8"/><rect x="10" y="168" width="220" height="24" fill="#86efac"/></g>' +
    (creion
      ? `<g fill="none" stroke="${INCHIS}" stroke-width="2" stroke-linecap="round">` +
        '<path d="M118 70 C96 26 30 24 28 66 C26 100 70 112 116 100"/><path d="M122 70 C144 26 210 24 212 66 C214 100 170 112 124 100"/>' +
        '<path d="M116 104 C80 108 52 126 60 152 C68 174 104 166 116 128"/><path d="M124 104 C160 108 188 126 180 152 C172 174 136 166 124 128"/>' +
        '<path d="M116 80 L60 54 M116 86 L52 80 M124 80 L180 54 M124 86 L188 80 M116 116 L80 140 M124 116 L160 140"/>' +
        '<path d="M118 60 Q108 30 96 22 M122 60 Q132 30 144 22"/><path d="M30 186 l4 -14 M46 188 l3 -16 M190 188 l4 -14 M206 186 l3 -15"/></g>' +
        `<ellipse cx="120" cy="96" rx="6" ry="40" fill="#78350f"/>` + [[64, 60], [176, 60], [84, 144], [156, 144]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fef3c7" stroke="${INCHIS}" stroke-width="1.5"/>`).join('')
      : ''),
  240, 200,
);
// săculețul de pânză: cu cartonul în interior (punctat) și desenul pictat
const saculet = (pictat, carton = true) => svg(
  '<rect width="220" height="240" rx="10" fill="#e0f2fe"/>' +
    '<path d="M64 74 Q64 24 92 24 Q110 24 110 74 M110 74 Q110 24 128 24 Q156 24 156 74" fill="none" stroke="#e7e5e4" stroke-width="9"/>' +
    '<rect x="30" y="70" width="160" height="160" rx="6" fill="#fafaf9" stroke="#a8a29e" stroke-width="2"/>' +
    (carton ? '<rect x="40" y="80" width="140" height="140" fill="none" stroke="#b45309" stroke-width="3" stroke-dasharray="8 6"/>' : '') +
    (pictat
      ? '<rect x="104" y="150" width="12" height="40" fill="#92400e"/><circle cx="110" cy="132" r="34" fill="#16a34a"/><circle cx="92" cy="122" r="6" fill="#dc2626"/><circle cx="124" cy="140" r="6" fill="#dc2626"/><circle cx="114" cy="112" r="6" fill="#dc2626"/>' +
        `<text x="110" y="212" font-size="17" font-family="Arial" font-weight="700" fill="#1d4ed8" text-anchor="middle">Ocrotim natura</text>`
      : ''),
  220, 240,
);
const SUPORTURI = [
  { k: 'cer', e: '☕', l: 'ceramică', x: 100, y: 140, m: 80 }, { k: 'sti', e: '🫙', l: 'sticlă', x: 245, y: 140, m: 80 },
  { k: 'lemn', e: '📦', l: 'lemn', x: 390, y: 140, m: 80 }, { k: 'tex', e: '👕', l: 'textil', x: 530, y: 140, m: 80 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi facem două lucruri noi: amestecăm tehnicile în aceeași lucrare și pictăm pe pânză, ca desenul să poată fi purtat și folosit.', s: { obiecte: rand([['acu', '🎨', 'acuarelă'], ['cr', '🖍️', 'creioane colorate'], ['tr', '👕', 'pânză']], 150, { m: 96 }) } },
  { c: 'C', poza: 'gandeste', t: 'Să pun creioane peste acuarelă? Nu se strică desenul?' },
  { c: 'B', poza: 'arata', t: 'Dimpotrivă, tehnicile se ajută una pe alta! Când folosim două sau mai multe tehnici în aceeași lucrare, spunem că lucrăm într-o tehnică mixtă.', s: { obiecte: [], creta: ['tehnică mixtă =', 'două sau mai multe tehnici', 'în aceeași lucrare'], cretaY: 130 } },

  // Tehnici mixte
  { cap: 1, c: 'B', poza: 'arata', t: 'Pasul întâi: cu acuarela pictăm repede suprafețele mari, cu pete transparente și moi: aripile fluturelui, iarba. Apoi lăsăm foaia să se usuce bine.', s: { creta: [], obiecte: [IMG('f1', fluture(false), 312, 165, 300, 250)] } },
  { c: 'B', poza: 'arata', t: 'Pasul doi: pe hârtia uscată, desenăm cu creioanele colorate detaliile: conturul aripilor, nervurile, antenele, firele de iarbă. Acuarela dă culoare și lumină, iar creionul dă precizie.', s: { obiecte: [IMG('f1', fluture(false), 165, 165, 270, 225), IMG('f2', fluture(true), 459, 165, 270, 225), et('p1', '1. acuarelă', 165, 300, 18), et('p2', '2. creioane colorate', 459, 300, 18)] } },
  { c: 'B', poza: 'arata', t: 'Mai există și creioanele acuarelabile. Colorezi cu ele ca de obicei, apoi treci peste desen cu o pensulă udă. Culoarea se topește și arată ca o acuarelă.', s: { obiecte: rand([['c', '🖍️', 'colorez'], ['p', '🖌️', 'pensula udă'], ['a', '💧', 'culoarea se topește']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Când desenăm detaliile cu creioanele colorate peste acuarelă?', var: ['după ce acuarela s-a uscat', 'cât timp e foarte udă', 'înainte de orice'], corect: 'după ce acuarela s-a uscat', bine: 'Corect! Pe hârtia uscată, creionul desenează curat și nu rupe foaia.', rau: 'Pe hârtia udă, creionul se înmoaie și poate rupe foaia. Așteptăm să se usuce acuarela.' } },
  { c: 'C', poza: 'bucuros', t: 'Am pictat cerul cu acuarelă și apoi am desenat cu creionul niște păsări mici. Parcă e o ilustrație dintr-o carte!' },

  // Pictura pe textil
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum pictăm pe pânză. Guașa obișnuită iese la prima spălare. De aceea folosim culori speciale pentru textile. Multe dintre ele se fixează cu căldură: după ce s-au uscat, un adult calcă lucrarea pe dos, cum scrie pe ambalaj. Aceasta se numește termofixare.', s: { obiecte: [], creta: ['termofixare = culoarea se fixează cu căldură', 'adultul calcă pe dos, după uscare'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Cea mai potrivită este o pânză albă de bumbac, spălată înainte. Dacă pictăm un tricou sau un săculeț, punem înăuntru un carton. Cartonul întinde pânza și oprește culoarea să treacă pe partea cealaltă.', s: { creta: [], obiecte: [IMG('s0', saculet(false), 312, 175, 240, 262), et('cart', 'cartonul din interior', 520, 175, 18)] } },
  { c: 'B', q: { text: 'De ce punem un carton în interiorul săculețului?', var: ['ca să nu treacă culoarea pe spate', 'ca să fie mai greu', 'ca să se usuce mai repede'], corect: 'ca să nu treacă culoarea pe spate', bine: 'Bravo! Cartonul oprește culoarea și ține pânza întinsă.', rau: 'Fără carton, culoarea trece prin pânză pe partea cealaltă. Cartonul o oprește și ține pânza întinsă.' } },
  { c: 'B', q: { text: 'Cine calcă lucrarea pe dos, ca să fixeze culorile?', var: ['un adult', 'copilul singur', 'nimeni, nu e nevoie'], corect: 'un adult', bine: 'Corect! Fierul de călcat e fierbinte, așa că îl folosește doar un adult.', rau: 'Fierul de călcat e fierbinte și poate arde. Termofixarea o face un adult.' } },

  // Alte suporturi
  { cap: 3, c: 'B', poza: 'arata', t: 'Putem picta și pe alte suporturi, dar fiecare are culorile lui. Pe ceramică folosim culori pentru ceramică. Pe sticlă, culori pentru sticlă și un contur în relief, ca la vitralii. Lemnul îl netezim întâi cu hârtie abrazivă, apoi îl pictăm.', s: { obiecte: SUPORTURI } },
  { c: 'B', poza: 'arata', t: 'Alegem materialul după mesajul pe care vrem să-l transmitem. Un tricou cu desen arată că suntem o echipă. Un borcan pictat lasă lumina să treacă, ca un felinar. O cutie de lemn păstrează amintiri, iar o cană pictată devine un cadou.', s: { obiecte: SUPORTURI } },
  { c: 'B', q: { text: 'Vrei ca lumina să treacă prin desenul tău, ca printr-un vitraliu. Ce suport alegi?', var: ['sticla', 'lemnul', 'pânza groasă'], corect: 'sticla', bine: 'Bravo! Sticla e transparentă, iar culorile pentru sticlă lasă lumina să treacă.', rau: 'Lemnul și pânza groasă nu lasă lumina să treacă. Sticla e transparentă, ca un vitraliu.' } },

  // Atelierul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pictăm un săculeț de pânză pentru cumpărături, cu un mesaj despre natură. Ai nevoie de un săculeț de bumbac, un carton, culori pentru textile potrivite pentru copii, pensule, un creion și un șorț.', s: { obiecte: rand([['s', '🛍️', 'săculeț de bumbac'], ['c', '📦', 'carton'], ['p', '🖌️', 'culori pentru textile'], ['sort', '🥼', 'șorț']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Lucrăm pas cu pas. Facem schița pe hârtie. O copiem ușor, cu creionul, pe pânză. Punem cartonul înăuntru. Pictăm întâi suprafețele mari, apoi detaliile, cu puțină culoare pe pensulă. Lăsăm să se usuce.', s: { obiecte: [IMG('s1', saculet(true), 170, 175, 230, 251)], creta: ['1. schița pe hârtie', '2. o copiem ușor pe pânză', '3. cartonul înăuntru', '4. pictăm: mare, apoi detalii', '5. uscare, apoi adultul calcă'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Siguranța: purtăm șorț și acoperim masa. Folosim doar culori pentru textile potrivite pentru copii, nu pictăm pe piele și nu pe hainele pe care le purtăm. Fierul de călcat îl folosește doar adultul. La final ne spălăm pe mâini.', s: { creta: [], obiecte: rand([['so', '🥼', 'șorț'], ['fi', '🔥', 'fierul: doar adultul'], ['m', '🧼', 'mâini curate']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am pictat un copac cu mere și am scris Ocrotim natura. Mama a călcat pe dos și acum mergem cu săculețul la piață!', s: { obiecte: [IMG('s1', saculet(true, false), 312, 175, 240, 262)] } },
  { c: 'B', q: { text: 'Ce se întâmplă după ce culorile de pe săculeț s-au uscat?', var: ['adultul calcă pe dos, ca să le fixeze', 'îl spălăm imediat în apă fierbinte', 'îl punem la frigider'], corect: 'adultul calcă pe dos, ca să le fixeze', bine: 'Corect! Căldura fixează culorile, iar săculețul poate fi apoi spălat.', rau: 'Culorile pentru textile se fixează cu căldură: adultul calcă săculețul pe dos.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Tehnici mixte și textil', randuri: ['Tehnica mixtă: mai multe tehnici în aceeași lucrare', 'Întâi acuarela, apoi, pe uscat, creioanele', 'Pe pânză: culori pentru textile și carton înăuntru', 'Termofixarea: adultul calcă pe dos', 'Alegem suportul după mesaj'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Tehnica mixtă folosește mai multe tehnici. Detaliile cu creionul vin după ce acuarela s-a uscat. Pe pânză folosim culori pentru textile, fixate cu căldură de un adult.' });
  return [
    e('Acuarela și creioanele colorate în aceeași lucrare formează o...', null, 'tehnică mixtă', ['natură statică', 'machetă']),
    e('Cu creioanele colorate peste acuarelă desenăm mai ales...', null, 'detaliile', ['fondul mare', 'nimic']),
    e('👕 Pe un tricou pictăm cu...', 'Cu ce culori pictăm pe un tricou?', 'culori pentru textile', ['guașă obișnuită', 'cretă colorată']),
    e('Fixarea culorii cu căldură se numește...', null, 'termofixare', ['hașurare', 'stilizare']),
    e('🫙 Ce suport lasă lumina să treacă prin desen?', 'Ce suport lasă lumina să treacă prin desen?', 'sticla', ['lemnul', 'cartonul']),
    e('Fierul de călcat îl folosește...', null, 'doar un adult', ['orice copil', 'nimeni']),
  ];
}
