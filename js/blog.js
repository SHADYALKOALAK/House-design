/* ══ BLOG JS ══ */
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.blog-card');
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelector('.filter-btn.active').classList.remove('active');
      this.classList.add('active');
      const f = this.dataset.filter;
      cards.forEach(c => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
    });
  });
});
