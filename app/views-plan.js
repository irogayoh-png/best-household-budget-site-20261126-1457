// views-plan.js — halaman Anggaran, Tagihan, dan Tabungan.
// Anggaran: bilah terpakai vs batas per kategori, dihitung dari transaksi.
// Tagihan: daftar kewajiban bulanan; menandai lunas juga mencatatnya sebagai
// pengeluaran. Tabungan: tujuan dengan progres dan setoran yang bisa ditambah.

import {
  MONTH_LABEL, CATEGORIES, spentByCategory, totalBudget, totalExpense,
  toggleBillPaid, addToGoal,
} from './data.js';
import { rupiah, percent, escapeHtml } from './format.js';
import { rerender } from './main.js';

export function renderBudget(app, data) {
  const spent = spentByCategory(data);
  const budgetTotal = totalBudget();
  const expenseTotal = totalExpense(data);
  const rows = CATEGORIES.map((category) => ({
    ...category,
    spent: spent[category.id] || 0,
  })).sort((a, b) => b.spent / b.budget - a.spent / a.budget);

  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">${MONTH_LABEL}</div>
      <h1>Anggaran Bulanan</h1>
      <p>Anggaran keluarga bulan ini <strong>${rupiah(budgetTotal)}</strong>,
      terpakai <strong>${rupiah(expenseTotal)}</strong>
      (${percent(expenseTotal, budgetTotal)}%). Bilah merah berarti kategori sudah
      lewat batas — pindahkan sisa dari kategori yang masih longgar.</p>
    </div>
    <div class="summary-grid">
      <div class="summary-card">
        <div class="label">Total anggaran</div>
        <div class="value">${rupiah(budgetTotal)}</div>
        <div class="sub">10 kategori belanja keluarga</div>
      </div>
      <div class="summary-card">
        <div class="label">Terpakai</div>
        <div class="value">${rupiah(expenseTotal)}</div>
        <div class="sub">${percent(expenseTotal, budgetTotal)}% dari anggaran</div>
      </div>
      <div class="summary-card good">
        <div class="label">Sisa anggaran</div>
        <div class="value">${rupiah(budgetTotal - expenseTotal)}</div>
        <div class="sub">Untuk 4 hari terakhir (27–30 Nov): ${rupiah(Math.round((budgetTotal - expenseTotal) / 4))}/hari</div>
      </div>
      <div class="summary-card ${rows.some((r) => r.spent > r.budget) ? 'warn' : 'accent'}">
        <div class="label">Kategori lewat batas</div>
        <div class="value">${rows.filter((r) => r.spent > r.budget).length} dari 10</div>
        <div class="sub">${rows.some((r) => r.spent > r.budget) ? 'Perlu penyesuaian bulan depan' : 'Semua kategori masih dalam batas'}</div>
      </div>
    </div>
    <section class="panel">
      <h2>Rincian per kategori</h2>
      ${rows.map((row) => {
        const pct = percent(row.spent, row.budget);
        const left = row.budget - row.spent;
        const barClass = pct > 100 ? 'over' : pct >= 90 ? 'near' : '';
        return `
        <div class="budget-row">
          <div class="budget-top">
            <span><span class="dot" style="display:inline-block;width:11px;height:11px;border-radius:3px;background:${row.color}"></span>
            <strong>${row.name}</strong></span>
            <span>${rupiah(row.spent)} / ${rupiah(row.budget)} · ${pct}%</span>
          </div>
          <div class="bar" role="img" aria-label="${row.name} terpakai ${pct} persen"><span class="${barClass}" style="width:${Math.min(pct, 100)}%"></span></div>
          <div class="budget-note ${left < 0 ? 'danger' : ''}">
            ${left < 0
              ? `Lewat batas ${rupiah(-left)}. Kurangi belanja kategori ini atau naikkan anggarannya bulan depan.`
              : `Sisa ${rupiah(left)}.`}
          </div>
        </div>`;
      }).join('')}
    </section>
    <div class="callout">
      <strong>Cara membaca halaman ini:</strong> anggaran disusun di awal bulan dari
      pemasukan Rp12,9 juta. Bila satu kategori lewat batas, uangnya diambil dari
      kategori yang sisanya besar — bukan dari tabungan.
      <a href="#/kalkulator">Hitung pembagian 50/30/20 untuk gajimu →</a>
    </div>`;
}

export function renderBills(app, data) {
  const sorted = data.bills.slice().sort((a, b) => a.due - b.due);
  const unpaid = data.bills.filter((bill) => !bill.paid);
  const unpaidTotal = unpaid.reduce((sum, bill) => sum + bill.amount, 0);
  const paidTotal = data.bills.filter((bill) => bill.paid).reduce((sum, bill) => sum + bill.amount, 0);

  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">${MONTH_LABEL}</div>
      <h1>Tagihan &amp; Cicilan</h1>
      <p>Semua kewajiban bulanan keluarga dalam satu daftar. Yang belum lunas
      totalnya <strong>${rupiah(unpaidTotal)}</strong>. Tekan “Tandai lunas” —
      tagihan langsung tercatat sebagai pengeluaran di halaman Pengeluaran.</p>
    </div>
    <div class="summary-grid">
      <div class="summary-card">
        <div class="label">Total tagihan bulan ini</div>
        <div class="value">${rupiah(paidTotal + unpaidTotal)}</div>
        <div class="sub">${data.bills.length} tagihan</div>
      </div>
      <div class="summary-card good">
        <div class="label">Sudah dibayar</div>
        <div class="value">${rupiah(paidTotal)}</div>
        <div class="sub">${data.bills.length - unpaid.length} dari ${data.bills.length} tagihan</div>
      </div>
      <div class="summary-card warn">
        <div class="label">Belum dibayar</div>
        <div class="value">${rupiah(unpaidTotal)}</div>
        <div class="sub">${unpaid.length} tagihan menunggu</div>
      </div>
      <div class="summary-card accent">
        <div class="label">Paling dekat</div>
        <div class="value">${unpaid.length ? 'Tgl ' + unpaid.slice().sort((a, b) => a.due - b.due)[0].due : '—'}</div>
        <div class="sub">${unpaid.length ? escapeHtml(unpaid.slice().sort((a, b) => a.due - b.due)[0].name) : 'Semua lunas'}</div>
      </div>
    </div>
    <section class="panel">
      <h2>Daftar tagihan</h2>
      ${sorted.map((bill) => `
        <div class="bill-row">
          <div>
            <div class="bill-name">${escapeHtml(bill.name)}</div>
            <div class="bill-due">Jatuh tempo tanggal ${bill.due} November 2026</div>
          </div>
          <span class="pill ${bill.paid ? 'paid' : bill.due <= 28 ? 'soon' : 'due'}">${bill.paid ? 'Lunas' : 'Belum lunas'}</span>
          <span class="bill-amount">${rupiah(bill.amount)}</span>
          <button class="btn small ${bill.paid ? 'secondary' : ''}" type="button" data-bill="${bill.id}">
            ${bill.paid ? 'Batalkan lunas' : 'Tandai lunas'}
          </button>
        </div>`).join('')}
      <p class="form-note">Menandai lunas mencatat tagihan sebagai pengeluaran pada
      tanggal jatuh temponya, supaya ringkasan bulan ini tetap akurat.</p>
    </section>`;

  for (const button of app.querySelectorAll('[data-bill]')) {
    button.addEventListener('click', () => {
      toggleBillPaid(data, button.dataset.bill);
      rerender();
    });
  }
}

