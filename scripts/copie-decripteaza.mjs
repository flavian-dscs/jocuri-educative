#!/usr/bin/env node
/*
 * Desface o copie de siguranță criptată (cea din stocarea externă, server/copie-externa.js) înapoi în baza de date.
 *   BACKUP_CHEIE=<cheia, base64> node scripts/copie-decripteaza.mjs platforma-2026-12-24.db.enc platforma.db
 * Cheia e aceeași cu cea din Render (BACKUP_CHEIE); fără ea, copia nu se poate citi.
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { decripteaza } = require('../server/copie-externa.js');
const [intrare, iesire] = process.argv.slice(2);
if (!intrare || !iesire || !process.env.BACKUP_CHEIE) {
  console.error('Folosire: BACKUP_CHEIE=<cheia> node scripts/copie-decripteaza.mjs <copie.db.enc> <iesire.db>');
  process.exit(1);
}
if (fs.existsSync(iesire)) {
  console.error(`${iesire} există deja: alegeți alt nume, ca să nu se suprascrie nimic.`);
  process.exit(1);
}
const cheie = Buffer.from(process.env.BACKUP_CHEIE, 'base64');
fs.writeFileSync(iesire, decripteaza(fs.readFileSync(intrare), cheie));
console.log(`Gata: ${iesire}`);
