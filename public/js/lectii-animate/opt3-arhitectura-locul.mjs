// Opțional „De-a arhitectura”, clasa a III-a: Fiecare loc e altfel – cadrul natural, geografic și climatic al unui loc
// (casa potrivită locului: munte, câmpie, Deltă, țări calde), specificul și memoria locului; povestea unui loc și cartea poștală. Profesor: Penso.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-locul', titlu: 'Fiecare loc e altfel: cadrul natural, specificul și memoria locului', icon: '🏞️', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-locul'] };
export const CAPITOLE = ['Pornim', 'Cadrul natural', 'Casa potrivită locului', 'Memoria locului', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const RELIEF = [{ k: 'munte', e: '🏔️', l: 'munte', x: 110, y: 120, m: 90 }, { k: 'deal', e: '⛰️', l: 'deal', x: 260, y: 120, m: 90 }, { k: 'campie', e: '🌾', l: 'câmpie', x: 400, y: 120, m: 90 }, { k: 'apa', e: '🌊', l: 'mare, Deltă', x: 530, y: 120, m: 90 }];
const VREME = [{ k: 'zap', e: '❄️', l: 'zăpadă', x: 130, y: 280, m: 60 }, { k: 'ploaie', e: '🌧️', l: 'ploaie', x: 260, y: 280, m: 60 }, { k: 'vant', e: '💨', l: 'vânt', x: 384, y: 280, m: 60 }, { k: 'soare', e: '☀️', l: 'arșiță', x: 504, y: 280, m: 60 }];
const CASE = [
  { k: 'cm', e: '🏔️', x: 110, y: 100, m: 70 }, et('cm2', 'acoperiș înclinat, lemn', 330, 100, '#bfdbfe', 22),
  { k: 'cd', e: '🌾', x: 110, y: 200, m: 70 }, et('cd2', 'acoperiș de stuf, pereți albi', 330, 200, '#bbf7d0', 22),
  { k: 'cc', e: '☀️', x: 110, y: 300, m: 70 }, et('cc2', 'ziduri groase, ferestre mici', 330, 300, '#fde68a', 22),
];
const MEMORIE = [{ k: 'ceas', e: '🕰️', l: 'clădiri vechi', x: 130, y: 150, m: 90 }, { k: 'pov', e: '📖', l: 'povești', x: 312, y: 150, m: 90 }, { k: 'bun', e: '👵', l: 'amintirile bunicilor', x: 494, y: 150, m: 90 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Am pictat multe peisaje: munți, câmpii, sate de lângă apă. Fiecare loc era altfel. Azi aflăm ce face un loc să fie deosebit.' },
  { c: 'C', poza: 'gandeste', t: 'De ce nu arată toate casele la fel, peste tot?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bună întrebare! Pentru că fiecare casă trebuie să se potrivească locului în care stă. Iar fiecare loc are natura lui și povestea lui.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, cadrul natural. Un loc poate fi la munte, pe deal, la câmpie sau lângă apă. Asta se numește relieful locului.', s: { obiecte: RELIEF } },
  { c: 'B', poza: 'arata', t: 'Fiecare loc are și clima lui: cât de des plouă sau ninge, cât de tare bate vântul, cât de cald e vara. La munte e mai rece și ninge mult. La câmpie verile sunt mai calde.', s: { obiecte: [...RELIEF, ...VREME] } },
  { c: 'B', q: { text: 'Unde ninge de obicei cel mai mult?', var: ['la munte', 'la câmpie', 'pe malul mării, vara'], corect: 'la munte', bine: 'Corect! La munte e mai rece și ninge mult.', rau: 'La câmpie și la mare e mai cald. Cel mai mult ninge la munte.' }, s: { obiecte: cu([...RELIEF, ...VREME], ['munte', 'zap'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum vezi de ce casele sunt diferite. La munte, acoperișurile sunt foarte înclinate, ca zăpada să alunece de pe ele. Casele se fac din lemnul pădurilor din jur și din piatră.', s: { obiecte: cu(CASE, ['cm', 'cm2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În Delta Dunării, unde crește mult stuf, casele vechi au acoperișuri de stuf și pereți văruiți în alb, adesea cu ferestre albastre.', s: { obiecte: cu(CASE, ['cd', 'cd2'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și la câmpie, cum erau casele?' },
  { c: 'B', poza: 'arata', t: 'La câmpie, unde pădurile sunt rare, multe case vechi erau făcute din chirpici, adică din lut cu paie. În față aveau o prispă lată, unde era umbră vara.', s: { obiecte: [{ k: 'camp', e: '🌾', x: 200, y: 160, m: 100 }, { k: 'casa', e: '🏡', l: 'casă cu prispă', x: 430, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'În țările foarte calde, casele au ziduri groase și ferestre mici, ca să țină răcoarea înăuntru. Fiecare casă e un răspuns la întrebarea: ce cere locul acesta?', s: { obiecte: cu(CASE, ['cc', 'cc2'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce au casele de la munte acoperișuri foarte înclinate?', var: ['ca zăpada să alunece', 'ca să fie mai multe etaje', 'ca să fie mai ieftine'], corect: 'ca zăpada să alunece', bine: 'Bravo! Pe un acoperiș înclinat nu se adună prea multă zăpadă.', rau: 'Etajele și prețul nu țin de asta. Acoperișul înclinat lasă zăpada să alunece.' }, s: { obiecte: CASE } },
  { c: 'B', q: { text: 'Ce material se găsea ușor pentru acoperișuri în Delta Dunării?', var: ['stuful', 'piatra de munte', 'sticla'], corect: 'stuful', bine: 'Corect! Stuful crește din belșug în Deltă.', rau: 'Piatra de munte e departe de Deltă. Acolo crește mult stuf.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe lângă natură, fiecare loc are un specific: ce îl face deosebit. Pot fi casele, meșteșugurile, mâncărurile, obiceiurile sau un râu care trece prin mijlocul lui.', s: { obiecte: [et('sp', 'specificul locului', 312, 110, '#fde68a', 34), et('sp2', 'ce îl face deosebit', 312, 220, '#bbf7d0', 28)] } },
  { c: 'B', poza: 'arata', t: 'Și fiecare loc are o memorie. Clădirile vechi, poveștile, numele străzilor și amintirile bunicilor păstrează ce s-a întâmplat acolo de-a lungul timpului.', s: { obiecte: MEMORIE } },
  { c: 'C', poza: 'gandeste', t: 'Bunica îmi spune că pe locul magazinului din colț era o fântână unde se adunau oamenii.' },
  { c: 'B', poza: 'bucuros', t: 'Asta e memoria locului! Când păstrăm o clădire veche sau spunem povestea ei mai departe, locul nu-și uită trecutul.' },
  { c: 'B', poza: 'arata', t: 'Unele clădiri vechi sunt monumente istorice. Legea le protejează, ca să rămână și pentru cei care vor trăi după noi, peste o sută de ani.', s: { obiecte: [{ k: 'mon', e: '🏰', l: 'monument istoric', x: 312, y: 150, m: 150 }] } },
  { c: 'B', q: { text: 'Ce păstrează memoria unui loc?', var: ['clădirile vechi și poveștile oamenilor', 'doar mașinile noi', 'doar reclamele'], corect: 'clădirile vechi și poveștile oamenilor', bine: 'Perfect! Ele ne spun ce s-a întâmplat acolo demult.', rau: 'Mașinile și reclamele se schimbă repede. Memoria locului o păstrează clădirile vechi și poveștile oamenilor.' }, s: { obiecte: MEMORIE } },
  { c: 'B', poza: 'arata', t: 'Acum, o activitate: carte poștală despre locul tău! Pe o parte a unui carton, desenează locul cel mai frumos din localitatea ta.', s: { obiecte: [{ k: 'cp', e: '🖼️', l: 'fața: desenul', x: 200, y: 150, m: 120 }, { k: 'cp2', e: '✉️', l: 'spatele: textul', x: 430, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Pe spate, scrie trei lucruri care fac locul acela deosebit: ceva din natură, o clădire și o poveste. Poți să-i întrebi pe bunici sau pe părinți ce își amintesc despre el.', s: { obiecte: [{ k: 'cp2', e: '✉️', x: 312, y: 60, m: 70 }], creta: ['1. ceva din natură', '2. o clădire', '3. o poveste'], cretaY: 120 } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez podul vechi de peste râu și scriu povestea fântânii de care mi-a spus bunica!' },
  { c: 'B', q: { text: 'Ce scrii pe cartea poștală despre locul tău?', var: ['ce face locul deosebit', 'lista de cumpărături', 'tabla înmulțirii'], corect: 'ce face locul deosebit', bine: 'Bravo! Așa le arăți și altora specificul locului tău.', rau: 'Cartea poștală vorbește despre loc: scrie ce îl face deosebit.' }, s: { creta: [] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare loc e altfel!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Fiecare loc e altfel', randuri: ['Relieful și clima spun cum trebuie să fie casele.', 'Specificul: ce face un loc deosebit.', 'Memoria locului: clădirile vechi și poveștile oamenilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Casele se potrivesc cu relieful și cu clima. Fiecare loc are specificul și memoria lui.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Muntele, dealul și câmpia sunt forme de...', 'relief', ['climă', 'clădiri']),
    e('Ploaia, zăpada și vântul țin de...', 'climă', ['relief', 'acoperiș'], 'Clima: cât plouă, cât ninge, cât e de cald.'),
    e('Casele de la munte au acoperișuri...', 'foarte înclinate', ['plate', 'de sticlă'], 'Acoperișul înclinat lasă zăpada să alunece.'),
    e('În țările foarte calde, casele au...', 'ziduri groase și ferestre mici', ['pereți de sticlă', 'acoperișuri negre'], 'Zidurile groase țin răcoarea înăuntru.'),
    e('Casele vechi din Delta Dunării au acoperișuri de...', 'stuf', ['tablă', 'piatră']),
    e('Specificul unui loc înseamnă...', 'ce îl face deosebit', ['cât de mare e', 'câte mașini are']),
    e('Cine ne poate spune povești despre locul nostru?', 'bunicii', ['semaforul', 'calculatorul'], 'Amintirile bunicilor țin vie memoria locului.'),
    e('Pe fața cărții poștale despre locul tău...', 'desenezi locul', ['scrii o rețetă', 'faci o socoteală'], 'Pe față: desenul. Pe spate: ce face locul deosebit.'),
    e('De ce construiau oamenii la munte cu lemn?', 'era mult lemn în păduri', ['lemnul era adus de la mare', 'nu exista piatră nicăieri'], 'Oamenii construiau cu materialele de aproape.'),
  ];
}
