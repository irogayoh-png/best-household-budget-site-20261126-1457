// data.js — data contoh keluarga + penyimpanan lokal situs RumahAnggaran.
// Semua angka adalah contoh nyata satu rumah tangga (November 2026) supaya
// setiap halaman menampilkan isi, bukan placeholder. Data disimpan di
// localStorage sehingga tambah/hapus/lunas yang dilakukan pengunjung bertahan
// saat halaman dimuat ulang; tombol "Muat ulang data contoh" mengembalikan
// angka awal.

export const MONTH_LABEL = 'November 2026';
export const FAMILY_NAME = 'Keluarga Ariga';
export const STORAGE_KEY = 'rumahanggaran-v1';

export const CATEGORIES = [
  { id: 'belanja', name: 'Belanja Harian', color: '#2e7d5b', budget: 1800000 },
  { id: 'makan', name: 'Makan & Jajan', color: '#d98e2b', budget: 600000 },
  { id: 'transport', name: 'Transport', color: '#3f6fb5', budget: 750000 },
  { id: 'tagihan', name: 'Tagihan', color: '#7a5fb0', budget: 1100000 },
  { id: 'pendidikan', name: 'Pendidikan', color: '#b8456c', budget: 1700000 },
  { id: 'kesehatan', name: 'Kesehatan', color: '#2b8a8a', budget: 400000 },
  { id: 'hiburan', name: 'Hiburan', color: '#c25e3a', budget: 300000 },
  { id: 'rumahtangga', name: 'Rumah Tangga', color: '#6b7c4a', budget: 300000 },
  { id: 'pakaian', name: 'Pakaian', color: '#8a6d3b', budget: 300000 },
  { id: 'lainnya', name: 'Lainnya', color: '#6b7280', budget: 500000 },
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: '#6b7280', budget: 0 };
}

export function seedData() {
  return {
    income: [
      { id: 'in1', source: 'Gaji Ayah — PT Maju Bersama', amount: 9500000, date: '2026-11-01', note: 'Gajian tiap tanggal 1' },
      { id: 'in2', source: 'Jualan online Ibu', amount: 2800000, date: '2026-11-15', note: 'Untung bersih 15 hari pertama' },
      { id: 'in3', source: 'Les privat — 2 siswa', amount: 600000, date: '2026-11-20', note: '4 kali pertemuan' },
    ],
    expenses: [
      { id: 'ex01', desc: 'Belanja pasar minggu 1', category: 'belanja', amount: 420000, date: '2026-11-02' },
      { id: 'ex02', desc: 'Beras 25 kg', category: 'belanja', amount: 325000, date: '2026-11-03' },
      { id: 'ex03', desc: 'Iuran RT/RW', category: 'lainnya', amount: 50000, date: '2026-11-03' },
      { id: 'ex04', desc: 'Bensin motor', category: 'transport', amount: 180000, date: '2026-11-04' },
      { id: 'ex05', desc: 'SPP Anak 1 (SMP)', category: 'pendidikan', amount: 750000, date: '2026-11-05' },
      { id: 'ex06', desc: 'SPP Anak 2 (SD)', category: 'pendidikan', amount: 650000, date: '2026-11-05' },
      { id: 'ex07', desc: 'Makan siang keluarga', category: 'makan', amount: 85000, date: '2026-11-05' },
      { id: 'ex08', desc: 'Seragam sekolah anak', category: 'pakaian', amount: 240000, date: '2026-11-06' },
      { id: 'ex09', desc: 'Sabun, sampo, deterjen', category: 'rumahtangga', amount: 165000, date: '2026-11-07' },
      { id: 'ex10', desc: 'Buku & alat tulis', category: 'pendidikan', amount: 210000, date: '2026-11-08' },
      { id: 'ex11', desc: 'Sayur & lauk minggu 2', category: 'belanja', amount: 380000, date: '2026-11-09' },
      { id: 'ex12', desc: 'Internet rumah', category: 'tagihan', amount: 350000, date: '2026-11-10' },
      { id: 'ex13', desc: 'Gas LPG 3 kg (2 tabung)', category: 'rumahtangga', amount: 54000, date: '2026-11-10' },
      { id: 'ex14', desc: 'Bensin mobil', category: 'transport', amount: 350000, date: '2026-11-11' },
      { id: 'ex15', desc: 'Jajan anak sekolah', category: 'makan', amount: 150000, date: '2026-11-12' },
      { id: 'ex16', desc: 'Obat & vitamin', category: 'kesehatan', amount: 120000, date: '2026-11-13' },
      { id: 'ex17', desc: 'Ojek online', category: 'transport', amount: 95000, date: '2026-11-14' },
      { id: 'ex18', desc: 'Air PDAM', category: 'tagihan', amount: 165000, date: '2026-11-15' },
      { id: 'ex19', desc: 'Belanja pasar minggu 3', category: 'belanja', amount: 395000, date: '2026-11-16' },
      { id: 'ex20', desc: 'Servis motor', category: 'lainnya', amount: 320000, date: '2026-11-17' },
      { id: 'ex21', desc: 'Minyak goreng & bumbu', category: 'belanja', amount: 145000, date: '2026-11-18' },
      { id: 'ex22', desc: 'Periksa gigi anak', category: 'kesehatan', amount: 250000, date: '2026-11-19' },
      { id: 'ex23', desc: 'Listrik PLN', category: 'tagihan', amount: 485000, date: '2026-11-20' },
      { id: 'ex24', desc: 'Makan malam di luar', category: 'makan', amount: 220000, date: '2026-11-21' },
      { id: 'ex25', desc: 'Main ke taman + tiket', category: 'hiburan', amount: 180000, date: '2026-11-22' },
      { id: 'ex26', desc: 'Langganan streaming', category: 'hiburan', amount: 65000, date: '2026-11-01' },
    ],
    bills: [
      { id: 'b1', name: 'SPP Anak 1 (SMP)', amount: 750000, due: 5, paid: true, category: 'pendidikan' },
      { id: 'b2', name: 'SPP Anak 2 (SD)', amount: 650000, due: 5, paid: true, category: 'pendidikan' },
      { id: 'b3', name: 'Internet rumah', amount: 350000, due: 10, paid: true, category: 'tagihan' },
      { id: 'b4', name: 'Air PDAM', amount: 165000, due: 15, paid: true, category: 'tagihan' },
      { id: 'b5', name: 'Listrik PLN', amount: 485000, due: 20, paid: true, category: 'tagihan' },
      { id: 'b6', name: 'Asuransi kesehatan', amount: 300000, due: 25, paid: false, category: 'kesehatan' },
      { id: 'b7', name: 'Cicilan motor', amount: 1250000, due: 28, paid: false, category: 'transport' },
      { id: 'b8', name: 'Iuran RT/RW', amount: 50000, due: 3, paid: true, category: 'lainnya' },
    ],
    goals: [
      { id: 'g1', name: 'Dana Darurat', target: 30000000, saved: 18750000, monthly: 1500000, note: 'Target 6x pengeluaran bulanan. Sisa 4 bulan lagi.' },
      { id: 'g2', name: 'Pendidikan Anak', target: 50000000, saved: 12400000, monthly: 1000000, note: 'Untuk biaya masuk SMA Anak 1 tahun 2028.' },
      { id: 'g3', name: 'Liburan Keluarga', target: 8000000, saved: 3200000, monthly: 500000, note: 'Rencana ke Yogyakarta, Juni 2027.' },
      { id: 'g4', name: 'Renovasi Dapur', target: 15000000, saved: 4500000, monthly: 750000, note: 'Ganti kompor dan meja dapur.' },
    ],
    history: [
      { month: 'Jun 2026', income: 12400000, expense: 8900000 },
      { month: 'Jul 2026', income: 12650000, expense: 9400000 },
      { month: 'Agu 2026', income: 13100000, expense: 9150000 },
      { month: 'Sep 2026', income: 12800000, expense: 8750000 },
      { month: 'Okt 2026', income: 13050000, expense: 9600000 },
      { month: 'Nov 2026', income: 12900000, expense: 6799000 },
    ],
  };
}

