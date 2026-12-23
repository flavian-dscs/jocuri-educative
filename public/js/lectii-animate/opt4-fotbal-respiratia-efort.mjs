// Opționalul Ora de fotbal, clasa a IV-a: protecția individuală. Rolul respirației în efort și în refacere
// (respirația ritmică, inspirul pe nas, expirul pe gură, mersul de revenire, exercițiile de respirație);
// capacitatea pulmonară și elasticitatea toracică; tehnici de acordare reciprocă a ajutorului și sprijinului
// în execuție, în perechi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-respiratia-efort', titlu: 'Respirația în efort și în refacere; ne ajutăm la exerciții', icon: '🫁', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-respiratia-efort-refacere'] };
export const CAPITOLE = ['Plămâni și torace', 'Respirația în efort', 'Refacerea', 'Ne ajutăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['ef', '🏃', 'efortul'], ['re', '🫁', 'respirația'], ['od', '🧘', 'refacerea'], ['aj', '🤝', 'ajutorul']], 170, { m: 80 });
const DRUM = [
  ob('nas', '👃', 'aerul intră pe nas', 100, 170, 80),
  { k: 's1', w: '➜', c: '#ffffff', m: 40, x: 205, y: 170 },
  ob('pl', '🫁', 'plămânii', 312, 170, 90),
  { k: 's2', w: '➜', c: '#ffffff', m: 40, x: 420, y: 170 },
  ob('mu', '💪', 'oxigen pentru mușchi', 524, 170, 80),
  et('cu', 'plămânii stau în cutia toracică, apărați de coaste', 312, 320, '#bfdbfe', 19),
];
const TORACE = [
  et('t0', '🎗️ măsurăm pieptul cu banda', 312, 70, '#e5e7eb', 21),
  ob('in', '😮‍💨', 'după inspirația adâncă', 170, 190, 80),
  ob('ex', '😌', 'după expirația completă', 454, 190, 80),
  et('dif', 'diferența = elasticitatea toracelui', 312, 320, '#bbf7d0', 21),
];
const EFORT = coloanaCuv([['e1', '👃 inspir pe nas'], ['e2', '👄 expir pe gură'], ['e3', '🎵 respir ritmic, odată cu pașii'], ['e4', '🚫 nu îmi țin respirația']], 90, { m: 24, bg: '#bfdbfe' }, 72);
const REFACERE = coloanaCuv([['r1', '🚶 merg ușor, la pas'], ['r2', '🙆 brațele sus: inspir pe nas'], ['r3', '🙇 brațele jos: expir lung pe gură'], ['r4', '💧 câteva înghițituri de apă']], 90, { m: 24, bg: '#bbf7d0' }, 72);
const AJUTOR = [
  ob('ab', '🤸', 'la abdomene: țin gleznele colegului', 170, 160, 90),
  ob('ec', '🧍‍♂️', 'la întinderi: îi dau umărul ca sprijin', 454, 160, 90),
  ob('mi', '⚽', 'îi arunc ușor mingea cu mâna', 170, 320, 60),
  ob('ri', '🤝', 'îi întind mâna să se ridice', 454, 320, 60),
];

export const PASI = [
  // Plămâni și torace
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La fotbal alergăm mult, iar mușchii au nevoie de oxigen. Azi învățăm cum respirăm în efort, cum ne refacem după efort și cum ne ajutăm colegii la exerciții.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Aerul intră pe nas și coboară în plămâni. De acolo, oxigenul ajunge la mușchi. Plămânii stau în cutia toracică, apărați de coaste. Când inspirăm, toracele se lărgește; când expirăm, se strânge la loc.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Capacitatea pulmonară arată cât aer pot primi plămânii. Elasticitatea toracică arată cât se poate lărgi pieptul. Măsurăm pieptul cu banda după o inspirație adâncă și după o expirație completă. Diferența, de câțiva centimetri, crește cu mișcarea făcută des.', s: { obiecte: TORACE } },
  { c: 'B', q: { text: 'Ce arată diferența dintre perimetrul toracic la inspirație și la expirație?', var: ['elasticitatea toracelui', 'înălțimea corpului', 'viteza de alergare'], corect: 'elasticitatea toracelui', bine: 'Corect! Cu cât pieptul se lărgește mai mult, cu atât toracele e mai elastic.', rau: 'Diferența arată cât de mult se lărgește pieptul, adică elasticitatea toracelui.' } },

  // Respirația în efort
  { cap: 1, c: 'B', poza: 'arata', t: 'În efort respirăm ritmic: inspirăm pe nas și expirăm pe gură. Nasul încălzește și curăță aerul. Când alergăm foarte repede, putem inspira și pe gură, ca să intre mai mult aer.', s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'La alergarea ușoară, potrivim respirația cu pașii: inspirăm doi-trei pași și expirăm doi-trei pași. Și facem testul vorbirii: dacă putem spune o propoziție scurtă în timp ce alergăm, ritmul e potrivit.', s: { obiecte: cu(EFORT, 'e3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este greșit în timpul efortului?', var: ['să ne ținem respirația', 'să respirăm ritmic', 'să expirăm pe gură'], corect: 'să ne ținem respirația', bine: 'Corect! Dacă ne ținem respirația, mușchii primesc mai puțin oxigen.', rau: 'Respirația ritmică și expirul pe gură sunt bune. Greșit este să ne ținem respirația.' }, s: { obiecte: cu(EFORT, 'e4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Uneori, după un sprint, gâfâi foarte tare. E grav?' },
  { c: 'B', poza: 'arata', t: 'Este normal să respiri repede după un sprint. Dacă însă simți amețeală, durere în piept sau nu-ți mai tragi aerul, te oprești și anunți imediat profesorul.' },
  { c: 'B', q: { text: 'În timpul jocului simți amețeală. Ce faci?', var: ['mă opresc și anunț profesorul', 'alerg mai repede', 'nu spun nimănui'], corect: 'mă opresc și anunț profesorul', bine: 'Bravo! Profesorul știe cum să te ajute.', rau: 'Amețeala e un semn că trebuie să te oprești. Anunți imediat profesorul.' } },

  // Refacerea
  { cap: 2, c: 'B', poza: 'arata', t: 'Refacerea înseamnă revenirea corpului după efort. După alergare nu ne oprim brusc și nu ne culcăm pe jos. Mergem ușor, la pas, câteva minute, ca pulsul și respirația să scadă treptat.', s: { obiecte: cu(REFACERE, 'r1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Exercițiul de respirație: ridicăm brațele lateral și sus și inspirăm adânc pe nas. Coborâm brațele încet și expirăm lung pe gură. Repetăm de trei până la cinci ori. Apoi bem câteva înghițituri de apă.', s: { obiecte: cu(REFACERE, ['r2', 'r3'], { lumina: true }) } },
  { c: 'B', q: { text: 'La exercițiul de refacere, când ridicăm brațele...', var: ['inspirăm pe nas', 'expirăm pe gură', 'ne ținem respirația'], corect: 'inspirăm pe nas', bine: 'Corect! Brațele sus lărgesc pieptul, iar aerul intră ușor.', rau: 'Când ridicăm brațele, pieptul se lărgește și inspirăm pe nas. Expirăm când le coborâm.' } },
  { c: 'B', poza: 'arata', t: 'Pulsul măsurat după un minut sau două de odihnă ne arată cât de repede ne refacem. Cu cât scade mai repede, cu atât corpul nostru este mai bine pregătit pentru efort.' },
  { c: 'B', q: { text: 'Ce facem imediat după un sprint?', var: ['mergem ușor, la pas', 'ne culcăm pe jos', 'începem alt sprint'], corect: 'mergem ușor, la pas', bine: 'Bravo! Mersul ușor ajută corpul să revină treptat.', rau: 'Nu ne oprim brusc și nu ne culcăm. Mergem ușor, la pas, câteva minute.' } },

  // Ne ajutăm
  { cap: 3, c: 'B', poza: 'arata', t: 'La unele exerciții lucrăm în perechi. La abdomene, colegul ne ține gleznele lipite de sol. La întinderi sau la echilibru, ne sprijinim de umărul colegului, ca să nu cădem.', s: { obiecte: cu(AJUTOR, ['ab', 'ec'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Partenerul bun ajută ușor, fără smucituri și fără să împingă. Când colegul spune stop sau ajunge, ne oprim imediat. Dacă cineva a căzut, îi întindem mâna să se ridice.', s: { obiecte: cu(AJUTOR, 'ri', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu îi arunc colegului mingea cu mâna, ușor și la piept, ca să exerseze preluarea.', s: { obiecte: cu(AJUTOR, 'mi', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul spune stop în timp ce îl ajuți la o întindere. Ce faci?', var: ['mă opresc imediat', 'mai apăs puțin', 'râd și continui'], corect: 'mă opresc imediat', bine: 'Corect! Colegul simte cel mai bine cât poate.', rau: 'Dacă mai apăsăm, îl putem durea. Când spune stop, ne oprim imediat.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum respirăm și cum ne ajutăm.', s: { obiecte: [], card: { titlu: '⭐ Respirația și ajutorul', randuri: ['În efort: inspir pe nas, expir pe gură, ritmic', 'Nu îmi țin respirația', 'După efort: merg ușor, brațele sus – inspir', 'Toracele elastic: diferența inspirație – expirație', 'Ajut ușor; la stop mă opresc imediat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În efort inspirăm pe nas, expirăm pe gură și nu ne ținem respirația. După efort mergem ușor și facem exerciții de respirație. Ne ajutăm colegii ușor, fără smucituri.' });
  return [
    e('În efort, de obicei, inspirăm pe...', null, 'nas', ['ureche', 'gură, mereu']),
    e('După o alergare, ca să ne refacem...', null, 'mergem ușor, la pas', ['ne culcăm imediat', 'ne oprim brusc', 'sprintăm din nou']),
    e('Plămânii stau în...', null, 'cutia toracică', ['abdomen', 'brațe', 'cap']),
    e('🤸 La abdomene, colegul te ajută ținându-ți...', 'La abdomene, ce îți ține colegul ca să te ajute?', 'gleznele', ['capul', 'mâinile', 'urechile']),
    e('Când colegul spune stop, eu...', null, 'mă opresc imediat', ['mai împing puțin', 'număr până la zece']),
    e('Capacitatea pulmonară arată...', null, 'cât aer pot primi plămânii', ['cât de înalți suntem', 'câte goluri marcăm']),
  ];
}
