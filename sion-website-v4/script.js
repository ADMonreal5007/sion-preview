'use strict';
const industries=[['Commercial','Retail, offices and other commercial spaces designed around how your business operates.'],['Aviation','Metal building options for hangars and aviation-related facilities.'],['Religious','Flexible building spaces for worship and community activities.'],['Industrial','Practical steel building solutions for production, warehousing and industrial operations.'],['Institutional','Metal building options for organizations and public-facing facilities.'],['Agricultural','Buildings for agricultural storage, equipment and working operations.']];
const industryList=document.querySelector('#industry-list');
industries.forEach(([name,description],i)=>{const el=document.createElement('div');el.className='industry-item';el.innerHTML=`<button type="button" aria-expanded="false" aria-controls="industry-${i}"><span class="index">0${i+1}</span><strong>${name}</strong><span class="plus" aria-hidden="true">+</span></button><p id="industry-${i}" hidden>${description}</p>`;industryList.append(el);const b=el.querySelector('button'),p=el.querySelector('p');b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';industryList.querySelectorAll('button').forEach(other=>{other.setAttribute('aria-expanded','false');other.querySelector('.plus').textContent='+';document.getElementById(other.getAttribute('aria-controls')).hidden=true});if(!open){b.setAttribute('aria-expanded','true');b.querySelector('.plus').textContent='−';p.hidden=false}})});
const projects=[['Steel framework','construction'],['Interior steel structure','construction'],['Red metal building','completed'],['Metal building exterior','completed'],['Multi-bay metal building','completed']];
const gallery=document.getElementById('project-grid'),dialog=document.getElementById('lightbox');
projects.forEach(([title,type],i)=>{const url=`assets/project-${i+1}.webp`;const el=document.createElement('button');el.type='button';el.className='project';el.dataset.type=type;el.innerHTML=`<div class="project-image" style="--photo:url('${url}')"><img src="${url}" alt="${title}" loading="lazy"><span class="zoom" aria-hidden="true">↗</span></div><div class="project-info"><strong>${title}</strong><small>${type==='construction'?'In progress':'Completed'}</small></div>`;gallery.append(el);el.addEventListener('click',()=>{document.getElementById('lightbox-image').src=url;document.getElementById('lightbox-image').alt=title;document.getElementById('lightbox-caption').textContent=title+' — original site preview';dialog.showModal()})});
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});let count=0;gallery.querySelectorAll('.project').forEach(el=>{el.hidden=b.dataset.filter!=='all'&&el.dataset.type!==b.dataset.filter;if(!el.hidden)count++});document.querySelector('.gallery-count').textContent=String(count).padStart(2,'0')+' IMAGES'}));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav-links');const closeMenu=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')};menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('#service-select').value=a.dataset.service}));

if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e))}document.querySelector('#year').textContent=new Date().getFullYear();

// A local file cannot supply the HTTP referrer YouTube requires. Keep direct links there.
// On HTTP(S), insert the privacy-enhanced player only after the visitor requests playback.
const hostedVideoPreview = /^https?:$/.test(window.location.protocol);
document.querySelectorAll('.video-poster').forEach(poster=>{
  const image=poster.querySelector('img');
  const hideBrokenImage=()=>{image.hidden=true;image.style.display='none'};
  image.addEventListener('error',hideBrokenImage);
  if(image.complete&&!image.naturalWidth)hideBrokenImage();
  if(!hostedVideoPreview)return;
  poster.querySelector('.video-poster-label').textContent='Play testimonial';
  poster.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
    event.preventDefault();
    const player=document.createElement('iframe');
    player.title=poster.dataset.videoTitle;
    player.referrerPolicy='strict-origin-when-cross-origin';
    player.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.allowFullscreen=true;
    const params=new URLSearchParams({autoplay:'1',rel:'0'});
    if(poster.dataset.start)params.set('start',poster.dataset.start);
    player.src='https://www.youtube-nocookie.com/embed/'+poster.dataset.videoId+'?'+params;
    poster.replaceWith(player);
    player.focus();
  });
});
