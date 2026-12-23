'use strict';
// Fișierele Office fără biblioteci grele: .docx, .xlsx, .odt și .ods sunt arhive zip cu XML înăuntru.
//  - citesteZip(buf): cuprinsul arhivei (directorul central) și, la cerere, conținutul unui fișier (node:zlib, inflateRaw)
//  - textDocx / textXlsx / textOdf: textul documentului (paragrafe și tabele; foile de calcul pe rânduri, cu Tab)
//  - scrieZip / construiesteDocx: un document Word adevărat (titluri, paragrafe, liste, tabele), din blocuri
// Folosit la PRIMII, „Documente generate” (server/primii-generare.js).
const zlib = require('node:zlib');
const { promisify } = require('node:util');

const inflateRaw = promisify(zlib.inflateRaw);
const MAX_INTRARE = 60 * 1024 * 1024; // cel mult atât, despachetat, dintr-un singur fișier al arhivei (arhive „bombă”)

// ---------- CRC-32 (pentru arhiva scrisă) ----------
const TABEL_CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = TABEL_CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

class ZipEroare extends Error {}

// ---------- citirea unei arhive zip ----------
/** Cuprinsul arhivei: Map nume → { metoda, comprimat, marime, offset }; `date(nume)` dă conținutul (Buffer) sau null. */
function citesteZip(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 22) throw new ZipEroare('Fișierul nu este o arhivă validă.');
  // sfârșitul directorului central: semnătura 0x06054b50, căutată de la coadă (după ea poate fi un comentariu)
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new ZipEroare('Fișierul nu este o arhivă validă (lipsește cuprinsul).');
  const numar = buf.readUInt16LE(eocd + 10);
  const start = buf.readUInt32LE(eocd + 16);
  if (start === 0xffffffff || numar === 0xffff) throw new ZipEroare('Arhiva este prea mare (ZIP64) pentru a fi citită aici.');
  const intrari = new Map();
  let p = start;
  for (let n = 0; n < numar; n++) {
    if (p + 46 > buf.length || buf.readUInt32LE(p) !== 0x02014b50) throw new ZipEroare('Cuprinsul arhivei este deteriorat.');
    const metoda = buf.readUInt16LE(p + 10);
    const comprimat = buf.readUInt32LE(p + 20);
    const marime = buf.readUInt32LE(p + 24);
    const lNume = buf.readUInt16LE(p + 28);
    const lExtra = buf.readUInt16LE(p + 30);
    const lComent = buf.readUInt16LE(p + 32);
    const offset = buf.readUInt32LE(p + 42);
    const nume = buf.toString('utf8', p + 46, p + 46 + lNume);
    intrari.set(nume, { metoda, comprimat, marime, offset });
    p += 46 + lNume + lExtra + lComent;
  }
  async function date(nume) {
    const e = intrari.get(nume);
    if (!e) return null;
    if (e.offset + 30 > buf.length || buf.readUInt32LE(e.offset) !== 0x04034b50) throw new ZipEroare('Arhiva este deteriorată.');
    const inceput = e.offset + 30 + buf.readUInt16LE(e.offset + 26) + buf.readUInt16LE(e.offset + 28);
    const brut = buf.subarray(inceput, inceput + e.comprimat);
    if (e.metoda === 0) return Buffer.from(brut);
    if (e.metoda !== 8) throw new ZipEroare('Arhiva folosește o comprimare necunoscută.');
    if (e.marime > MAX_INTRARE) throw new ZipEroare('Documentul este prea mare pentru a fi citit.');
    try {
      return await inflateRaw(brut, { maxOutputLength: MAX_INTRARE });
    } catch {
      throw new ZipEroare('Arhiva este deteriorată sau prea mare.');
    }
  }
  return { intrari, date };
}

// ---------- XML: entitățile și caracterele permise ----------
const ENT = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
const decodeaza = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') {
      const cod = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try {
        return String.fromCodePoint(cod);
      } catch {
        return m;
      }
    }
    return ENT[e] ?? m;
  });
