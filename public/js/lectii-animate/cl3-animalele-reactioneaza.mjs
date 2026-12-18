// Științe ale naturii, clasa a III-a: Cum reacționează animalele la frig (blană deasă, migrație, hibernare), la căldură (umbră, gâfâit, activitate noaptea), la pericol (fuga, ghemul, carapacea, camuflajul) și la mișcare. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-animalele-reactioneaza', titlu: 'Cum reacționează animalele: frig, căldură, pericol', icon: '🦔', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-reactii-animale'] };
export const CAPITOLE = ['Pornim', 'Frigul', 'Căldura', 'Pericolul și mișcarea', 'Regula'];

const FRIG = [
  { k: 'h0', w: 'Cum trec iarna?', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 50 },
  ...rand([['h1', '🦊', 'blană mai deasă'], ['h2', '🐦', 'pleacă în țări calde'], ['h3', '🦔', 'doarme toată iarna']], 180, { m: 86 }),
];
const PERICOL = rand([['p1', '🐇', 'fuge'], ['p2', '🦔', 'se face ghem'], ['p3', '🐢', 'intră în carapace'], ['p4', '🦎', 'își lasă coada']], 150, { m: 72 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Animalele simt frigul, căldura și pericolul, la fel ca noi. Azi aflăm ce fac ele atunci.' },
  { c: 'C', poza: 'gandeste', t: 'Eu, când îmi e frig, îmi pun o geacă. Dar animalele ce fac?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Animalele nu au geacă, dar toamna le crește o blană mai deasă, de iarnă. Vulpea, lupul și veverița au iarna blana mai groasă. Hermina și iepurele polar își schimbă chiar culoarea în alb, ca să nu se vadă pe zăpadă.', s: { obiecte: FRIG.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Unele păsări pleacă toamna spre țări mai calde, unde găsesc hrană, și se întorc primăvara. Berzele, rândunelele și cocorii fac așa. Această călătorie se numește migrație.', s: { obiecte: FRIG.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Alte animale dorm aproape toată iarna. Ariciul, liliacul și marmota hibernează: inima le bate rar, corpul se răcește și trăiesc din grăsimea strânsă peste vară. Ursul doarme iarna în bârlog, dar somnul lui e mai ușor.', s: { obiecte: FRIG } },
  { c: 'B', q: { text: 'Cum se numește călătoria berzelor spre țările calde?', var: ['migrație', 'hibernare', 'camuflaj'], corect: 'migrație', bine: 'Bravo! Berzele migrează toamna și se întorc la noi primăvara.', rau: 'Plecarea păsărilor spre țări calde se numește migrație.' }, s: { obiecte: [{ k: 'ba', e: '🐦', l: 'barza', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce face ariciul iarna?', var: ['hibernează', 'migrează', 'își face cuib'], corect: 'hibernează', bine: 'Corect! Ariciul doarme toată iarna, ascuns într-un culcuș de frunze.', rau: 'Ariciul nu poate zbura departe. El hibernează: doarme toată iarna.' }, s: { obiecte: [{ k: 'ar', e: '🦔', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când e foarte cald, animalele caută umbra și apa. Vacile stau la umbra copacilor, iar porcii și bivolii se tăvălesc în noroi, care îi răcorește.', s: { obiecte: rand([['c1', '🐄', 'la umbră'], ['c2', '🐃', 'în noroi'], ['c3', '🐕', 'gâfâie']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Câinele nu transpiră ca noi. Ca să se răcorească, gâfâie cu limba afară. Elefantul își flutură urechile mari, ca pe niște evantaie. În deșert, multe animale dorm ziua în vizuini și ies noaptea, când e răcoare.', s: { obiecte: rand([['c3', '🐕', 'gâfâie'], ['c4', '🐘', 'urechi-evantai'], ['c5', '🦊', 'iese noaptea']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci de-asta stă cățelul meu cu limba afară vara!' },
  { c: 'B', q: { text: 'Ce face câinele ca să se răcorească?', var: ['gâfâie', 'hibernează', 'își albește blana'], corect: 'gâfâie', bine: 'Exact! Gâfâind cu limba afară, câinele scapă de căldură.', rau: 'Câinele se răcorește gâfâind cu limba afară.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când simt un pericol, animalele se apără în multe feluri. Iepurele fuge foarte repede. Ariciul se face ghem cu țepii în afară. Țestoasa intră în carapace. Șopârla își poate lăsa coada în urmă, iar mai târziu îi crește alta.', s: { obiecte: PERICOL } },
  { c: 'B', poza: 'arata', t: 'Altele se ascund chiar sub ochii noștri. Lăcusta verde stă în iarba verde, iar cameleonul își schimbă culoarea. Când un animal se confundă cu locul în care stă, spunem că se camuflează.', s: { obiecte: rand([['m1', '🦗', 'lăcusta în iarbă'], ['m2', '🦎', 'cameleonul']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum se apără țestoasa?', var: ['intră în carapace', 'fuge foarte repede', 'zboară'], corect: 'intră în carapace', bine: 'Bravo! Carapacea tare este casa și scutul țestoasei.', rau: 'Țestoasa e lentă, dar își ascunde capul și picioarele în carapace.' }, s: { obiecte: PERICOL } },
  { c: 'B', poza: 'arata', t: 'Animalele reacționează repede și la mișcare. Broasca prinde musca doar când aceasta zboară, pentru că vede ușor ce se mișcă. Iepurele încremenește când vede o umbră mișcându-se, apoi o rupe la fugă.', s: { obiecte: rand([['v1', '🐸', 'vede ce se mișcă'], ['v2', '🪰', 'musca zboară']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Când prinde broasca o muscă?', var: ['când musca se mișcă', 'când musca doarme', 'niciodată'], corect: 'când musca se mișcă', bine: 'Corect! Broasca observă ușor tot ce se mișcă.', rau: 'Broasca vede foarte bine mișcarea: prinde musca atunci când zboară.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare animal are felul lui de a se apăra de frig, de căldură și de pericol.', s: { obiecte: [], card: { titlu: '⭐ Animalele reacționează', randuri: ['La frig: blană deasă, migrație sau hibernare.', 'La căldură: umbră, apă, noroi; câinele gâfâie.', 'La pericol: fug, se fac ghem, se ascund sau se camuflează.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'La frig: blană deasă, migrație, hibernare. La căldură: umbră și apă. La pericol: fuga, ghemul, carapacea, camuflajul.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care pasăre pleacă toamna în țări calde?', 'barza', ['vrabia', 'cioara']),
    e('Care animal hibernează?', 'liliacul', ['vulpea', 'lupul']),
    e('Cum se apără ariciul?', 'se face ghem', ['zboară', 'sapă o vizuină'], 'Ariciul se face ghem, cu țepii în afară.'),
    e('De ce își schimbă hermina blana în alb iarna?', 'să nu se vadă', ['să se încălzească', 'să fie frumos'], 'Pe zăpadă, blana albă nu se vede: hermina se camuflează.'),
    e('Ce fac vacile vara, la prânz?', 'stau la umbră', ['se fac ghem', 'migrează'], 'Când e cald, animalele caută umbra și apa.'),
    e('Cum se numește ascunderea lăcustei verzi în iarbă?', 'camuflaj', ['migrație', 'hibernare'], 'Camuflajul înseamnă că animalul se confundă cu locul în care stă.'),
  ];
}
