const root = document.documentElement;
const zones = [...document.querySelectorAll('.build-zone')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const updateProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  root.style.setProperty('--scroll', max > 0 ? scrollY / max : 0);
};
addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const targetSelector = [
  ':scope > .section-label',
  ':scope > .section-heading',
  ':scope > .manifest-grid',
  '.project',
  '.timeline-item',
  ':scope > .academic-layout',
  '.award-list article',
  ':scope > .impact-grid'
].join(',');

const swarm = document.querySelector('.cursor-swarm');
const colors = ['#c7ff39', '#60e7ff', '#a98bff', '#ff9f66', '#6df0ad', '#ff77b7'];
const cursorCount = innerWidth < 720 ? 3 : 6;
const cursors = reducedMotion ? [] : Array.from({ length: cursorCount }, (_, index) => {
  const cursor = document.createElement('div');
  cursor.className = 'agent-cursor';
  cursor.style.setProperty('--agent', colors[index]);
  cursor.innerHTML = '<div class="cursor-tip"></div><div class="grab-point"></div>';
  swarm.appendChild(cursor);
  return cursor;
});

const moveCursor = (cursor, start, end, delay, duration) => {
  cursor.getAnimations().forEach(animation => animation.cancel());
  cursor.animate([
    { opacity: 0, transform: `translate3d(${start.x}px,${start.y}px,0) rotate(-7deg)`, offset: 0 },
    { opacity: 1, transform: `translate3d(${start.x}px,${start.y}px,0) rotate(-7deg)`, offset: .08 },
    { opacity: 1, transform: `translate3d(${end.x}px,${end.y}px,0) rotate(0deg)`, offset: .82 },
    { opacity: 1, transform: `translate3d(${end.x + 8}px,${end.y - 4}px,0) rotate(8deg)`, offset: .9 },
    { opacity: 0, transform: `translate3d(${end.x + 24}px,${end.y - 18}px,0) rotate(12deg)`, offset: 1 }
  ], { duration: duration + 260, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
};

const buildZone = zone => {
  if (zone.dataset.built === 'true') return;
  zone.dataset.built = 'true';

  if (reducedMotion || zone.classList.contains('hero')) {
    zone.classList.add('is-built');
    return;
  }

  const targets = [...zone.querySelectorAll(targetSelector)];
  if (!targets.length) {
    zone.classList.add('is-built');
    return;
  }

  targets.forEach((target, index) => {
    const cursorIndex = index % cursors.length;
    const wave = Math.floor(index / cursors.length);
    const delay = wave * 900 + cursorIndex * 115;
    const duration = 720 + (index % 3) * 80;
    const fromLeft = index % 2 === 0;
    const distance = Math.min(innerWidth * .48, 620);
    const x = fromLeft ? -distance : distance;
    const tilt = fromLeft ? -2.5 : 2.5;
    const rect = target.getBoundingClientRect();
    const destination = {
      x: Math.max(8, Math.min(innerWidth - 25, fromLeft ? rect.left + 12 : rect.right - 18)),
      y: Math.max(85, Math.min(innerHeight - 35, rect.top + Math.min(rect.height * .34, 82)))
    };
    const start = { x: fromLeft ? -45 : innerWidth + 28, y: destination.y + 30 };

    target.animate([
      { opacity: .05, filter: 'blur(8px)', transform: `translate3d(${x}px,30px,0) rotate(${tilt}deg)` },
      { opacity: .88, filter: 'blur(0)', transform: `translate3d(${fromLeft ? 12 : -12}px,0,0) rotate(${tilt * .15}deg)`, offset: .86 },
      { opacity: 1, filter: 'blur(0)', transform: 'translate3d(0,0,0) rotate(0)' }
    ], { duration, delay, easing: 'cubic-bezier(.16,.84,.26,1)', fill: 'both' });

    moveCursor(cursors[cursorIndex], start, destination, delay, duration);
  });

  const total = Math.ceil(targets.length / cursors.length) * 900 + 450;
  setTimeout(() => zone.classList.add('is-built'), total);
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      buildZone(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12, rootMargin: '0px 0px -10% 0px' });

zones.forEach(zone => observer.observe(zone));
buildZone(document.querySelector('.hero'));

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
  const target = document.querySelector(link.getAttribute('href'));
  if (target?.classList.contains('build-zone')) buildZone(target);
}));
