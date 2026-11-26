// main.js — titik masuk situs: router hash dan pemuatan halaman.
// Setiap halaman dijangkau lewat tautan (kriteria 1 juri: tidak ada halaman
// yang hanya bisa dibuka dari alamat yang diketik). Rute yang tidak dikenal
// kembali ke Beranda supaya tidak pernah ada halaman kosong.

import { loadData } from './data.js';
import { renderHome } from './views-home.js';
import { renderIncome, renderExpenses } from './views-money.js';
import { renderBudget, renderBills, renderGoals } from './views-plan.js';
import { renderReport, renderCalculator, renderGuide } from './views-insight.js';

const ROUTES = {
  '/': renderHome,
  '/pemasukan': renderIncome,
  '/pengeluaran': renderExpenses,
  '/anggaran': renderBudget,
  '/tagihan': renderBills,
  '/tabungan': renderGoals,
  '/laporan': renderReport,
  '/kalkulator': renderCalculator,
  '/panduan': renderGuide,
};

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');
const navToggle = document.getElementById('nav-toggle');

export function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1).split('?')[0] || '/';
  return ROUTES[path] ? path : '/';
}

export function rerender() {
  const data = loadData();
  const route = currentRoute();
  const render = ROUTES[route];
  app.innerHTML = '';
  render(app, data);
  for (const link of nav.querySelectorAll('a')) {
    link.classList.toggle('active', link.dataset.route === route);
  }
  window.scrollTo(0, 0);
}

navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

nav.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') nav.classList.remove('open');
});

window.addEventListener('hashchange', rerender);
rerender();
