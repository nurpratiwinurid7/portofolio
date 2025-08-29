// Tahun dinamis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// Toggle menu mobile
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Validasi sederhana form kontak
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Validasi basic
    if (!data.name || !data.email || !data.message) {
      statusEl.textContent = 'Lengkapi semua field ya.';
      return;
    }
    // Simulasi submit sukses
    statusEl.textContent = 'Terima kasih! Pesanmu sudah tercatat.';
    form.reset();
    setTimeout(() => statusEl.textContent = '', 3000);
  });
}

// Smooth scroll untuk anchor links (opsional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 64, behavior: 'smooth' });
    }
  });
});
