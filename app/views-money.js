// views-money.js — halaman Pemasukan dan Pengeluaran.
// Keduanya menampilkan daftar lengkap dengan angka nyata, formulir tambah
// yang benar-benar menyimpan, dan tombol hapus per baris. Filter kategori
// dan pencarian di halaman pengeluaran menyaring tabel tanpa memuat ulang.

import {
  MONTH_LABEL, CATEGORIES, categoryById, totalIncome, totalExpense,
  addIncome, addExpense, removeIncome, removeExpense,
} from './data.js';
import { rupiah, formatDate, escapeHtml } from './format.js';
import { rerender } from './main.js';

function amountInputValue(input) {
  const value = Number(String(input.value).replace(/[^0-9]/g, ''));
  return Number.isFinite(value) ? value : 0;
}

export function renderIncome(app, data) {
  const income = totalIncome(data);
  const sorted = data.income.slice().sort((a, b) => a.date.localeCompare(b.date));
  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">${MONTH_LABEL}</div>
      <h1>Pemasukan</h1>
      <p>Total pemasukan bulan ini <strong>${rupiah(income)}</strong> dari
      ${data.income.length} sumber. Gaji adalah tulang punggungnya, jualan online
      dan les privat menambah sekitar seperempatnya. Tambah sumber baru di bawah —
      total di Beranda ikut berubah.</p>
    </div>
    <section class="panel">
      <table>
        <thead><tr><th>Sumber</th><th class="hide-mobile">Tanggal</th><th class="amount">Jumlah</th><th></th></tr></thead>
        <tbody>
          ${sorted.map((item) => `
            <tr>
              <td>${escapeHtml(item.source)}<span class="cat-tag">${escapeHtml(item.note || '')}</span></td>
              <td class="hide-mobile">${formatDate(item.date)}</td>
              <td class="amount">${rupiah(item.amount)}</td>
              <td class="row-actions"><button class="btn danger" type="button" data-del-income="${item.id}">Hapus</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
      <p class="budget-note">Total: <strong>${rupiah(income)}</strong></p>
    </section>
    <section class="panel">
      <h2>Tambah pemasukan</h2>
      <form id="income-form" class="inline-form">
        <div class="form-grid">
          <div class="full"><label for="in-source">Sumber pemasukan</label>
            <input id="in-source" required maxlength="80" placeholder="cth. Bonus proyek / jualan kue"></div>
          <div><label for="in-amount">Jumlah (Rp)</label>
            <input id="in-amount" inputmode="numeric" required placeholder="cth. 500000"></div>
          <div><label for="in-date">Tanggal</label>
            <input id="in-date" type="date" value="2026-11-26" required></div>
          <div class="full"><label for="in-note">Catatan (opsional)</label>
            <input id="in-note" maxlength="120" placeholder="cth. Dibayar tunai"></div>
          <div class="full"><button class="btn" type="submit">Simpan pemasukan</button>
            <span class="form-note" id="in-msg"></span></div>
        </div>
      </form>
    </section>`;

  app.querySelector('#income-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = amountInputValue(app.querySelector('#in-amount'));
    if (amount <= 0) {
      app.querySelector('#in-msg').textContent = ' Isi jumlah lebih dari Rp0.';
      return;
    }
    addIncome(
      data,
      app.querySelector('#in-source').value.trim(),
      amount,
      app.querySelector('#in-date').value,
      app.querySelector('#in-note').value.trim(),
    );
    rerender();
  });
  for (const button of app.querySelectorAll('[data-del-income]')) {
    button.addEventListener('click', () => {
      removeIncome(data, button.dataset.delIncome);
      rerender();
    });
  }
}

export function renderExpenses(app, data) {
  const expense = totalExpense(data);
  const sorted = data.expenses.slice().sort((a, b) => b.date.localeCompare(a.date));
  app.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">${MONTH_LABEL}</div>
      <h1>Pengeluaran</h1>
      <p>Total tercatat <strong>${rupiah(expense)}</strong> dalam
      ${data.expenses.length} transaksi. Saring berdasarkan kategori atau cari
      nama barangnya — tabel di bawah langsung mengikuti.</p>
    </div>
    <section class="panel">
      <div class="chips" id="category-chips" role="group" aria-label="Saring kategori">
        <button class="chip active" type="button" data-cat="">Semua</button>
        ${CATEGORIES.map((category) => `
          <button class="chip" type="button" data-cat="${category.id}">${category.name}</button>`).join('')}
      </div>
      <label for="expense-search">Cari transaksi</label>
      <input id="expense-search" type="search" placeholder="cth. beras, bensin, SPP…">
      <div id="expense-table"></div>
    </section>
    <section class="panel">
      <h2>Catat pengeluaran baru</h2>
      <form id="expense-form" class="inline-form">
        <div class="form-grid">
          <div class="full"><label for="ex-desc">Apa yang dibeli / dibayar?</label>
            <input id="ex-desc" required maxlength="80" placeholder="cth. Belanja pasar minggu 4"></div>
          <div><label for="ex-cat">Kategori</label>
            <select id="ex-cat">
              ${CATEGORIES.map((category) => `<option value="${category.id}">${category.name}</option>`).join('')}
            </select></div>
          <div><label for="ex-amount">Jumlah (Rp)</label>
            <input id="ex-amount" inputmode="numeric" required placeholder="cth. 250000"></div>
          <div><label for="ex-date">Tanggal</label>
            <input id="ex-date" type="date" value="2026-11-26" required></div>
          <div><button class="btn" type="submit">Simpan pengeluaran</button>
            <span class="form-note" id="ex-msg"></span></div>
        </div>
      </form>
    </section>`;

  const tableBox = app.querySelector('#expense-table');
  const searchInput = app.querySelector('#expense-search');
  let activeCategory = '';

  function renderTable() {
    const query = searchInput.value.trim().toLowerCase();
    const rows = sorted.filter((item) => {
      if (activeCategory && item.category !== activeCategory) return false;
      if (query && !item.desc.toLowerCase().includes(query)) return false;
      return true;
    });
    const subtotal = rows.reduce((sum, item) => sum + item.amount, 0);
    tableBox.innerHTML = rows.length === 0
      ? '<p class="empty">Tidak ada transaksi yang cocok. Ubah saringan atau catat pengeluaran baru di bawah.</p>'
      : `<table>
          <thead><tr><th>Transaksi</th><th class="hide-mobile">Tanggal</th><th class="amount">Jumlah</th><th></th></tr></thead>
          <tbody>
            ${rows.map((item) => `
              <tr>
                <td>${escapeHtml(item.desc)}<span class="cat-tag">${categoryById(item.category).name}</span></td>
                <td class="hide-mobile">${formatDate(item.date)}</td>
                <td class="amount">${rupiah(item.amount)}</td>
                <td class="row-actions"><button class="btn danger" type="button" data-del-expense="${item.id}">Hapus</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
        <p class="budget-note">Menampilkan ${rows.length} transaksi · subtotal <strong>${rupiah(subtotal)}</strong> dari total ${rupiah(expense)}</p>`;
    for (const button of tableBox.querySelectorAll('[data-del-expense]')) {
      button.addEventListener('click', () => {
        removeExpense(data, button.dataset.delExpense);
        rerender();
      });
    }
  }

  for (const chip of app.querySelectorAll('#category-chips .chip')) {
    chip.addEventListener('click', () => {
      for (const other of app.querySelectorAll('#category-chips .chip')) other.classList.remove('active');
      chip.classList.add('active');
      activeCategory = chip.dataset.cat;
      renderTable();
    });
  }
  searchInput.addEventListener('input', renderTable);
  renderTable();

  app.querySelector('#expense-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = amountInputValue(app.querySelector('#ex-amount'));
    if (amount <= 0) {
      app.querySelector('#ex-msg').textContent = ' Isi jumlah lebih dari Rp0.';
      return;
    }
    addExpense(
      data,
      app.querySelector('#ex-desc').value.trim(),
      app.querySelector('#ex-cat').value,
      amount,
      app.querySelector('#ex-date').value,
    );
    rerender();
  });
}
