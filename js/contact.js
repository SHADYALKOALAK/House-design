/* ══ CONTACT JS ══ */
document.addEventListener('DOMContentLoaded', () => {

  // ── FORM SUBMIT ────────────────────────────────
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      // Simulate submission delay
      const btn = form.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      setTimeout(() => {
        if (success) success.classList.add('show');
      }, 1200);
    });
  }

  // ── FAQ ACCORDION ──────────────────────────────
  document.querySelectorAll('.cfaq-item').forEach(item => {
    const q = item.querySelector('.cfaq-q');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.cfaq-item.open').forEach(i => i.classList.remove('open'));
      // Open clicked if it was closed
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── MAP TABS ────────────────────────────────────
  const mapData = {
    dubai: {
      city:    'Dubai HQ',
      address: 'Level 22, Index Tower<br>DIFC, Dubai, UAE',
      src:     'https://www.openstreetmap.org/export/embed.html?bbox=55.2700%2C25.2000%2C55.2900%2C25.2150&layer=mapnik&marker=25.2069%2C55.2820'
    },
    muscat: {
      city:    'Muscat Office',
      address: 'Al Mouj Business Park<br>Muscat, Oman',
      src:     'https://www.openstreetmap.org/export/embed.html?bbox=58.4800%2C23.5800%2C58.5200%2C23.6200&layer=mapnik&marker=23.6000%2C58.5000'
    },
    riyadh: {
      city:    'Riyadh Atelier',
      address: 'King Abdullah Financial District<br>Riyadh, KSA',
      src:     'https://www.openstreetmap.org/export/embed.html?bbox=46.6000%2C24.7600%2C46.6600%2C24.8100&layer=mapnik&marker=24.7773%2C46.6283'
    }
  };

  const mapFrame   = document.getElementById('mapFrame');
  const mapCity    = document.getElementById('mapCity');
  const mapAddress = document.getElementById('mapAddress');

  document.querySelectorAll('.cmap-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelector('.cmap-tab.active').classList.remove('active');
      this.classList.add('active');
      const data = mapData[this.dataset.city];
      if (!data) return;
      if (mapFrame) mapFrame.src = data.src;
      if (mapCity) mapCity.textContent = data.city;
      if (mapAddress) mapAddress.innerHTML = data.address;
    });
  });
});
