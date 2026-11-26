// views-insight.js — halaman Laporan, Kalkulator, dan Panduan.
// Laporan: grafik batang 6 bulan + insight yang dihitung dari data.
// Kalkulator: 50/30/20 dan dana darurat, dihitung langsung saat angka diubah.
// Panduan: 6 artikel singkat dengan langkah yang bisa langsung dipraktikkan.

import { MONTH_LABEL, CATEGORIES, spentByCategory, totalIncome, totalExpense, totalSavedThisMonth } from './data.js';
import { rupiah, percent, escapeHtml } from './format.js';
import { drawBars } from './charts.js';

const GUIDES = [
  {
    step: 'Langkah 1',
    title: 'Bagi gaji dengan 50/30/20',
    body: 'Begitu gajian masuk, pisahkan: 50% untuk kebutuhan (makan, tagihan, transport, SPP), 30% untuk keinginan (jajan, hiburan, makan di luar), 20% untuk tabungan dan bayar utang. Dengan pemasukan Rp12,9 juta, itu berarti Rp6,45 juta kebutuhan, Rp3,87 juta keinginan, dan Rp2,58 juta tabungan.',
    points: ['Pisahkan di hari gajian, bukan di akhir bulan.', 'Bila kebutuhan melewati 50%, potong keinginan dulu — bukan tabungan.', 'Pakai kalkulator di halaman Kalkulator untuk menghitung gajimu.'],
  },
  {
    step: 'Langkah 2',
    title: 'Dana darurat dulu sebelum investasi',
    body: 'Keluarga dengan 2 anak sebaiknya punya dana darurat 6 kali pengeluaran bulanan. Keluarga ini mengeluarkan sekitar Rp8 juta per bulan, jadi targetnya Rp30 juta — sekarang sudah Rp18,75 juta. Dana darurat disimpan di rekening terpisah yang mudah dicairkan, bukan di saham atau kripto.',
    points: ['Mulai dari target 1 bulan pengeluaran, lalu tambah perlahan.', 'Pakai hanya untuk keadaan darurat: sakit, PHK, atau perbaikan mendesak.', 'Isi lagi sampai penuh setiap kali terpakai.'],
  },
  {
    step: 'Langkah 3',
    title: 'Belanja pasar seminggu sekali',
    body: 'Belanja harian keluarga ini Rp1,67 juta dari anggaran Rp1,8 juta. Kuncinya: buat daftar sebelum berangkat, belanja seminggu sekali, dan jangan belanja saat lapar. Sayur dan lauk dibeli segar tiap minggu, beras dan minyak dibeli bulanan saat harganya bagus.',
    points: ['Tulis menu seminggu, lalu buat daftar dari menu itu.', 'Bandingkan harga di 2–3 penjual langganan.', 'Sisa bahan minggu ini dimasak dulu sebelum belanja lagi.'],
  },
  {
    step: 'Langkah 4',
    title: 'Catat setiap pengeluaran, sekecil apa pun',
    body: 'Ojek Rp25 ribu dan kopi Rp15 ribu terasa kecil, tapi 30 kali sebulan jadi Rp600 ribu–Rp750 ribu. Keluarga ini mencatat semua transaksi di halaman Pengeluaran — dari beras Rp325 ribu sampai gas Rp54 ribu. Setelah sebulan, polanya terlihat: kategori mana yang diam-diam membengkak.',
    points: ['Catat di hari yang sama, jangan ditunda sampai akhir minggu.', 'Kelompokkan per kategori supaya mudah dievaluasi.', 'Evaluasi tiap akhir bulan: 1 kategori yang paling boros, 1 yang dihemat.'],
  },
  {
    step: 'Langkah 5',
    title: 'Pisahkan rekening tabungan',
    body: 'Uang yang tercampur dengan uang belanja hampir pasti habis. Keluarga ini memindahkan Rp3,75 juta ke rekening tabungan tanggal 2 setiap bulan — sehari setelah gajian. Rekening tabungan tanpa kartu ATM membuat godaan mengambilnya lebih kecil.',
    points: ['Gunakan auto-debit tanggal gajian.', 'Satu rekening per tujuan besar bila memungkinkan.', 'Jangan simpan dana darurat di dompet digital harian.'],
  },
  {
    step: 'Langkah 6',
    title: 'Tagihan jangan sampai telat',
    body: 'Listrik, air, internet, SPP, dan cicilan motor keluarga ini jatuh tempo di tanggal berbeda (3, 5, 10, 15, 20, 25, 28). Satu keterlambatan bisa kena denda dan memutus layanan. Semua tanggalnya ada di halaman Tagihan — tandai lunas begitu dibayar.',
    points: ['Catat semua tanggal jatuh tempo di satu tempat.', 'Bayar tagihan besar di minggu pertama setelah gajian.', 'Bila tanggalnya berdekatan dengan gajian, minta ubah tanggal ke bank/penyedia.'],
  },
];