// în XML 1.0 nu au voie caracterele de control (în afară de Tab, rând nou)
const curataXml = (s) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '');
const esc = (s) => curataXml(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const curataLinii = (t) => t.replace(/[ \u00a0]+\n/g, '\n').replace(/\t+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

// ---------- textul unui document Word (.docx) ----------
/** Paragrafele (titlurile cu „#”) și tabelele (celulele despărțite cu „ | ”), în ordinea din document. */
async function textDocx(buf) {
  const z = citesteZip(buf);
  const xml = await z.date('word/document.xml');
  if (!xml) throw new ZipEroare('Documentul Word nu are conținut (word/document.xml).');
  const s = xml.toString('utf8');
  const tag = /<(\/?)w:(p|tbl|tr|tc|t|tab|br|cr|pStyle)\b([^>]*?)(\/?)>/g;
  let out = '';
  let par = '';
  let titlu = 0;
  let inText = false;
  let ultim = 0;
  const celule = []; // stiva tabelelor: [rândul curent (celule), celula curentă]
  const scrie = (t) => {
    if (celule.length) celule[celule.length - 1].celula += t;
    else par += t;
  };
  for (let m; (m = tag.exec(s)); ) {
    if (inText) scrie(decodeaza(s.slice(ultim, m.index)));
    ultim = tag.lastIndex;
    const [, inchis, nume, atr, gol] = m;
    if (nume === 't') {
      inText = !inchis && !gol;
      continue;
    }
    if (inchis) {
      if (nume === 'p') {
        if (celule.length) celule[celule.length - 1].celula += ' ';
        else {
          const t = par.trim();
          if (t) out += `${titlu ? `${'#'.repeat(titlu)} ` : ''}${t}\n`;
          par = '';
          titlu = 0;
        }
      } else if (nume === 'tc' && celule.length) {
        const c = celule[celule.length - 1];
        c.rand.push(c.celula.replace(/\s+/g, ' ').trim());
        c.celula = '';
      } else if (nume === 'tr' && celule.length) {
        const c = celule[celule.length - 1];
        if (c.rand.some(Boolean)) c.linii.push(`| ${c.rand.join(' | ')} |`);
        c.rand = [];
      } else if (nume === 'tbl' && celule.length) {
        const c = celule.pop();
        const text = c.linii.join('\n');
        if (celule.length) celule[celule.length - 1].celula += ` ${text.replace(/\n/g, ' ')} `;
        else if (text) out += `\n${text}\n\n`;
      }
      continue;
    }
    if (nume === 'tbl' && !gol) celule.push({ linii: [], rand: [], celula: '' });
    else if (nume === 'tab') scrie('\t');
    else if (nume === 'br' || nume === 'cr') scrie(celule.length ? ' ' : '\n');
    else if (nume === 'pStyle' && !celule.length) {
      // „Heading1” în engleză, „Titlu1” în Wordul românesc; „Title” e titlul documentului
      const v = /w:val="([^"]*)"/.exec(atr)?.[1] || '';
      const n = /^(?:heading|titlu|berschrift|titre)\s*(\d)$/i.exec(v)?.[1];
      if (n) titlu = Math.min(Number(n), 4);
      else if (/^title$/i.test(v)) titlu = 1;
    }
  }
  return curataLinii(out);
}

// ---------- textul unei foi de calcul (.xlsx) ----------
const coloana = (ref) => {
  const l = /^[A-Z]+/.exec(ref || '')?.[0];
  if (!l) return -1;
  let n = 0;
  for (const ch of l) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
};
const textElemente = (xml) => [...xml.matchAll(/<(?:\w+:)?t\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?t>)/g)].map((m) => decodeaza(m[1] || '')).join('');

