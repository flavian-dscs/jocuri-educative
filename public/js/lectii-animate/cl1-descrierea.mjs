// Comunicare în limba română, clasa I: descriem un obiect (formă, culoare, mărime, material, folosire)
// și o persoană (cum arată și cum este); ghicitori prin descriere. Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-descrierea', titlu: 'Descriem un obiect sau o persoană', icon: '🔎', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-descrierea'] };
export const CAPITOLE = ['Pornim', 'Obiectul', 'Ghicim', 'Persoana', 'Regula'];

const INTREBARI = coloanaCuv([['i1', 'Ce formă are?'], ['i2', 'Ce culoare are?'], ['i3', 'Cât de mare este?'], ['i4', 'Din ce e făcut?'], ['i5', 'La ce folosește?']], 70, { m: 24, x: 400 }, 66);
const MINGE = { k: 'ob', e: '⚽', x: 120, y: 200, m: 120 };
const GHICI = { k: 'ob', e: '❓', x: 312, y: 180, m: 140 };
const BUNICA = { k: 'bun', e: '👵', x: 140, y: 200, m: 130 };
const DESCR = coloanaCuv([['d1', 'Cum arată: scundă, păr alb'], ['d2', 'Cum este: veselă, harnică']], 160, { m: 24, x: 410 }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să descriem un obiect sau o persoană, ca cine ne ascultă să și-l poată închipui.' },
  { c: 'C', poza: 'gandeste', t: 'Și ce spunem când descriem?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru un obiect răspundem la câteva întrebări: ce formă are, ce culoare, cât de mare este, din ce e făcut și la ce folosește.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Uite mingea mea: este rotundă, albă cu pete negre și nu e prea mare. Este ușoară și o lovim cu piciorul când jucăm fotbal.', s: { obiecte: [MINGE, ...INTREBARI.map((o) => ({ ...o, lumina: true }))] } },
  { c: 'B', q: { text: 'Care cuvânt spune forma mingii?', var: ['rotundă', 'albă', 'ușoară'], corect: 'rotundă', bine: 'Bravo! Rotundă este forma. Albă este culoarea.', rau: 'Forma mingii este rotundă. Albă este culoarea, iar ușoară spune cât cântărește.' }, s: { obiecte: [{ ...MINGE, x: 312, y: 180 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ne jucăm de-a ghicitorile. Eu descriu un obiect, tu ghicești ce este. Ascultă bine fiecare cuvânt!', s: { obiecte: [GHICI] } },
  { c: 'B', q: { text: 'Este galbenă, lungă și curbată. Îi dăm jos coaja înainte s-o mâncăm. Ce este?', var: ['banana', 'mărul', 'lămâia'], corect: 'banana', bine: 'Corect! Banana este galbenă, lungă și curbată.', rau: 'Lungă și curbată, cu coajă galbenă: este banana.' } },
  { c: 'B', q: { text: 'Are patru picioare și o tăblie de lemn. Pe ea scriem și mâncăm. Ce este?', var: ['masa', 'scaunul', 'patul'], corect: 'masa', bine: 'Bravo! Pe masă scriem și mâncăm.', rau: 'Pe masă scriem și mâncăm. Scaunul are tot patru picioare, dar pe el stăm.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum descriu eu! Este subțire și lung, cu vârful ascuțit. Scriem cu el, iar ce scriem se poate șterge cu guma.' },
  { c: 'B', q: { text: 'Ce obiect a descris copilul?', var: ['creionul', 'pixul', 'caietul'], corect: 'creionul', bine: 'Perfect! Ce scriem cu creionul se șterge cu guma.', rau: 'Este creionul: pixul nu se șterge cu guma.' }, s: { obiecte: [{ k: 'ob', e: '✏️', x: 312, y: 180, m: 140 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O persoană o descriem în două feluri. Spunem cum arată: înaltă sau scundă, ce păr și ce ochi are. Și spunem cum este: veselă, harnică, bună la suflet.', s: { obiecte: [BUNICA, ...DESCR] } },
  { c: 'B', poza: 'arata', t: 'Uite cum o descriu pe bunica mea: Este scundă, are părul alb și ochii albaștri. Este veselă și harnică și face cei mai buni cozonaci.', s: { obiecte: [BUNICA, ...DESCR.map((o) => ({ ...o, lumina: true }))] } },
  { c: 'B', q: { text: 'Care cuvânt spune cum este bunica, nu cum arată?', var: ['harnică', 'scundă', 'cu părul alb'], corect: 'harnică', bine: 'Corect! Harnică spune cum este bunica: îi place să muncească.', rau: 'Scundă și cu părul alb spun cum arată. Harnică spune cum este.' }, s: { obiecte: [BUNICA, ...DESCR] } },
  { c: 'B', poza: 'arata', t: 'Când descriem o persoană, folosim cuvinte frumoase. Nu râdem niciodată de felul în care arată cineva.', s: { obiecte: [{ k: 'em', e: '🤝', x: 312, y: 170, m: 130 }] } },
  { c: 'B', q: { text: 'Cum îl descrii frumos pe un coleg?', var: ['Este vesel și prietenos.', 'Este ciudat.', 'Nu-mi place.'], corect: 'Este vesel și prietenos.', bine: 'Bravo! Ai ales cuvinte frumoase.', rau: 'Folosim cuvinte frumoase: Este vesel și prietenos.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum descriem.', s: { obiecte: [], card: { titlu: '⭐ Descrierea', randuri: ['Obiectul: formă, culoare, mărime, material, folosire.', 'Persoana: cum arată și cum este.', 'Folosim cuvinte frumoase.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Obiectul: formă, culoare, mărime, material. Persoana: cum arată și cum este.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce cuvânt spune culoarea?', null, 'verde', ['pătrat', 'mare']),
    e('Ce cuvânt spune forma?', null, 'pătrat', ['roșu', 'greu']),
    e('E rotund, roșu și dulce. Crește în pom. Ce este?', null, 'mărul', ['morcovul', 'castravetele']),
    e('Are copertă și pagini. Din ea citim. Ce este?', null, 'cartea', ['pensula', 'mingea']),
    e('Ce cuvânt spune cum este o persoană?', null, 'bună la suflet', ['înaltă', 'cu ochi verzi']),
    e('Ce cuvânt spune cum arată o persoană?', null, 'înaltă', ['harnică', 'veselă']),
  ];
}
