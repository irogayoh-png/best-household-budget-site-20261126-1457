// format.js — semua pemformatan angka, uang, dan tanggal situs.
// Satu tempat untuk format Rupiah supaya tampilannya konsisten di semua halaman.

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

const shortFormatter = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });

export function rupiah(amount) {
  return rupiahFormatter.format(amount);
}

// Versi ringkas untuk label grafik: 1,25 jt / 850 rb.
export function rupiahShort(amount) {
  if (amount >= 1000000) {
    const juta = amount / 1000000;
    return 'Rp' + (Number.isInteger(juta) ? juta : juta.toFixed(2).replace('.', ',')) + ' jt';
  }
  if (amount >= 1000) return 'Rp' + shortFormatter.format(Math.round(amount / 1000)) + ' rb';
  return 'Rp' + shortFormatter.format(amount);
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function formatDate(isoDate) {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const day = Number(parts[2]);
  const month = MONTHS_ID[Number(parts[1]) - 1] || parts[1];
  return day + ' ' + month + ' ' + parts[0];
}

export function formatDay(isoDate) {
  const parts = isoDate.split('-');
  return parts.length === 3 ? Number(parts[2]) : isoDate;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
