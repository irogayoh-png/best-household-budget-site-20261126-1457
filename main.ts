// main.ts — penyerahan entri RumahAnggaran (Node 22, standard library saja).
//
// Situsnya adalah file statis di app/ (HTML + CSS + modul ES, tanpa build
// step, tanpa request jaringan). Tugas program ini hanya tiga langkah:
// salin app/ ke direktori keluaran, salin screenshots/ bila ada, lalu tulis
// dossier.json yang dibuat buildDossier dari vendor/makefun-frontend.ts.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output.
//
// Deterministik: dua kali jalan menulis byte yang sama, karena salinan file
// dan dossier dihitung dari isi repo yang sama.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');

function emptyDir(dir: string): void {
  // Hapus ISI direktori saja, bukan direktorinya sendiri: di grader,
  // /output adalah mountpoint volume tulis — rm -rf terhadap mountpoint
  // itu sendiri gagal (EROFS) dan membuat program exit 1. Di lokal,
  // rmSync pada direktori biasa berhasil, jadi bug ini hanya muncul
  // di kondisi grader.
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function handIn(): void {
  emptyDir(outputDir);
  cpSync(appDir, join(outputDir, 'app'), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
  }
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  const dossierBytes = Buffer.byteLength(dossier);
  console.log(
    'RumahAnggaran handed in to ' + outputDir +
    ' (dossier.json ' + dossierBytes + ' bytes)',
  );
}

handIn();
