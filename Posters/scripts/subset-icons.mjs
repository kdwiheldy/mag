#!/usr/bin/env node
/**
 * Phosphor Icon Subsetter for Production Websites & Posters
 * Scans one or more HTML files for [data-ph="..."] and [data-icon="ph:..."]
 * attributes, extracts ONLY the used bold icons from phosphor-icons.js, and
 * writes a minimal standalone bundle (<10 KB for typical sites instead of 2.08 MB).
 *
 * Usage:
 *   node Posters/scripts/subset-icons.mjs Web/examples/studio-landing.html --out Web/scripts/icons-subset.js
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const phosphorPath = path.join(__dirname, 'phosphor-icons.js');

const args = process.argv.slice(2);
let outPath = null;
const htmlFiles = [];

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out' && args[i + 1]) {
    outPath = path.resolve(args[++i]);
  } else if (!args[i].startsWith('-')) {
    htmlFiles.push(path.resolve(args[i]));
  }
}

if (htmlFiles.length === 0 || !outPath) {
  console.error('Usage: node Posters/scripts/subset-icons.mjs <file1.html> [file2.html ...] --out <icons-subset.js>');
  process.exit(1);
}

const used = new Set();
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/data-ph\s*=\s*["']([^"']+)["']/g)) used.add(m[1].trim());
  for (const m of html.matchAll(/data-icon\s*=\s*["']ph:([^"']+)["']/g)) used.add(m[1].trim());
}

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(phosphorPath, 'utf8'), ctx);
const boldAll = ctx.window.PHOSPHOR_ICONS?.bold || {};

const subset = {};
const missing = [];
for (const name of [...used].sort()) {
  if (boldAll[name]) subset[name] = boldAll[name];
  else missing.push(name);
}

const outJs =
  `/* Phosphor Icons Subset (${Object.keys(subset).length} bold icons) | MIT License */\n` +
  `window.PHOSPHOR_ICONS = ${JSON.stringify({ bold: subset })};\n`;

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, outJs);

const kb = (Buffer.byteLength(outJs) / 1024).toFixed(2);
console.log(`Wrote ${Object.keys(subset).length} icon(s) (${kb} KB) -> ${outPath}`);
if (missing.length > 0) {
  console.warn(`Warning: ${missing.length} icon(s) not found in Phosphor bold: ${missing.join(', ')}`);
}