export function renderReport(app, data) {
  const history = data.history;
  const avgIncome = Math.round(history.reduce((s, r) => s + r.income, 0) / history.length);
  const avgExpense = Math.round(history.reduce((s, r) => s + r.expense, 0) / history.length);
  const avgSaved = avgIncome - avgExpense;
  const bestMonth = history.slice().sort((a, b) => (b.income - b.expense) - (a.income - a.expense))[0];
  const spent = spentByCategory(data);
  const topCat = CATEGORIES.map((c) => ({ ...c, spent: spent[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent)[0];

  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Juni – ${MONTH_LABEL}</div>
      <h1>Laporan 6 Bulan</h1>
      <p>Enam bulan terakhir, pemasukan keluarga stabil di Rp12,4–13,1 juta,
      sementara pengeluaran bergerak Rp6,8–9,6 juta. Selisihnya masuk tabungan.
      Bulan paling hemat: <strong>${bestMonth.month}</strong>
      (sisa ${rupiah(bestMonth.income - bestMonth.expense)}).</p>
    </div>
    <div class="summary-grid">
      <div class="summary-card">
        <div class="label">Rata-rata pemasukan / bulan</div>
        <div class="value">${rupiah(avgIncome)}</div>
        <div class="sub">6 bulan terakhir</div>
      </div>
      <div class="summary-card">
        <div class="label">Rata-rata pengeluaran / bulan</div>
        <div class="value">${rupiah(avgExpense)}</div>
        <div class="sub">6 bulan terakhir</div>
      </div>
      <div class="summary-card good">
        <div class="label">Rata-rata sisa / bulan</div>
        <div class="value">${rupiah(avgSaved)}</div>
        <div class="sub">${percent(avgSaved, avgIncome)}% dari pemasukan</div>
      </div>
      <div class="summary-card accent">
        <div class="label">Kategori terbesar bulan ini</div>
        <div class="value">${topCat.name}</div>
        <div class="sub">${rupiah(topCat.spent)} · ${percent(topCat.spent, totalExpense(data))}% pengeluaran</div>
      </div>
    </div>
    <section class="panel">
      <h2>Pemasukan vs pengeluaran per bulan</h2>
      <canvas id="bars" width="640" height="280" role="img"
        aria-label="Grafik batang pemasukan dan pengeluaran 6 bulan"></canvas>
      <table>
        <thead><tr><th>Bulan</th><th class="amount">Pemasukan</th><th class="amount">Pengeluaran</th><th class="amount">Sisa</th></tr></thead>
        <tbody>
          ${history.map((row) => `
            <tr>
              <td>${row.month}</td>
              <td class="amount">${rupiah(row.income)}</td>
              <td class="amount">${rupiah(row.expense)}</td>
              <td class="amount">${rupiah(row.income - row.expense)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </section>
    <section class="panel">
      <h2>Apa yang bisa diperbaiki bulan depan?</h2>
      <p><strong>Pengeluaran November baru Rp6,8 juta</strong> — lebih rendah dari
      rata-rata Rp9,1 juta karena cicilan motor Rp1,25 juta belum dibayar dan
      belanja minggu keempat belum dicatat. Setelah cicilan dibayar, total bulan
      ini menjadi sekitar Rp8,05 juta, tetap di bawah rata-rata.</p>
      <p><strong>Pendidikan adalah kategori terbesar</strong> (${rupiah(topCat.spent)}):
      dua SPP sekaligus Rp1,4 juta. Ini biaya tetap — jangan coba menghemat dari
      sini; hematlah dari Makan &amp; Jajan yang masih punya sisa
      ${rupiah(600000 - (spent.makan || 0))}.</p>
      <p><strong>Tabungan berjalan ${percent(totalSavedThisMonth(data), totalIncome(data))}% dari pemasukan.</strong>
      Target keluarga ini 20% (Rp2,58 juta); setoran rutin sekarang
      ${rupiah(totalSavedThisMonth(data))} — sudah di atas target. Pertahankan.</p>
    </section>`;

  const canvas = app.querySelector('#bars');
  drawBars(canvas, history, 15000000);
}

export function renderCalculator(app, data) {
  const income = totalIncome(data);
  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Alat bantu</div>
      <h1>Kalkulator Anggaran</h1>
      <p>Dua alat dalam satu halaman. Yang pertama membagi gajimu dengan aturan
      50/30/20. Yang kedua menghitung dana darurat yang ideal untuk keluargamu.
      Semua hasil dihitung langsung saat angkanya diubah.</p>
    </div>
    <div class="grid-2-equal">
      <section class="panel">
        <h2>Kalkulator 50/30/20</h2>
        <label for="calc-income">Pemasukan bulanan keluarga (Rp)</label>
        <input id="calc-income" inputmode="numeric" value="${income}">
        <p class="form-note">Contoh terisi pemasukan keluarga ini: ${rupiah(income)}.</p>
        <label for="calc-need">Kebutuhan: <span class="slider-value" id="need-val">50%</span></label>
        <input id="calc-need" type="range" min="30" max="70" value="50">
        <label for="calc-want">Keinginan: <span class="slider-value" id="want-val">30%</span></label>
        <input id="calc-want" type="range" min="10" max="50" value="30">
        <label for="calc-save">Tabungan: <span class="slider-value" id="save-val">20%</span></label>
        <input id="calc-save" type="range" min="5" max="50" value="20">
        <div class="calc-result" id="split-result"></div>
        <p class="form-note" id="split-warning"></p>
      </section>
      <section class="panel">
        <h2>Kalkulator Dana Darurat</h2>
        <label for="em-expense">Pengeluaran bulanan keluarga (Rp)</label>
        <input id="em-expense" inputmode="numeric" value="${totalExpense(data)}">
        <p class="form-note">Contoh terisi pengeluaran bulan ini: ${rupiah(totalExpense(data))}.</p>
        <label for="em-months">Berapa bulan pengeluaran yang disiapkan?</label>
        <select id="em-months">
          <option value="3">3 bulan — lajang / tanpa tanggungan</option>
          <option value="6" selected>6 bulan — keluarga dengan anak</option>
          <option value="12">12 bulan — penghasilan tidak tetap</option>
        </select>
        <div class="calc-result" id="em-result"></div>
        <p class="form-note">Dana darurat keluarga ini sekarang ${rupiah(data.goals[0].saved)}
        dari target ${rupiah(data.goals[0].target)} — lihat progresnya di
        <a href="#/tabungan">halaman Tabungan</a>.</p>
      </section>
    </div>`;

  const incomeInput = app.querySelector('#calc-income');
  const needInput = app.querySelector('#calc-need');
  const wantInput = app.querySelector('#calc-want');
  const saveInput = app.querySelector('#calc-save');
  const result = app.querySelector('#split-result');
  const warning = app.querySelector('#split-warning');

  function renderSplit() {
    const amount = Number(String(incomeInput.value).replace(/[^0-9]/g, '')) || 0;
    const need = Number(needInput.value);
    const want = Number(wantInput.value);
    const save = Number(saveInput.value);
    app.querySelector('#need-val').textContent = need + '%';
    app.querySelector('#want-val').textContent = want + '%';
    app.querySelector('#save-val').textContent = save + '%';
    const total = need + want + save;
    result.innerHTML = `
      <div class="row"><span>Kebutuhan (${need}%)</span><strong>${rupiah(Math.round(amount * need / 100))}</strong></div>
      <div class="row"><span>Keinginan (${want}%)</span><strong>${rupiah(Math.round(amount * want / 100))}</strong></div>
      <div class="row"><span>Tabungan (${save}%)</span><strong>${rupiah(Math.round(amount * save / 100))}</strong></div>`;
    warning.textContent = total === 100
      ? ''
      : `Persentasenya berjumlah ${total}%, bukan 100%. Sesuaikan salah satu penggeser supaya pas 100%.`;
  }
  for (const input of [incomeInput, needInput, wantInput, saveInput]) {
    input.addEventListener('input', renderSplit);
  }
  renderSplit();

  const expenseInput = app.querySelector('#em-expense');
  const monthsInput = app.querySelector('#em-months');
  const emResult = app.querySelector('#em-result');
  function renderEmergency() {
    const monthly = Number(String(expenseInput.value).replace(/[^0-9]/g, '')) || 0;
    const months = Number(monthsInput.value);
    const target = monthly * months;
    emResult.innerHTML = `
      <div class="row"><span>Pengeluaran per bulan</span><strong>${rupiah(monthly)}</strong></div>
      <div class="row"><span>Dikali ${months} bulan</span><strong>${rupiah(target)}</strong></div>
      <div class="row"><span>Setoran ${rupiah(Math.round(target / 12))}/bulan mencapai target setahun</span><strong></strong></div>`;
  }
  for (const input of [expenseInput, monthsInput]) {
    input.addEventListener('input', renderEmergency);
  }
  renderEmergency();
}

export function renderGuide(app) {
  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Belajar mengatur uang</div>
      <h1>Panduan Anggaran Rumah Tangga</h1>
      <p>Enam langkah yang dipakai keluarga ini setiap bulan — dari membagi gaji
      sampai memastikan tagihan tidak telat. Setiap langkah memakai angka nyata
      keluarga bulan November 2026, jadi bisa langsung ditiru.</p>
    </div>
    <div class="guide-grid">
      ${GUIDES.map((guide) => `
        <article class="guide-card">
          <div class="step">${guide.step}</div>
          <h2>${escapeHtml(guide.title)}</h2>
          <p>${guide.body}</p>
          <ul>
            ${guide.points.map((point) => `<li>${point}</li>`).join('')}
          </ul>
        </article>`).join('')}
    </div>
    <div class="callout">
      <strong>Mulai dari satu langkah minggu ini:</strong> catat semua pengeluaran
      7 hari ke depan di <a href="#/pengeluaran">halaman Pengeluaran</a>, lalu
      bandingkan dengan anggaran di <a href="#/anggaran">halaman Anggaran</a>.
      Satu minggu catatan jujur lebih berguna daripada satu tahun rencana.
    </div>`;
}