/** Fiecare foaie cu numele ei, apoi rândurile (celulele despărțite cu Tab). maxRanduri: pe foaie. */
async function textXlsx(buf, { maxRanduri = 5000 } = {}) {
  const z = citesteZip(buf);
  const ss = await z.date('xl/sharedStrings.xml');
  const comune = ss ? [...ss.toString('utf8').matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g)].map((m) => textElemente(m[1])) : [];
  const wb = (await z.date('xl/workbook.xml'))?.toString('utf8') || '';
  const rels = (await z.date('xl/_rels/workbook.xml.rels'))?.toString('utf8') || '';
  const tinta = {};
  for (const m of rels.matchAll(/<Relationship\b([^>]*)\/?>/g)) {
    const id = /\bId="([^"]+)"/.exec(m[1])?.[1];
    const t = /\bTarget="([^"]+)"/.exec(m[1])?.[1];
    if (id && t) tinta[id] = t.startsWith('/') ? t.slice(1) : `xl/${t.replace(/^\.\//, '')}`;
  }
  let foi = [...wb.matchAll(/<sheet\b([^>]*)\/?>/g)].map((m) => ({
    nume: decodeaza(/\bname="([^"]*)"/.exec(m[1])?.[1] || 'Foaie'),
    cale: tinta[/\br:id="([^"]+)"/.exec(m[1])?.[1]],
  }));
  if (!foi.length) foi = [...z.intrari.keys()].filter((k) => /^xl\/worksheets\/[^/]+\.xml$/.test(k)).sort().map((k, i) => ({ nume: `Foaia ${i + 1}`, cale: k }));
  let out = '';
  for (const f of foi) {
    const xml = f.cale ? (await z.date(f.cale))?.toString('utf8') : null;
    if (!xml) continue;
    const randuri = [];
    let lasate = 0;
    for (const r of xml.matchAll(/<row\b[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)) {
      if (!r[1]) continue;
      const cel = [];
      let urm = 0;
      for (const c of r[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const atr = c[1];
        const interior = c[2] || '';
        const tip = /\bt="([^"]+)"/.exec(atr)?.[1] || 'n';
        const col = coloana(/\br="([A-Z]+)\d*"/.exec(atr)?.[1]);
        const v = /<v>([\s\S]*?)<\/v>/.exec(interior)?.[1];
        let val = '';
        if (tip === 's') val = comune[Number(v)] ?? '';
        else if (tip === 'inlineStr') val = textElemente(interior);
        else if (tip === 'b') val = v === '1' ? 'DA' : v === '0' ? 'NU' : '';
        else val = v == null ? '' : decodeaza(v);
        const idx = col >= 0 ? col : urm;
        if (idx > 1000) continue; // coloane absurde
        cel[idx] = val.replace(/[\t\r\n]+/g, ' ').trim();
        urm = idx + 1;
      }
      const linie = Array.from(cel, (x) => x ?? '').join('\t').replace(/\t+$/, '');
      if (!linie.trim()) continue;
      if (randuri.length >= maxRanduri) {
        lasate++;
        continue;
      }
      randuri.push(linie);
    }
    if (!randuri.length) continue;
    out += `### Foaia „${f.nume}”\n${randuri.join('\n')}\n${lasate ? `[… încă ${lasate} rânduri nu au fost incluse]\n` : ''}\n`;
  }
  return curataLinii(out);
}

// ---------- textul unui document OpenDocument (.odt, .ods) ----------
async function textOdf(buf) {
  const z = citesteZip(buf);
  const xml = await z.date('content.xml');
  if (!xml) throw new ZipEroare('Documentul nu are conținut (content.xml).');
  const s = xml.toString('utf8');
  const tag = /<(\/?)(text:p|text:h|text:s|text:tab|text:line-break|table:table|table:table-row|table:table-cell|table:covered-table-cell)(?=[\s>\/])([^>]*?)(\/?)>/g;
  let out = '';
  let ultim = 0;
  let inCelula = false;
  let rand = [];
  let celula = '';
  let adancime = 0; // în interiorul unui paragraf
  const foaie = s.includes('<office:spreadsheet'); // .ods: foile cu numele lor
  for (let m; (m = tag.exec(s)); ) {
    const text = decodeaza(s.slice(ultim, m.index).replace(/<[^>]+>/g, ''));
    if (adancime > 0) {
      if (inCelula) celula += text;
      else out += text;
    }
    ultim = tag.lastIndex;
    const [, inchis, nume, atr, gol] = m;
    // celulele goale la rând sunt scrise o singură dată, cu numărul lor (până la marginea foii: le tăiem)
    const repetate = Math.min(50, Number(/table:number-columns-repeated="(\d+)"/.exec(atr)?.[1] || 1));
    if (nume === 'table:table') {
      const n = /table:name="([^"]*)"/.exec(atr)?.[1];
      if (!inchis && n && foaie) out += `\n### Foaia „${decodeaza(n)}”\n`;
      if (inchis) out += '\n';
    } else if (nume === 'text:p' || nume === 'text:h') {
      if (gol) continue;
      if (!inchis) adancime++;
      else {
        adancime = Math.max(0, adancime - 1);
        if (inCelula) celula += ' ';
        else out += '\n';
      }
    } else if (nume === 'text:s') (inCelula ? (celula += ' ') : (out += ' '));
    else if (nume === 'text:tab') (inCelula ? (celula += ' ') : (out += '\t'));
    else if (nume === 'text:line-break') (inCelula ? (celula += ' ') : (out += '\n'));
    else if (nume === 'table:table-cell' || nume === 'table:covered-table-cell') {
      if (gol) for (let i = 0; i < repetate; i++) rand.push('');
      else if (!inchis) {
        inCelula = true;
        celula = '';
      } else {
        const t = celula.replace(/\s+/g, ' ').trim();
        for (let i = 0; i < (t ? 1 : repetate); i++) rand.push(t);
        inCelula = false;
      }
    } else if (nume === 'table:table-row' && inchis) {
      while (rand.length && !rand[rand.length - 1]) rand.pop();
      if (rand.length) out += `${rand.join('\t')}\n`;
      rand = [];
    }
  }
  return curataLinii(out);
}

