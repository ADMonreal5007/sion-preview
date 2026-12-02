"use strict";
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);nav.classList.toggle('is-open',!open);menu.textContent=open?'☰':'×';});
const dialog = document.querySelector('#gallery-modal');
if (dialog) {
  const image = dialog.querySelector('img'), caption = dialog.querySelector('#gallery-caption');
  const controls = dialog.querySelector('.gallery-controls'), prev = dialog.querySelector('.gallery-prev'), next = dialog.querySelector('.gallery-next'), counter = dialog.querySelector('.gallery-counter');
  let items = [], index = 0;
  function renderPhoto() {
    const item = items[index]; if (!item) return;
    image.src = item.dataset.photo; image.alt = item.querySelector('img')?.alt || '';
    caption.textContent = item.dataset.caption || ''; controls.hidden = items.length < 2;
    prev.disabled = index === 0; next.disabled = index === items.length - 1;
    counter.textContent = `${index + 1} / ${items.length}`;
  }
  document.querySelectorAll('[data-photo]').forEach(el => el.addEventListener('click', () => {
    items = el.dataset.gallery ? [...document.querySelectorAll('[data-photo]')].filter(item => item.dataset.gallery === el.dataset.gallery && !item.hidden) : [el];
    index = items.indexOf(el); renderPhoto(); dialog.showModal(); dialog.querySelector('.close').focus();
  }));
  function move(delta) { if (index + delta < 0 || index + delta >= items.length) return; index += delta; renderPhoto(); }
  prev.addEventListener('click', () => move(-1)); next.addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', e => {if (e.key === 'ArrowLeft') {e.preventDefault();move(-1);} if (e.key === 'ArrowRight') {e.preventDefault();move(1);}});
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
}
const stateFilter = document.querySelector('#state-filter');
if (stateFilter) {
  document.querySelector('.portfolio-filter').hidden = false;
  stateFilter.addEventListener('change', () => {
    let count=0;
    document.querySelectorAll('#completed-grid [data-state]').forEach(card => {card.hidden = stateFilter.value !== 'all' && card.dataset.state !== stateFilter.value; if (!card.hidden) {count++; card.classList.remove('motion-pending');}});
    document.querySelector('#filter-count').textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
  });
}
document.querySelectorAll('[data-video]').forEach(el=>el.addEventListener('click',e=>{if(!['http:','https:'].includes(location.protocol))return;e.preventDefault();const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/'+el.dataset.video+'?autoplay=1';iframe.title=el.getAttribute('aria-label');iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;el.replaceWith(iframe);}));
document.querySelector('#bid-form')?.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#bid-status').textContent='Preview validation passed. No bid request has been sent. Secure submissions will be enabled after hosting and form processing are approved.';});

const bidForm=document.querySelector("#bid-form");if(bidForm){bidForm.querySelectorAll("fieldset").forEach(el=>el.disabled=false);bidForm.querySelector("button[type=submit]").disabled=false;}

// V7: progressive motion enhancement; content remains visible without JS.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  const selectors = [
    '.about > *', '.section-top > *', '.split > *', '.service-grid > .service',
    '.project-grid > .project', '.video-grid > .video-card', '.stats > .stat',
    '.feature-list > div', '.photo-section > .eyebrow', '.photo-section > h2',
    '.photo-section > p', '.text-section > h2', '.text-section > p',
    '.bid-layout > aside', '.bid-layout > form', '.footer-inner > *'
  ];
  // Avoid nested animations, except for separate cards inside a revealed grid.
  const candidates = [...new Set(document.querySelectorAll(selectors.join(',')))];
  const set = new Set(candidates);
  const targets = candidates.filter(el => {
    if (el.matches('.feature-list') || el.matches('.project-grid') || el.matches('.service-grid') || el.matches('.video-grid')) return false;
    let p = el.parentElement;
    while (p && p !== document.body) {
      if (set.has(p) && !p.matches('.feature-list,.project-grid,.service-grid,.video-grid')) return false;
      p = p.parentElement;
    }
    return true;
  });
  const show = (el, immediate = false) => {
    el.classList.remove('motion-pending');
    if (!immediate && !reduce.matches) el.classList.add('motion-enter');
    observer.unobserve(el);
  };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) show(entry.target); });
  }, {rootMargin: '0px 0px 40px 0px', threshold: 0});
  const groups = new Map();
  targets.forEach(el => {
    // Do not hide already-visible content or content above a deep-linked section.
    if (el.getBoundingClientRect().top <= window.innerHeight + 16) return;
    const n = groups.get(el.parentElement) || 0;
    groups.set(el.parentElement, n + 1);
    el.style.setProperty('--motion-delay', `${(n % 3) * 85}ms`);
    el.classList.add('motion-pending');
    observer.observe(el);
    el.addEventListener('focusin', () => show(el, true), {once:true});
  });
  const clear = () => { targets.forEach(el => {el.classList.remove('motion-pending','motion-enter');}); observer.disconnect(); };
  reduce.addEventListener?.('change', e => {if(e.matches) clear();});
  // Browser back/forward cache and print should never leave hidden sections.
  window.addEventListener('pageshow', e => { if(e.persisted) clear(); });
  window.addEventListener('beforeprint', clear);
  const header = document.querySelector('.header');
  if (header) {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden','true');
    sentinel.style.cssText='position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none';
    document.body.append(sentinel);
    const headerObserver = new IntersectionObserver(([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting));
    headerObserver.observe(sentinel);
  }
})();
