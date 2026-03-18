/* ══ PROJECT JS ══ */
document.addEventListener('DOMContentLoaded', () => {
  const cont   = document.getElementById('baContainer');
  const after  = document.getElementById('baAfter');
  const divider= document.getElementById('baDivider');
  const handle = document.getElementById('baHandle');
  if (!cont) return;
  let dragging = false;
  function update(x) {
    const r = cont.getBoundingClientRect();
    const p = Math.max(5, Math.min(95, ((x - r.left) / r.width) * 100));
    after.style.width = p + '%';
    divider.style.left = p + '%';
    handle.style.left  = p + '%';
  }
  cont.addEventListener('mousedown', e => { dragging=true; update(e.clientX); });
  cont.addEventListener('touchstart', e => { dragging=true; update(e.touches[0].clientX); }, {passive:true});
  window.addEventListener('mousemove', e => { if(dragging) update(e.clientX); });
  window.addEventListener('touchmove', e => { if(dragging) update(e.touches[0].clientX); }, {passive:true});
  window.addEventListener('mouseup',  () => dragging=false);
  window.addEventListener('touchend', () => dragging=false);

  // Hero bg
  document.querySelector('.proj-hero-bg')?.classList.add('loaded');
});
