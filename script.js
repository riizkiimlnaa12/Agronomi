// Toggle menu navigasi di perangkat mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Tutup menu saat link diklik
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Kalkulator Populasi & Kebutuhan Benih
const luasInput = document.getElementById('luasLahan');
const barisInput = document.getElementById('jarakBaris');
const tanamInput = document.getElementById('jarakTanam');
const benihInput = document.getElementById('benihPerLubang');
const hitungBtn = document.getElementById('hitungBtn');

const hasilPopulasi = document.getElementById('hasilPopulasi');
const hasilBenih = document.getElementById('hasilBenih');
const hasilSulam = document.getElementById('hasilSulam');

function formatAngka(num) {
  return Math.round(num).toLocaleString('id-ID');
}

function hitungEstimasi() {
  const luas = parseFloat(luasInput.value) || 0;
  const barisM = (parseFloat(barisInput.value) || 0) / 100;
  const tanamM = (parseFloat(tanamInput.value) || 0) / 100;
  const benihPerLubang = parseFloat(benihInput.value) || 1;

  if (luas <= 0 || barisM <= 0 || tanamM <= 0) {
    hasilPopulasi.textContent = '0';
    hasilBenih.textContent = '0 butir';
    hasilSulam.textContent = '0 butir';
    return;
  }

  const populasi = luas / (barisM * tanamM);
  const totalBenih = populasi * benihPerLubang;
  const cadanganSulam = totalBenih * 0.1;

  hasilPopulasi.textContent = formatAngka(populasi);
  hasilBenih.textContent = `${formatAngka(totalBenih)} butir`;
  hasilSulam.textContent = `${formatAngka(cadanganSulam)} butir`;
}

// Preset komoditas
document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    barisInput.value = btn.dataset.row;
    tanamInput.value = btn.dataset.plant;
    benihInput.value = btn.dataset.seed;
    hitungEstimasi();
  });
});

hitungBtn.addEventListener('click', hitungEstimasi);
[luasInput, barisInput, tanamInput, benihInput].forEach(el => {
  el.addEventListener('input', hitungEstimasi);
});

// Hitung awal saat halaman dimuat
hitungEstimasi();
