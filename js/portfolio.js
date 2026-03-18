/* ══ PORTFOLIO JS ══ */
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.port-item');
  const countEl = document.getElementById('portCount');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelector('.filter-btn.active').classList.remove('active');
      this.classList.add('active');
      const filter = this.dataset.filter;
      let visible = 0;
      items.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('hidden', !match);
        if (match) visible++;
      });
      if (countEl) countEl.textContent = visible;
    });
  });
});
