// Dezvoltare personală, clasa pregătitoare: Portofoliul meu și primele 100 de zile de școală. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-100-de-zile', titlu: 'Portofoliul meu și 100 de zile de școală', icon: '💯', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-portofoliul-100-de-zile'] };
export const CAPITOLE = ['Pornim', 'Portofoliul', '100 de zile', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Ai învățat deja atât de multe! Hai să vedem unde păstrăm tot ce am lucrat.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Portofoliul este o mapă în care punem lucrările noastre: desene, fișe, colaje și diplome.', s: { obiecte: [{ k: 'd', e: '📁', x: 312, y: 130, m: 140 }, { k: 'w', w: 'portofoliul', box: true, m: 30, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Când răsfoim portofoliul, vedem cât am crescut: primele linii strâmbe și apoi literele frumoase.', s: { obiecte: rand([['desen', '🖼️', 'desene'], ['fisa', '📄', 'fișe'], ['diploma', '🏅', 'diplome']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce punem în portofoliu?', var: ['desenele și fișele mele', 'gustarea', 'hainele de sport'], corect: 'desenele și fișele mele', bine: 'Bravo! Lucrările noastre stau în portofoliu.', rau: 'În portofoliu punem lucrările noastre.' }, s: { obiecte: [{ k: 'd', e: '📁', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe la iarnă, sărbătorim 100 de zile de școală! O sută înseamnă zece grupe de câte zece.', s: { obiecte: [{ k: 'd', e: '💯', x: 312, y: 150, m: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez o sută de stele și scriu ce am învățat!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee bună! La serbarea celor 100 de zile, fiecare arată ce a învățat: o poezie, un cântec, un desen.' },
  { c: 'B', q: { text: 'Ce sărbătorim după o sută de zile de școală?', var: ['ce am învățat', 'ziua mamei', 'începutul verii'], corect: 'ce am învățat', bine: 'Corect! Sărbătorim tot ce am învățat.', rau: 'La 100 de zile sărbătorim ce am învățat.' }, s: { obiecte: [{ k: 'd', e: '🎉', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Cum vedem cât am progresat?', var: ['răsfoim portofoliul', 'aruncăm desenele', 'ne uităm pe geam'], corect: 'răsfoim portofoliul', bine: 'Da! Portofoliul ne arată cât am crescut.', rau: 'Răsfoind portofoliul vedem cât am progresat.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: fiecare lucrare contează. Păstreaz-o cu grijă în portofoliu și bucură-te de tot ce ai reușit!', s: { obiecte: [], card: { titlu: '⭐ Portofoliul meu', randuri: ['Păstrez lucrările', 'Văd cât am crescut', 'Sărbătorim 100 de zile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În portofoliu păstrăm desenele, fișele și diplomele. După 100 de zile sărbătorim ce am învățat.' });
  return [
    e('📁 Mapa cu lucrările mele se numește...', 'Cum se numește mapa cu lucrările mele?', 'portofoliu', ['penar', 'ghiozdan']),
    e('🏅 Am primit o diplomă. O pun...', 'Am primit o diplomă. Unde o pun?', 'în portofoliu', ['la gunoi', 'sub pat']),
    e('O sută înseamnă câte grupe de zece?', null, 'zece', ['două', 'cinci']),
    e('La serbarea de 100 de zile arătăm...', null, 'ce am învățat', ['ce am mâncat', 'nimic']),
    e('Primul meu desen îl...', null, 'păstrez', ['rup', 'arunc']),
  ];
}
