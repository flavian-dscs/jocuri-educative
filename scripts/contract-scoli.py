#!/usr/bin/env python3
"""
Contractul sKOOLplay cu școala: face fișierele Word și arhiva ZIP din docs/contract-scoli/.

  python3 scripts/contract-scoli.py [dosar-de-ieșire]

- Sursele sunt fișierele .md din docs/contract-scoli/ (contractul, anexele, ghidul, formularul, notele interne).
- Datele firmei vin din docs/contract-scoli/date-furnizor.json: fiecare {{camp}} din surse se înlocuiește cu valoarea lui;
  un câmp gol apare ca „[de completat: ...]”.
- Anexele primesc sub titlu „la Contractul ... nr. [___] din [data]” și, la final, rândul de semnături.
- Are nevoie de pandoc și python-docx. Scrie <dosar>/contract-sKOOLplay-scoala.zip (implicit: dosarul curent).
"""
import json
import pathlib
import re
import subprocess
import sys
import tempfile
import zipfile

import docx
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

RAD = pathlib.Path(__file__).resolve().parent.parent
SURSE = RAD / 'docs' / 'contract-scoli'
IESIRE = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.').resolve()

ETICHETE = {
    'iban': 'IBAN', 'banca': 'banca', 'reprezentant_nume': 'numele reprezentantului', 'reprezentant_functie': 'funcția',
    'email_contracte': 'emailul pentru contracte', 'email_asistenta': 'emailul de asistență', 'telefon_asistenta': 'telefonul',
    'program_asistenta': 'programul de asistență', 'incidente_nume': 'responsabilul de incidente',
    'incidente_email': 'emailul pentru incidente', 'incidente_telefon': 'telefonul pentru incidente',
    'date_personale_contact_nume': 'persoana pentru protecția datelor', 'date_personale_contact_email': 'emailul pentru protecția datelor',
    'pret_o_clasa': 'preț', 'pret_scoala_mica': 'preț', 'pret_scoala': 'preț', 'pret_scoala_mare': 'preț', 'pret_primii': 'preț',
    'facturare': 'cum se facturează', 'termen_primii_zile_cu_ai': 'zile', 'termen_primii_zile_fara_ai': 'zile', 'instanta': 'instanța',
}
NUME_ZIP = 'contract-sKOOLplay-scoala.zip'
SEMNATURI = ('\n\n| Furnizor | Școală |\n| --- | --- |\n| {{denumire}} | [Denumirea școlii] |\n'
             '| {{reprezentant_nume}}, {{reprezentant_functie}} | [nume], director |\n| Semnătura: | Semnătura: |\n')


def completeaza(text, date):
    def inloc(m):
        v = str(date.get(m[1], '')).strip()
        return v if v else f'[de completat: {ETICHETE.get(m[1], m[1])}]'
    rez = re.sub(r'\{\{(\w+)\}\}', inloc, text)
    rest = re.findall(r'\{\{[^}]*\}\}', rez)
    if rest:
        raise SystemExit(f'Câmpuri necunoscute: {rest}')
    return rez


def chenare(cale):
    """Tabelele cu chenar subțire și primul rând îngroșat, ca într-un contract."""
    d = docx.Document(cale)
    for t in d.tables:
        tblPr = t._tbl.tblPr
        b = OxmlElement('w:tblBorders')
        for latura in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
            e = OxmlElement(f'w:{latura}')
            e.set(qn('w:val'), 'single')
            e.set(qn('w:sz'), '4')
            e.set(qn('w:color'), '808080')
            b.append(e)
        tblPr.append(b)
        for c in t.rows[0].cells:
            for p in c.paragraphs:
                for r in p.runs:
                    r.bold = True
    d.save(cale)


def main():
    date = json.loads((SURSE / 'date-furnizor.json').read_text(encoding='utf-8'))
    fisiere = sorted(SURSE.glob('[0-9][0-9]-*.md'))
    IESIRE.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp, zipfile.ZipFile(IESIRE / NUME_ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
        for f in fisiere:
            text = f.read_text(encoding='utf-8')
            if re.match(r'0[2-8]-anexa', f.name):  # anexele: legătura cu contractul și semnăturile
                titlu, _, corp = text.partition('\n')
                text = f'{titlu}\n\n*la Contractul de licență și servicii nr. \\[\\_\\_\\_\\] din \\[data\\]*\n{corp}{SEMNATURI}'
            text = completeaza(text, date)
            docx_cale = pathlib.Path(tmp) / (f.stem + '.docx')
            subprocess.run(['pandoc', '-f', 'markdown', '-t', 'docx', '--reference-doc', str(SURSE / 'stil.docx'),
                            '-o', str(docx_cale)], input=text.encode('utf-8'), check=True)
            chenare(docx_cale)
            z.write(docx_cale, f'contract-sKOOLplay-scoala/{f.stem}.docx')
    print(f'{len(fisiere)} documente în {IESIRE / NUME_ZIP}')


if __name__ == '__main__':
    main()