export function renderGoals(app, data) {
  const totalSaved = data.goals.reduce((sum, goal) => sum + goal.saved, 0);
  const totalTarget = data.goals.reduce((sum, goal) => sum + goal.target, 0);
  const monthly = data.goals.reduce((sum, goal) => sum + goal.monthly, 0);

  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">${MONTH_LABEL}</div>
      <h1>Tabungan &amp; Tujuan</h1>
      <p>Keluarga ini menabung <strong>${rupiah(monthly)}</strong> setiap bulan,
      dipisah ke 4 tujuan. Total terkumpul <strong>${rupiah(totalSaved)}</strong>
      dari target <strong>${rupiah(totalTarget)}</strong>
      (${percent(totalSaved, totalTarget)}%). Tambah setoran di bawah — progresnya
      langsung bergerak.</p>
    </div>
    <div class="summary-grid">
      <div class="summary-card accent">
        <div class="label">Total tabungan terkumpul</div>
        <div class="value">${rupiah(totalSaved)}</div>
        <div class="sub">${percent(totalSaved, totalTarget)}% dari semua target</div>
      </div>
      <div class="summary-card">
        <div class="label">Setoran rutin per bulan</div>
        <div class="value">${rupiah(monthly)}</div>
        <div class="sub">Dipotong otomatis tiap tanggal 2</div>
      </div>
      <div class="summary-card good">
        <div class="label">Tujuan selesai</div>
        <div class="value">${data.goals.filter((g) => g.saved >= g.target).length} dari ${data.goals.length}</div>
        <div class="sub">Dana darurat paling dekat: ${percent(data.goals[0].saved, data.goals[0].target)}%</div>
      </div>
      <div class="summary-card">
        <div class="label">Sisa menuju semua target</div>
        <div class="value">${rupiah(totalTarget - totalSaved)}</div>
        <div class="sub">Sekitar ${Math.ceil((totalTarget - totalSaved) / monthly)} bulan lagi</div>
      </div>
    </div>
    ${data.goals.map((goal) => {
      const pct = percent(goal.saved, goal.target);
      return `
      <section class="goal-card">
        <div class="goal-top">
          <div>
            <h2>${escapeHtml(goal.name)}</h2>
            <div class="goal-meta">${escapeHtml(goal.note)}</div>
          </div>
          <div class="saved">${rupiah(goal.saved)} <span class="goal-meta">/ ${rupiah(goal.target)}</span></div>
        </div>
        <div class="bar" role="img" aria-label="${escapeHtml(goal.name)} tercapai ${pct} persen">
          <span style="width:${pct}%"></span>
        </div>
        <div class="budget-note">${pct}% tercapai · setoran rutin ${rupiah(goal.monthly)}/bulan ·
        sisa ${rupiah(goal.target - goal.saved)}</div>
        <form class="goal-actions" data-goal="${goal.id}">
          <label class="form-note" for="dep-${goal.id}">Tambah setoran (Rp)</label>
          <input id="dep-${goal.id}" inputmode="numeric" placeholder="cth. 250000" required>
          <button class="btn small" type="submit">Simpan setoran</button>
        </form>
      </section>`;
    }).join('')}
    <div class="callout">
      <strong>Aturan keluarga ini:</strong> tabungan dipindah ke rekening terpisah
      tanggal 2, sehari setelah gajian — jadi tidak sempat terpakai belanja.
      Dana darurat didahulukan: baru setelah penuh, setoran dialihkan ke tujuan lain.
      <a href="#/panduan">Kenapa dana darurat harus pertama →</a>
    </div>`;

  for (const form of app.querySelectorAll('[data-goal]')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('input');
      const amount = Number(String(input.value).replace(/[^0-9]/g, ''));
      if (!amount || amount <= 0) return;
      addToGoal(data, form.dataset.goal, amount);
      rerender();
    });
  }
}