// ---------- scrierea unei arhive zip ----------
/** fisiere: [{ nume, date: Buffer|string }] → Buffer (comprimate cu deflate). */
function scrieZip(fisiere) {
  const locale = [];
  const centrale = [];
  let offset = 0;
  // data fixă (1 ian. 2025, 00:00), în formatul MS-DOS
  const ora = 0;
  const zi = ((2025 - 1980) << 9) | (1 << 5) | 1;
  for (const f of fisiere) {
    const nume = Buffer.from(f.nume, 'utf8');
    const date = Buffer.isBuffer(f.date) ? f.date : Buffer.from(String(f.date), 'utf8');
    const comp = zlib.deflateRawSync(date, { level: 9 });
    const crc = crc32(date);
    const loc = Buffer.alloc(30);
    loc.writeUInt32LE(0x04034b50, 0);
    loc.writeUInt16LE(20, 4); // versiunea necesară
    loc.writeUInt16LE(0x0800, 6); // numele în UTF-8
    loc.writeUInt16LE(8, 8); // deflate
    loc.writeUInt16LE(ora, 10);
    loc.writeUInt16LE(zi, 12);
    loc.writeUInt32LE(crc, 14);
    loc.writeUInt32LE(comp.length, 18);
    loc.writeUInt32LE(date.length, 22);
    loc.writeUInt16LE(nume.length, 26);
    loc.writeUInt16LE(0, 28);
    locale.push(loc, nume, comp);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(8, 10);
    cen.writeUInt16LE(ora, 12);
    cen.writeUInt16LE(zi, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(comp.length, 20);
    cen.writeUInt32LE(date.length, 24);
    cen.writeUInt16LE(nume.length, 28);
    cen.writeUInt32LE(offset, 42);
    centrale.push(cen, nume);
    offset += 30 + nume.length + comp.length;
  }
  const dir = Buffer.concat(centrale);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(fisiere.length, 8);
  eocd.writeUInt16LE(fisiere.length, 10);
  eocd.writeUInt32LE(dir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...locale, dir, eocd]);
}

// ---------- un document Word din blocuri ----------
// doc: { titlu, blocuri: [{ tip: 'titlu'|'paragraf'|'lista'|'lista_numerotata'|'tabel', nivel, text, elemente, antet, randuri }] }
// „[de completat]” iese evidențiat cu galben, ca să se vadă ce mai e de completat.
const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';

function rulaje(text, { bold = false } = {}) {
  const parti = String(text ?? '').split(/(\[de completat[^\]]*\])/i);
  return parti.filter((p) => p !== '').map((p) => {
    const marcat = /^\[de completat/i.test(p);
    const rpr = bold || marcat ? `<w:rPr>${bold ? '<w:b/>' : ''}${marcat ? '<w:highlight w:val="yellow"/>' : ''}</w:rPr>` : '';
    // rândurile noi din text devin <w:br/>
    return p.split('\n').map((l, i) => `${i ? `<w:r>${rpr}<w:br/></w:r>` : ''}<w:r>${rpr}<w:t xml:space="preserve">${esc(l)}</w:t></w:r>`).join('');
  }).join('');
}
const paragraf = (text, { stil, num, bold } = {}) =>
  `<w:p>${stil || num ? `<w:pPr>${stil ? `<w:pStyle w:val="${stil}"/>` : ''}${num ? `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${num}"/></w:numPr>` : ''}</w:pPr>` : ''}${rulaje(text, { bold })}</w:p>`;

