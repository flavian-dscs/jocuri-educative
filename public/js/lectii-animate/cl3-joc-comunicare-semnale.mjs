// Joc și mișcare, clasa a III-a: comunicăm în joc prin semnale (fluier, palme, steguleț, semnalul de oprire),
// semne de echipă și privire; ne sprijinim colegii (colegul căzut, colegul nou, jocul Ghidul și călătorul). Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-comunicare-semnale', titlu: 'Semnale, semne și sprijin în joc', icon: '🙌', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-comunicare-semnale-sprijin'] };
export const CAPITOLE = ['Pornim', 'Semnale', 'Semne de echipă', 'Ne sprijinim', 'Regula'];

const SEMNALE = rand([['palme', '👏', 'bătaie din palme'], ['steag', '🚩', 'steguleț'], ['mana', '✋', 'mână ridicată']], 150, { m: 90 });
const FLUIER = coloanaCuv([['f1', 'Fluier scurt: START'], ['f2', 'Fluier lung: STOP']], 130, { m: 28 }, 90);
const SEMNE = rand([['deget', '👍', 'bravo'], ['palma', '🙌', 'suntem împreună'], ['pumn', '✊', 'apărăm']], 150, { m: 90 });
const AJUTOR = coloanaCuv([['a1', 'Oprim jocul'], ['a2', 'Întrebăm: Ești bine?'], ['a3', 'Chemăm profesorul']], 110, { m: 26 }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja să strigi Aici! și să-ți încurajezi colegii. Azi învățăm să vorbim fără cuvinte, prin semnale și semne, și să avem grijă unii de alții.', s: { obiecte: [{ k: 'm', e: '🙌', m: 120, x: 312, y: 170 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Într-o sală plină de zgomot, vocea nu se aude mereu. De aceea folosim semnale: fluierul, bătaia din palme, un steguleț ridicat.', s: { obiecte: SEMNALE } },
  { c: 'B', poza: 'arata', t: 'La noi, un fluier scurt înseamnă start, iar un fluier lung înseamnă stop. Înainte de joc, profesorul spune ce înseamnă fiecare semnal, iar noi le repetăm.', s: { obiecte: FLUIER } },
  { c: 'B', poza: 'arata', t: 'Cel mai important semnal: brațele încrucișate deasupra capului. Oricine îl face, jocul se oprește pe loc. Îl folosim doar când cineva s-a lovit sau e în pericol.', s: { obiecte: [{ k: 'x', e: '🙅', m: 130, x: 312, y: 170, lumina: true }], creta: ['Brațe încrucișate sus: STOP JOC'], cretaY: 300 } },
  { c: 'B', q: { text: 'Un coleg face semn cu brațele încrucișate deasupra capului. Ce facem?', var: ['ne oprim pe loc', 'jucăm mai departe', 'râdem'], corect: 'ne oprim pe loc', bine: 'Corect! Poate cineva s-a lovit și are nevoie de ajutor.', rau: 'Brațele încrucișate sus înseamnă: oprim jocul imediat.' } },
  { c: 'B', q: { text: 'Ce înseamnă la noi un fluier lung?', var: ['stop', 'start', 'gol'], corect: 'stop', bine: 'Bravo! Fluierul scurt pornește jocul, cel lung îl oprește.', rau: 'Fluierul lung înseamnă stop, iar cel scurt înseamnă start.' }, s: { creta: [], obiecte: FLUIER } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și echipa își poate stabili semnele ei. De exemplu, pumnul strâns înseamnă: ne întoarcem toți în apărare. Le stabilim înainte de joc, împreună, și le folosim doar pe cele hotărâte.', s: { obiecte: cu(SEMNE, 'pumn', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un semn funcționează doar dacă ne privim. Înainte de pasă căutăm privirea colegului: o privire scurtă îi spune că mingea vine spre el.' },
  { c: 'C', poza: 'gandeste', t: 'Deci și cu ochii putem vorbi în joc?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Privirea, un gest, un deget mare ridicat, toate spun ceva. Degetul mare ridicat înseamnă bravo, iar palma bătută cu un coleg înseamnă suntem împreună.', s: { obiecte: cu(SEMNE, ['deget', 'palma'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum îi spui unui coleg bravo, fără cuvinte?', var: ['deget mare ridicat', 'pumnul strâns', 'întorc spatele'], corect: 'deget mare ridicat', bine: 'Corect! Un gest mic care dă curaj.', rau: 'Degetul mare ridicat înseamnă bravo.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Să ne sprijinim colegii înseamnă să ne ajutăm când e greu. Dacă un coleg cade, oprim jocul, îl întrebăm dacă e bine și chemăm profesorul. Nu îl ridicăm brusc și nu îl tragem de mână.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Un coleg a căzut în timpul jocului. Ce facem mai întâi?', var: ['oprim jocul', 'îl tragem de mână', 'jucăm mai departe'], corect: 'oprim jocul', bine: 'Bravo! Apoi îl întrebăm cum se simte și chemăm profesorul.', rau: 'Întâi oprim jocul, apoi îl întrebăm dacă e bine și chemăm profesorul.' }, s: { obiecte: cu(AJUTOR, 'a1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg nou nu știe regulile jocului?' },
  { c: 'B', poza: 'bucuros', t: 'Îi explicăm pe scurt și îl primim în echipă. Îi pasăm și lui mingea. Fiecare copil vrea să se simtă parte din joc.' },
  { c: 'B', poza: 'arata', t: 'Jocul Ghidul și călătorul ne învață încrederea. Călătorul are ochii acoperiți cu o eșarfă, iar ghidul îl conduce printr-un spațiu liber, cu mâna pe umărul lui și cu vorbe clare: încet, la stânga, oprește-te. Apoi cei doi schimbă rolurile.', s: { obiecte: [{ k: 'g', e: '🧒', m: 90, x: 230, y: 180, l: 'ghidul' }, { k: 'cal', e: '🙈', m: 90, x: 390, y: 180, l: 'călătorul' }] } },
  { c: 'B', poza: 'arata', t: 'Ghidul are o mare răspundere: merge încet, anunță orice obstacol și nu glumește pe seama colegului. Așa se câștigă încrederea.' },
  { c: 'B', q: { text: 'La Ghidul și călătorul, cum merge ghidul?', var: ['încet, anunțând obstacolele', 'în fugă', 'în tăcere'], corect: 'încet, anunțând obstacolele', bine: 'Corect! Călătorul se bizuie pe el.', rau: 'Ghidul merge încet și anunță cu voce clară orice obstacol.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cunoaștem semnalele înainte de joc, ne privim când pasăm și avem grijă de colegi, mai ales de cel căzut și de cel nou.', s: { obiecte: [], card: { titlu: '⭐ Semnale și sprijin', randuri: ['Fluier scurt: start. Fluier lung: stop', 'Brațe încrucișate sus: oprim tot', 'Ne privim înainte de pasă', 'Ajutăm colegul căzut și îl primim pe cel nou'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Fluierul scurt pornește jocul, cel lung îl oprește, iar brațele încrucișate deasupra capului opresc totul. Semnele echipei le stabilim înainte de joc. Când un coleg cade, oprim jocul și chemăm profesorul, iar colegului nou îi explicăm regulile.' });
  return [
    e('Într-o sală gălăgioasă, profesorul folosește...', null, 'fluierul', ['șoapta', 'tabla']),
    e('🙅 Brațele încrucișate deasupra capului înseamnă...', 'Ce înseamnă brațele încrucișate deasupra capului?', 'stop joc', ['gol', 'am câștigat']),
    e('Semnele echipei le stabilim...', null, 'înainte de joc', ['după joc', 'niciodată']),
    e('👍 Degetul mare ridicat înseamnă...', 'Ce înseamnă degetul mare ridicat?', 'bravo', ['stop', 'pleacă']),
    e('La Ghidul și călătorul, ghidul merge...', null, 'încet', ['în fugă', 'cu spatele']),
    e('Un coleg nou nu știe regulile. Noi...', null, 'i le explicăm', ['râdem de el', 'îl lăsăm deoparte']),
  ];
}
