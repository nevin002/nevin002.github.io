document.getElementById('yr').textContent = new Date().getFullYear();

/* theme: follows the device, remembers the choice */
const root = document.documentElement;
let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
root.dataset.theme = saved || 'light';
document.getElementById('theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
};

/* cursor glow: eased follow, paused when the tab is hidden */
(function () {
  const bg = document.getElementById('bg');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tx = innerWidth * .5, ty = innerHeight * .3, x = tx, y = ty, raf = 0;
  const paint = () => { bg.style.setProperty('--mx', x + 'px'); bg.style.setProperty('--my', y + 'px'); };
  function tick() {
    x += (tx - x) * .08; y += (ty - y) * .08; paint();
    raf = (Math.abs(tx - x) + Math.abs(ty - y) > .5 && !document.hidden) ? requestAnimationFrame(tick) : 0;
  }
  addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY;
    if (still) { x = tx; y = ty; paint(); } else if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  paint();
})();

/* soft reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .1 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
