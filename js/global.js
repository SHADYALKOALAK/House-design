/* ══════════════════════════════════════════════════
   MAISON DESIGN STUDIO — Global JavaScript
   ══════════════════════════════════════════════════ */

function initLoader() {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('loaderBar');
  const num    = document.getElementById('loaderNum');
  if (!loader) return;
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 20;
    if (p >= 100) { p = 100; clearInterval(iv); }
    if (bar) bar.style.width = p + '%';
    if (num) num.textContent  = Math.floor(p) + '%';
    if (p >= 100) setTimeout(() => {
      loader.classList.add('hidden');
      document.querySelectorAll('.page-hero-bg, #heroBg').forEach(el => el.classList.add('loaded'));
    }, 280);
  }, 100);
}

function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; });
  (function anim() {
    cursor.style.left=mx+'px'; cursor.style.top=my+'px';
    rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    requestAnimationFrame(anim);
  })();
  document.querySelectorAll('a,button,.card,.portfolio-item,.service-card,.hs-card,.blog-card,input,select,textarea').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

function initHeader() {
  const h = document.getElementById('mainHeader');
  if (!h) return;
  const upd = () => h.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', upd, {passive:true}); upd();
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, .mobile-nav a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('/').pop();
    if (href === path || (path === 'index.html' && href === 'index.html')) a.classList.add('active');
  });
}

function initMobileNav() {
  const toggle = document.getElementById('menuToggle');
  const nav    = document.getElementById('mobileNav');
  const close  = document.getElementById('mobileClose');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => nav.classList.add('open'));
  close?.addEventListener('click', () => nav.classList.remove('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

function initMarquee(el, items) {
  if (!el) return;
  const d = [...items,...items,...items,...items];
  el.innerHTML = d.map(t => `<span>${t}<span class="marquee-dot"></span></span>`).join('');
}

function initReveal() {
  const els = document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseFloat(e.target.style.transitionDelay||0)*1000;
        setTimeout(() => e.target.classList.add('visible'), delay);
        obs.unobserve(e.target);
      }
    });
  }, {threshold:.1});
  els.forEach(el => obs.observe(el));
}

function initParallax() {
  const bg = document.querySelector('.page-hero-bg, #heroBg');
  if (!bg) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight*1.5)
      bg.style.transform=`scale(1) translateY(${window.scrollY*.28}px)`;
  }, {passive:true});
}

let _audioCtx;
function playTick() {
  try {
    if (!_audioCtx) _audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    const o=_audioCtx.createOscillator(), g=_audioCtx.createGain();
    o.connect(g); g.connect(_audioCtx.destination);
    o.frequency.value=1100; o.type='sine';
    g.gain.setValueAtTime(.035,_audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001,_audioCtx.currentTime+.07);
    o.start(_audioCtx.currentTime); o.stop(_audioCtx.currentTime+.07);
  } catch(e){}
}
function initSounds() {
  document.querySelectorAll('.btn-primary,.btn-outline,.nav-cta,.form-submit,.filter-btn').forEach(el=>{
    el.addEventListener('click', playTick);
  });
}

/* ── ROOT-LEVEL LINKS (index.html) ── */
function renderHeader(c) {
  if(!c) return;
  c.innerHTML=`
  <a href="index.html" class="logo"><span class="logo-mark"></span>Maison</a>
  <nav>
    <a href="pages/about.html">About</a>
    <a href="pages/services.html">Services</a>
    <a href="pages/portfolio.html">Portfolio</a>
    <a href="pages/blog.html">Journal</a>
    <a href="pages/contact.html">Contact</a>
    <a href="pages/contact.html" class="nav-cta">Book Consultation</a>
  </nav>
  <button class="menu-toggle" id="menuToggle" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>`;
}
function renderMobileNav(c) {
  if(!c) return;
  c.innerHTML=`
  <button class="mobile-close" id="mobileClose">✕</button>
  <a href="index.html">Home</a>
  <a href="pages/about.html">About</a>
  <a href="pages/services.html">Services</a>
  <a href="pages/portfolio.html">Portfolio</a>
  <a href="pages/blog.html">Journal</a>
  <a href="pages/contact.html">Contact</a>`;
}
function renderFooter(c) {
  if(!c) return;
  c.innerHTML=`
  <div class="footer-top">
    <div>
      <div class="footer-logo-wrap"><span class="logo-mark"></span><span class="footer-logo-text">Maison</span></div>
      <p class="footer-tagline">"Spaces that honour<br>the art of living."</p>
      <div class="footer-social">
        <a href="#" class="social-btn"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
        <a href="#" class="social-btn"><svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v2a6 6 0 0 1 2-2z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
      </div>
    </div>
    <div class="footer-col"><h4>Services</h4><ul>
      <li><a href="pages/services.html">Interior Design</a></li>
      <li><a href="pages/services.html">Architecture</a></li>
      <li><a href="pages/services.html">Furniture Styling</a></li>
      <li><a href="pages/services.html">Renovation</a></li>
    </ul></div>
    <div class="footer-col"><h4>Studio</h4><ul>
      <li><a href="pages/about.html">About Us</a></li>
      <li><a href="pages/portfolio.html">Portfolio</a></li>
      <li><a href="pages/blog.html">Journal</a></li>
      <li><a href="pages/contact.html">Contact</a></li>
    </ul></div>
    <div class="footer-col"><h4>Connect</h4><ul>
      <li><a href="#">Dubai Studio</a></li>
      <li><a href="#">Muscat Office</a></li>
      <li><a href="#">hello@maisondesign.studio</a></li>
    </ul></div>
  </div>
  <div class="footer-bottom">
    <div class="footer-copy">© 2025 Maison Design Studio. All rights reserved.</div>
    <div class="footer-legal"><a href="#">Privacy</a><a href="#">Terms</a></div>
  </div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader(document.getElementById('mainHeader'));
  renderMobileNav(document.getElementById('mobileNav'));
  renderFooter(document.getElementById('mainFooter'));
  initLoader(); initCursor(); initHeader(); initMobileNav();
  initReveal(); initParallax(); initSounds();
  initMarquee(document.getElementById('marqueeInner'),
    ['Interior Design','Architecture','Furniture Styling','Space Planning','Full Renovation','Luxury Living','Bespoke Interiors']);
});