function tabel(antet, randuri) {
  const coloane = Math.max(1, antet.length, ...randuri.map((r) => r.length));
  const latime = Math.floor(9000 / coloane);
  const celula = (t, cap) => `<w:tc><w:tcPr><w:tcW w:w="${latime}" w:type="dxa"/>${cap ? '<w:shd w:val="clear" w:color="auto" w:fill="E7EEF7"/>' : ''}</w:tcPr>${paragraf(t, { bold: cap })}</w:tc>`;
  const rand = (r, cap) => `<w:tr>${cap ? '<w:trPr><w:tblHeader/></w:trPr>' : ''}${Array.from({ length: coloane }, (_, i) => celula(r[i] ?? '', cap)).join('')}</w:tr>`;
  const b = (n) => `<w:${n} w:val="single" w:sz="4" w:space="0" w:color="808080"/>`;
  return `<w:tbl><w:tblPr><w:tblStyle w:val="TabelSimplu"/><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(b).join('')}</w:tblBorders><w:tblLook w:val="04A0" w:firstRow="1" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" w:noHBand="0" w:noVBand="1"/></w:tblPr>`
    + `<w:tblGrid>${`<w:gridCol w:w="${latime}"/>`.repeat(coloane)}</w:tblGrid>${antet.length ? rand(antet, true) : ''}${randuri.map((r) => rand(r, false)).join('')}</w:tbl><w:p/>`;
}

const STILURI = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles ${W}>
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="ro-RO"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:jc w:val="center"/><w:spacing w:after="240"/></w:pPr><w:rPr><w:b/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="100"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="160" w:after="80"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:i/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="ListParagraph"><w:name w:val="List Paragraph"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="60"/><w:ind w:left="720"/></w:pPr></w:style>
<w:style w:type="table" w:styleId="TabelSimplu"><w:name w:val="Tabel simplu"/><w:tblPr><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>
</w:styles>`;

function numerotare(numerotate) {
  const nivel = (fmt, text) => `<w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="${fmt}"/><w:lvlText w:val="${text}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="720" w:hanging="360"/></w:pPr></w:lvl>`;
  // 1 = buline; 2… = câte o listă numerotată (fiecare începe de la 1)
  const nums = ['<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>'];
  for (let i = 0; i < numerotate; i++) nums.push(`<w:num w:numId="${i + 2}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`);
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering ${W}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/>${nivel('bullet', '•')}</w:abstractNum><w:abstractNum w:abstractNumId="1"><w:multiLevelType w:val="singleLevel"/>${nivel('decimal', '%1.')}</w:abstractNum>${nums.join('')}</w:numbering>`;
}

const sir = (x) => (x == null ? '' : String(x));
const lista = (x) => (Array.isArray(x) ? x.map(sir) : []);

/** Documentul Word (.docx, Buffer) din { titlu, blocuri }. */
function construiesteDocx(doc) {
  const corp = [];
  let numerotate = 0;
  if (sir(doc?.titlu).trim()) corp.push(paragraf(doc.titlu.trim(), { stil: 'Title' }));
  for (const b of Array.isArray(doc?.blocuri) ? doc.blocuri : []) {
    const tip = sir(b?.tip);
    if (tip === 'titlu') {
      const n = Math.min(3, Math.max(1, Number(b.nivel) || 1));
      if (sir(b.text).trim()) corp.push(paragraf(b.text, { stil: `Heading${n}` }));
    } else if (tip === 'lista' || tip === 'lista_numerotata') {
      const el = lista(b.elemente).filter((x) => x.trim());
      if (!el.length) continue;
      const num = tip === 'lista' ? 1 : (numerotate += 1) + 1;
      for (const x of el) corp.push(paragraf(x, { stil: 'ListParagraph', num }));
    } else if (tip === 'tabel') {
      const antet = lista(b.antet);
      const randuri = (Array.isArray(b.randuri) ? b.randuri : []).map(lista);
      if (antet.length || randuri.length) corp.push(tabel(antet, randuri));
    } else if (sir(b?.text).trim()) corp.push(paragraf(b.text));
  }
  if (!corp.length) corp.push('<w:p/>');
  const document = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document ${W}><w:body>${corp.join('')}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const acum = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const fisiere = [
    { nume: '[Content_Types].xml', date: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>` },
    { nume: '_rels/.rels', date: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>` },
    { nume: 'docProps/core.xml', date: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(sir(doc?.titlu))}</dc:title><dc:creator>sKOOLplay</dc:creator><dc:language>ro-RO</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${acum}</dcterms:created></cp:coreProperties>` },
    { nume: 'word/_rels/document.xml.rels', date: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/></Relationships>` },
    { nume: 'word/document.xml', date: document },
    { nume: 'word/styles.xml', date: STILURI },
    { nume: 'word/numbering.xml', date: numerotare(numerotate) },
  ];
  return scrieZip(fisiere);
}

module.exports = { ZipEroare, crc32, citesteZip, scrieZip, textDocx, textXlsx, textOdf, construiesteDocx, MIME_DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