let cache = null;

export function loadData() {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.income) && Array.isArray(parsed.expenses)) {
        cache = parsed;
        return cache;
      }
    }
  } catch {
    // localStorage tidak tersedia (mis. mode privat ketat): pakai data contoh di memori.
  }
  cache = seedData();
  return cache;
}

export function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Abaikan: data tetap dipakai dari memori selama sesi ini.
  }
}

export function resetData() {
  cache = seedData();
  saveData();
  return cache;
}

export function totalIncome(data) {
  return data.income.reduce((sum, item) => sum + item.amount, 0);
}

export function totalExpense(data) {
  return data.expenses.reduce((sum, item) => sum + item.amount, 0);
}

export function totalSavedThisMonth(data) {
  return data.goals.reduce((sum, goal) => sum + goal.monthly, 0);
}

export function spentByCategory(data) {
  const spent = {};
  for (const category of CATEGORIES) spent[category.id] = 0;
  for (const item of data.expenses) {
    if (spent[item.category] === undefined) spent[item.category] = 0;
    spent[item.category] += item.amount;
  }
  return spent;
}

export function totalBudget() {
  return CATEGORIES.reduce((sum, category) => sum + category.budget, 0);
}

export function unpaidBills(data) {
  return data.bills.filter((bill) => !bill.paid);
}

export function addIncome(data, source, amount, date, note) {
  const item = { id: 'in' + Date.now(), source, amount, date, note: note || '' };
  data.income.push(item);
  saveData();
  return item;
}

export function addExpense(data, desc, category, amount, date) {
  const item = { id: 'ex' + Date.now(), desc, category, amount, date };
  data.expenses.push(item);
  saveData();
  return item;
}

export function removeIncome(data, id) {
  data.income = data.income.filter((item) => item.id !== id);
  saveData();
}

export function removeExpense(data, id) {
  data.expenses = data.expenses.filter((item) => item.id !== id);
  saveData();
}

export function toggleBillPaid(data, id) {
  const bill = data.bills.find((item) => item.id === id);
  if (!bill) return null;
  bill.paid = !bill.paid;
  const billDate = '2026-11-' + String(bill.due).padStart(2, '0');
  if (bill.paid) {
    const already = data.expenses.some(
      (item) => item.desc === bill.name && item.amount === bill.amount && item.date === billDate,
    );
    if (!already) {
      data.expenses.push({
        id: 'ex' + Date.now(),
        desc: bill.name,
        category: bill.category,
        amount: bill.amount,
        date: billDate,
      });
    }
  } else {
    // Batalkan lunas: hapus juga pengeluaran yang tadi tercatat otomatis,
    // supaya total kembali seperti sebelum tagihan ditandai lunas.
    data.expenses = data.expenses.filter(
      (item) => !(item.desc === bill.name && item.amount === bill.amount && item.date === billDate),
    );
  }
  saveData();
  return bill;
}

export function addToGoal(data, id, amount) {
  const goal = data.goals.find((item) => item.id === id);
  if (!goal) return null;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  saveData();
  return goal;
}
