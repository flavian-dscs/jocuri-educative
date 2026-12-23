// Minihandbal (opțional), clasa a III-a: protecția individuală – de ce ne încălzim și cum (de sus în jos, apoi cu
// mingea), cum atenuăm șocurile (aterizare pe vârfuri cu genunchii îndoiți, căderea pe o parte, mâinile ca arc),
// respirația de refacere după efort și ajutorul reciproc în execuții (partenerul care sprijină și asigură). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt3-handbal-incalzire-siguranta', titlu: 'Încălzirea, respirația și siguranța', icon: '🔥', clasa: 3, materie: 'minihandbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-minihandbal-incalzirea-si-siguranta'] };
export const CAPITOLE = ['Pornim', 'Încălzirea', 'Atenuăm șocurile', 'Respirăm și ne ajutăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const START = rand([['inc', '🔥', 'încălzire'], ['cad', '🛡️', 'cădere sigură'], ['resp', '🌬️', 'respirație'], ['aj', '🤝', 'ajutor']], 170, { m: 80 });
const INCALZIRE = coloanaCuv([['i1', '1. alergare ușoară, câteva minute'], ['i2', '2. rotiri: cap, umeri, coate, încheieturi'], ['i3', '3. trunchi, șolduri, genunchi, glezne'], ['i4', '4. pase ușoare cu mingea']], 90, { m: 20, bg: '#fde68a' }, 75);
const SOCURI = [
  { k: 'sar', e: '🦘', m: 90, x: 150, y: 150, l: 'aterizăm pe vârfuri' },
  { k: 'gen', e: '🦵', m: 90, x: 312, y: 150, l: 'genunchii îndoiți' },
  { k: 'rul', e: '🤸', m: 90, x: 474, y: 150, l: 'cădem pe o parte, rostogolit' },
  et('nu', 'nu cădem pe brațe întinse și țepene', 312, 320, '#fecaca', 19),
];
const RESPIRATIE = [
  { k: 'nas', e: '👃', m: 90, x: 180, y: 140, l: 'tragem aer pe nas' },
  { k: 'gura', e: '😮‍💨', m: 90, x: 444, y: 140, l: 'dăm aerul afară pe gură, încet' },
  et('mers', 'mergem liniștit, nu ne așezăm brusc', 312, 300, '#bbf7d0', 19),
];
const AJUTOR = coloanaCuv([['a1', 'stau aproape și atent'], ['a2', 'sprijin cu mâna, la nevoie'], ['a3', 'spun clar: Te țin! Gata!']], 110, { m: 22, bg: '#bfdbfe' }, 85);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Înainte să jucăm minihandbal, învățăm să ne protejăm corpul: ne încălzim, știm să cădem fără să ne lovim, respirăm corect și ne ajutăm colegii.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'La handbal alergăm, sărim, ne oprim brusc și aruncăm. Corpul trebuie pregătit pentru toate acestea, ca să nu ne doară nimic la sfârșitul orei.' },

  // Încălzirea
  { cap: 1, c: 'B', poza: 'arata', t: 'Încălzirea pregătește corpul pentru efort. Mușchii se încălzesc, încheieturile se mișcă mai ușor, inima și plămânii încep să lucreze mai repede. Un corp încălzit se mișcă mai bine și se lovește mai rar.', s: { obiecte: cu(START, 'inc', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce ne încălzim înainte de joc?', var: ['ca să pregătim corpul pentru efort', 'ca să obosim înainte de meci', 'ca să pierdem timpul'], corect: 'ca să pregătim corpul pentru efort', bine: 'Corect! Un corp pregătit se mișcă mai bine și se lovește mai rar.', rau: 'Încălzirea pregătește mușchii, încheieturile, inima și plămânii pentru efort.' } },
  { c: 'B', poza: 'arata', t: 'Începem cu câteva minute de alergare ușoară. Apoi rotim, de sus în jos: capul, umerii, coatele, încheieturile mâinilor, trunchiul, șoldurile, genunchii și gleznele. La sfârșit facem pase ușoare cu mingea.', s: { obiecte: INCALZIRE } },
  { c: 'B', q: { text: 'Cu ce începem încălzirea?', var: ['cu alergare ușoară', 'cu aruncări cât mai tari', 'cu un sprint maxim'], corect: 'cu alergare ușoară', bine: 'Bravo! Pornim ușor, apoi creștem efortul.', rau: 'Începem cu alergare ușoară. Aruncările tari și sprinturile vin după ce corpul s-a încălzit.' }, s: { obiecte: cu(INCALZIRE, 'i1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și brațul de aruncare îl încălzesc mai bine, nu?' },
  { c: 'B', poza: 'bucuros', t: 'Da! La handbal umărul și cotul lucrează mult. Le rotim încet, înainte și înapoi, apoi facem pase scurte, ușoare, și abia după aceea aruncăm mai tare.', s: { obiecte: cu(INCALZIRE, 'i2', { lumina: true }) } },

  // Atenuăm șocurile
  { cap: 2, c: 'B', poza: 'arata', t: 'Atenuarea șocurilor înseamnă să facem loviturile mai blânde. După o săritură, aterizăm pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți, ca un arc. Așa genunchii nu primesc o lovitură tare.', s: { obiecte: cu(SOCURI, ['sar', 'gen'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['pe vârfuri, cu genunchii îndoiți', 'pe călcâie, cu picioarele țepene', 'pe un singur deget'], corect: 'pe vârfuri, cu genunchii îndoiți', bine: 'Corect! Genunchii îndoiți lucrează ca un arc.', rau: 'Aterizăm pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți.' } },
  { c: 'B', poza: 'arata', t: 'Dacă ne dezechilibrăm, nu ne sprijinim în brațe întinse și țepene, că ne putem lovi la încheieturi. Ne strângem, ducem bărbia spre piept și cădem pe o parte, rostogolindu-ne, ca o minge.', s: { obiecte: cu(SOCURI, ['rul', 'nu'], { lumina: true }) } },
  { c: 'B', q: { text: 'Te dezechilibrezi și cazi. Cum e mai sigur?', var: ['mă strâng și mă rostogolesc pe o parte', 'pun brațele întinse și țepene', 'cad cu capul înainte'], corect: 'mă strâng și mă rostogolesc pe o parte', bine: 'Bravo! Rostogolirea împarte lovitura pe tot corpul.', rau: 'Brațele întinse și țepene se pot lovi. Ne strângem și ne rostogolim pe o parte.' } },
  { c: 'B', poza: 'arata', t: 'Ne mai protejăm și altfel: purtăm încălțăminte sport legată bine, haine lejere, fără ceasuri, brățări sau lănțișoare, și cu unghiile tăiate scurt. Dacă ne doare ceva, ne oprim și anunțăm profesorul.' },

  // Respirăm și ne ajutăm
  { cap: 3, c: 'B', poza: 'arata', t: 'După un efort, respirăm ca să ne refacem: tragem aerul adânc pe nas și îl dăm afară încet, pe gură. Nu ne așezăm brusc pe jos, ci mergem liniștit câteva momente, până ce respirația se calmează.', s: { obiecte: RESPIRATIE } },
  { c: 'B', q: { text: 'Cum respirăm după efort, ca să ne refacem?', var: ['adânc pe nas, apoi încet pe gură', 'foarte repede, doar pe gură', 'ne ținem respirația'], corect: 'adânc pe nas, apoi încet pe gură', bine: 'Corect! Respirația liniștită ne ajută să ne odihnim.', rau: 'Respirația de refacere: tragem aerul adânc pe nas și îl dăm afară încet, pe gură.' } },
  { c: 'B', poza: 'arata', t: 'La unele exerciții lucrăm în perechi și ne ajutăm unul pe altul. Colegul care ajută stă aproape și atent, îl sprijină cu mâna dacă e nevoie și vorbește clar: Te țin! Gata! Nu glumim și nu împingem.', s: { obiecte: AJUTOR } },
  { c: 'C', poza: 'gandeste', t: 'Deci când îl ajut pe colegul meu, trebuie să fiu foarte atent la el.' },
  { c: 'B', poza: 'bucuros', t: 'Exact, {nume}! Ajutorul dat cu grijă îi dă colegului curaj. Apoi schimbăm rolurile și te ajută și el pe tine.', s: { obiecte: cu(AJUTOR, 'a1', { lumina: true }) } },
  { c: 'B', q: { text: 'Îl ajuți pe un coleg la un exercițiu. Ce faci?', var: ['stau aproape și atent la el', 'mă uit în altă parte', 'îl împing ca să râdă'], corect: 'stau aproape și atent la el', bine: 'Bravo! Așa colegul se simte în siguranță.', rau: 'Când ajutăm un coleg, stăm aproape și suntem atenți. Nu împingem și nu glumim.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne protejăm corpul la minihandbal.', s: { obiecte: [], card: { titlu: '⭐ Încălzirea și siguranța', randuri: ['Ne încălzim înainte de joc, de sus în jos', 'Aterizăm pe vârfuri, cu genunchii îndoiți', 'Cădem strânși, rostogolindu-ne pe o parte', 'După efort: aer pe nas, afară încet pe gură', 'Ne ajutăm cu grijă; dacă doare, anunțăm profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne încălzim înainte de joc, începând cu alergare ușoară. Aterizăm pe vârfuri, cu genunchii îndoiți, și cădem strânși, rostogolindu-ne. După efort respirăm adânc pe nas și încet pe gură. Când ajutăm un coleg, stăm aproape și atenți.' });
  return [
    e('🔥 Încălzirea se face...', 'Când se face încălzirea?', 'înainte de joc', ['după duș', 'doar acasă']),
    e('Încălzirea începe cu...', null, 'alergare ușoară', ['aruncări tari', 'sprint maxim']),
    e('După săritură aterizăm cu genunchii...', null, 'îndoiți', ['țepeni', 'lipiți de piept']),
    e('Când ne dezechilibrăm și cădem, ne...', null, 'strângem și ne rostogolim', ['sprijinim în brațe țepene', 'aruncăm cu capul înainte']),
    e('🌬️ După efort, aerul îl dăm afară...', 'După efort, cum dăm aerul afară?', 'încet, pe gură', ['brusc, cu țipăt', 'deloc']),
    e('Dacă ne doare ceva în timpul jocului...', null, 'anunțăm profesorul', ['jucăm mai tare', 'ne ascundem']),
  ];
}
