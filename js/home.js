/* ══ HOME PAGE JS ══ */
document.addEventListener('DOMContentLoaded', () => {
  // Testimonials slider
  const track = document.getElementById('testiTrack');
  if (track) {
    const cards = track.querySelectorAll('.testi-card');
    let idx = 0;
    const maxIdx = cards.length - (window.innerWidth > 768 ? 2 : 1);
    function slide(dir) {
      idx = Math.max(0, Math.min(idx + dir, maxIdx));
      track.style.transform = `translateX(-${idx * (cards[0].offsetWidth + 22)}px)`;
    }
    document.getElementById('testiPrev')?.addEventListener('click', () => slide(-1));
    document.getElementById('testiNext')?.addEventListener('click', () => slide(1));
    setInterval(() => slide(idx >= maxIdx ? -maxIdx : 1), 5200);
  }
});
