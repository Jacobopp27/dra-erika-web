'use strict';

/* Abanico de la marca: líneas que salen de un punto en la base
   y terminan sobre una circunferencia, como en el logo. */
function drawFans() {
  const NS = 'http://www.w3.org/2000/svg';
  document.querySelectorAll('svg.fan[data-lines]').forEach((svg) => {
    const count = Number(svg.dataset.lines) || 60;
    const animate = svg.hasAttribute('data-draw');
    const r = 100;
    const gap = 14; // grados vacíos a cada lado del punto de origen
    for (let i = 0; i < count; i++) {
      const d = gap + (i * (360 - 2 * gap)) / (count - 1); // ángulo desde el origen
      const phi = ((90 + d) * Math.PI) / 180;
      const x = r * Math.cos(phi);
      const y = -r + r * Math.sin(phi);
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('x1', '0');
      line.setAttribute('y1', '0');
      line.setAttribute('x2', x.toFixed(2));
      line.setAttribute('y2', y.toFixed(2));
      const fromTop = Math.abs(d - 180) / 180; // 0 = vertical, 1 = junto al origen
      line.style.opacity = (0.95 - fromTop * 0.55).toFixed(2);
      if (animate) {
        line.setAttribute('pathLength', '1');
        line.style.setProperty('--delay', `${(0.15 + fromTop * 0.6).toFixed(2)}s`);
      }
      svg.appendChild(line);
    }
  });
}

function initHeader() {
  const top = document.querySelector('.top');
  const btn = document.querySelector('.menu-btn');
  const list = document.getElementById('menu');

  const onScroll = () => top.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!btn || !list) return;
  const close = () => {
    list.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  };
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  list.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* Los videos de YouTube solo se cargan cuando alguien da play. */
function initVideos() {
  document.querySelectorAll('.video__play[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
      iframe.title = btn.getAttribute('aria-label').replace('Reproducir: ', '');
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      btn.replaceWith(iframe);
      iframe.focus();
    });
  });
}

drawFans();
initHeader();
initVideos();
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
