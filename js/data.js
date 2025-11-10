// Ambil elemen
const form = document.getElementById('hotwheelsForm');
const tbody = document.getElementById('koleksiBody');
const totalBadge = document.getElementById('totalKoleksi');

const STORAGE_KEY = 'hotwheels_koleksi';

document.addEventListener('DOMContentLoaded', loadKoleksi);

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const koleksi = {
    id: Date.now(),
    nama: document.getElementById('nama').value,
    seri: document.getElementById('seri').value,
    tahun: document.getElementById('tahun').value,
    skala: document.getElementById('skala').value,
    warna: document.getElementById('warna').value
  };

  tambahKoleksi(koleksi);
  form.reset();
});

function tambahKoleksi(koleksiBaru) {
  const koleksi = getKoleksiFromStorage();
  koleksi.push(koleksiBaru);
  saveKoleksiToStorage(koleksi);
  renderKoleksi();
}

function hapusKoleksi(id) {
  let koleksi = getKoleksiFromStorage();
  koleksi = koleksi.filter(item => item.id !== id);
  saveKoleksiToStorage(koleksi);
  renderKoleksi();
}

function getKoleksiFromStorage() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveKoleksiToStorage(koleksi) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(koleksi));
}

function renderKoleksi() {
  const koleksi = getKoleksiFromStorage();
  tbody.innerHTML = '';

  koleksi.forEach((item, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td class="text-center">${index + 1}</td>
      <td><strong>${item.nama}</strong></td>
      <td class="text-center">${item.seri}</td>
      <td class="text-center">${item.tahun}</td>
      <td class="text-center"><span class="badge bg-secondary">${item.skala}</span></td>
      <td class="text-center"><span class="badge" style="background-color: ${getColorCode(item.warna)};">${item.warna}</span></td>
      <td class="text-center">
        <button class="btn btn-outline-success   btn-sm" onclick="hapusKoleksi(${item.id})">
          Hapus
        </button>
      </td>
    `;

    tbody.appendChild(row);
  });

  totalBadge.textContent = koleksi.length;
}

// Load data saat halaman dibuka
function loadKoleksi() {
  renderKoleksi();
}

function getColorCode(warna) {
  const colors = {
    merah: '#c23e4bff',
    biru: '#0d6efd',
    hitam: '#212529',
    putih: '#f8f9fa',
    kuning: '#ffc107',
    hijau: '#198754',
    oranye: '#fd7e14',
    ungu: '#6f42c1',
    silver: '#adb5bd',
    emas: '#ffd700'
  };
  return colors[warna.toLowerCase()] || '#6c757d';
}