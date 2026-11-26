// charts.js — grafik kanvas yang digambar sendiri (tanpa library).
// Dua jenis grafik: donat untuk porsi pengeluaran per kategori dan batang
// untuk perbandingan pemasukan vs pengeluaran per bulan. Semua label
// digambar di kanvas supaya terbaca di screenshot.

import { rupiahShort } from './format.js';

function setupCanvas(canvas, width, height) {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  return ctx;
}

export function drawDonut(canvas, slices, centerLabel, centerValue) {
  const width = canvas.clientWidth || 320;
  const height = canvas.clientHeight || 320;
  const ctx = setupCanvas(canvas, width, height);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 12;
  const inner = outer * 0.62;
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  if (!total) {
    ctx.fillStyle = '#6b7280';
    ctx.font = '15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada pengeluaran', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  }
  // Lubang tengah: donat, bukan pie penuh.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1e2a26';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(centerLabel, cx, cy - 4);
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillStyle = '#4b5a54';
  ctx.fillText(centerValue, cx, cy + 18);
}

export function drawBars(canvas, rows, maxValue) {
  const width = canvas.clientWidth || 640;
  const height = canvas.clientHeight || 280;
  const ctx = setupCanvas(canvas, width, height);
  const padLeft = 64;
  const padBottom = 30;
  const padTop = 26;
  const chartWidth = width - padLeft - 16;
  const chartHeight = height - padTop - padBottom;
  const max = maxValue || Math.max(...rows.flatMap((row) => [row.income, row.expense])) * 1.1;
  const groupWidth = chartWidth / rows.length;
  const barWidth = Math.min(26, groupWidth / 3);

  ctx.strokeStyle = '#d8d2c4';
  ctx.lineWidth = 1;
  ctx.fillStyle = '#6b7280';
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i += 1) {
    const value = (max / 4) * i;
    const y = padTop + chartHeight - (value / max) * chartHeight;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(width - 16, y);
    ctx.stroke();
    ctx.fillText(rupiahShort(value), padLeft - 8, y + 4);
  }

  rows.forEach((row, index) => {
    const groupX = padLeft + index * groupWidth;
    const incomeHeight = (row.income / max) * chartHeight;
    const expenseHeight = (row.expense / max) * chartHeight;
    const incomeX = groupX + groupWidth / 2 - barWidth - 3;
    const expenseX = groupX + groupWidth / 2 + 3;
    ctx.fillStyle = '#2e7d5b';
    ctx.fillRect(incomeX, padTop + chartHeight - incomeHeight, barWidth, incomeHeight);
    ctx.fillStyle = '#c25e3a';
    ctx.fillRect(expenseX, padTop + chartHeight - expenseHeight, barWidth, expenseHeight);
    ctx.fillStyle = '#1e2a26';
    ctx.font = '13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(row.month, groupX + groupWidth / 2, height - 10);
  });

  ctx.textAlign = 'left';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillStyle = '#2e7d5b';
  ctx.fillRect(padLeft, 6, 12, 12);
  ctx.fillStyle = '#1e2a26';
  ctx.fillText('Pemasukan', padLeft + 18, 16);
  ctx.fillStyle = '#c25e3a';
  ctx.fillRect(padLeft + 110, 6, 12, 12);
  ctx.fillStyle = '#1e2a26';
  ctx.fillText('Pengeluaran', padLeft + 128, 16);
}
