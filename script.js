'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const menu = $('#menu');
const nav = $('nav');
const theme = $('#theme');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const ease = 'cubic-bezier(.2,.75,.25,1)';
function play(node, frames, duration=350, delay=0) {
  if (still.matches || !node.animate) return;
  node.animate(frames,{duration,delay,easing:ease,fill:'backwards'});
}
function reveal(node, delay=0) {
  play(node,[{opacity:.05,translate:'0 15px'}, {opacity:1,translate:'0 0'}],480,delay);
}
const years = new Date().getFullYear();
$('#year').textContent = years;

function updateThemeLabel() {
  $('meta[name=theme-color]').content = root.dataset.theme === 'dark' ? '#191a1b' : '#fbf9f5';
  theme.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeLabel();
theme.onclick = () => {
  if(!still.matches) {
    root.classList.add('switching');
    clearTimeout(theme.timer);
    theme.timer = setTimeout(()=>root.classList.remove('switching'),400);
  }
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('mlk-theme', root.dataset.theme); } catch {}
  updateThemeLabel();
  play(theme.querySelector(root.dataset.theme==='dark' ? '.sun' : '.moon'),
       [{rotate:'-85deg',scale:'.7'}, {rotate:'0deg',scale:'1'}]);
};
function setMenu(open) {
  menu.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
  menu.querySelector('use').setAttribute('href',open ? '#i-close' : '#i-menu');
}
menu.onclick = () => {
  setMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
};
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('focusin', e => { if (!e.target.closest('header')) setMenu(false); });
const links = all('nav a');
const progress = $('.progress');
function currentSection() {
  const reference = $('header').offsetHeight + 80;
  const end = Math.max(root.scrollHeight - innerHeight,1);
  progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0,scrollY / end)) + ')';
  let active = links.filter(a => $(a.hash).getBoundingClientRect().top <= reference).pop();
  if (window.scrollY + innerHeight >= root.scrollHeight - 3) active = null;
  links.forEach(a => {
    if (a === active && !a.hasAttribute('aria-current')) a.setAttribute('aria-current','location');
    else if (a !== active) a.removeAttribute('aria-current');
  });
}
let queued = false;
window.addEventListener('scroll',()=>{
  if (queued) return;
  queued = true;
  requestAnimationFrame(()=>{currentSection();queued=false;});
},{passive:true});
window.addEventListener('resize',currentSection);
if ('ResizeObserver' in window) new ResizeObserver(currentSection).observe(document.body);
currentSection();

const articles = all('.cases article');
const filters = all('[data-filter]');
const search = $('#search');
const toggle = $('#search-toggle');
let group = 'all';
function filterStudies() {
  const before = new Map(articles.filter(a=>!a.hidden).map(a=>[a,a.getBoundingClientRect()]));
  const words = search.value.toLowerCase().trim().split(/\s+/);
  filters.forEach(btn => btn.setAttribute('aria-pressed',btn.dataset.filter === group));
  for (const study of articles) {
    study.hidden = (group !== 'all' && study.dataset.group !== group) ||
      !words.every(word => study.textContent.toLowerCase().includes(word));
  }
  const visible = articles.filter(a => !a.hidden);
  visible.forEach((card,i)=>{
    const old = before.get(card);
    if (!old) { reveal(card,i*45); return; }
    const box = card.getBoundingClientRect();
    if (box.left !== old.left || box.top !== old.top) {
      const dx = Math.sign(old.left-box.left)*20, dy = Math.sign(old.top-box.top)*16;
      play(card,[{translate:dx+'px '+dy+'px',opacity:.48},{translate:'0 0',opacity:1}],295);
    }
  });
  currentSection();
  const count = visible.length;
  $('#results').textContent = count + (count === 1 ? ' case study' : ' case studies');
  $('#empty').hidden = count > 0;
}
function openSearch(open) {
  toggle.setAttribute('aria-expanded',open);
  $('#search-box').hidden = !open;
  if (open) search.focus();
  else { search.value = ''; filterStudies(); toggle.focus(); }
}
filters.forEach(btn => btn.onclick = () => { group = btn.dataset.filter; filterStudies(); });
search.oninput = filterStudies;
toggle.onclick = () => openSearch($('#search-box').hidden);
$('#empty button').onclick = () => { group = 'all'; openSearch(false); filters[0].focus(); };
document.addEventListener('keydown',e => {
  if (e.key !== 'Escape' || $('#case').open) return;
  if (nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  else if (!$('#search-box').hidden) openSearch(false);
});

// Native details give visitors access to every study even without JavaScript.
const modal = $('#case');
let current;

// Keep the source-to-target labels in reading order, with an optional explanation at each step.
function prepareFlow() {
  const list = modal.querySelector('.flow');
  if (!list) return;
  const note = document.createElement('p');
  note.className = 'flow-note';
  note.setAttribute('aria-live','polite');
  list.after(note);
  const steps = [...list.children].map((li,i)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = li.textContent;
    button.onclick = () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      select(i);
      play(note,[{opacity:.2,translate:'0 5px'},{opacity:1,translate:'0 0'}],250);
    };
    li.replaceChildren(button);
    return button;
  });
  function select(index) {
    steps.forEach((button,i)=>button.setAttribute('aria-pressed',i===index));
    note.textContent = steps[index].parentElement.dataset.note;
  }
  select(0);
}
function showStudy(article) {
  current = article;
  const title = document.createElement('h2');
  title.id = 'case-title';
  title.textContent = article.querySelector('h3').textContent;
  const clone = s => article.querySelector(s).cloneNode(true);
  modal.querySelector('.content').replaceChildren(clone('.meta'),title,clone('.tags'),clone('.detail'));
  $('#next').hidden = articles.filter(a => !a.hidden).length < 2;
  prepareFlow();
  if (modal.open) {
    play(modal.querySelector('.content'),[{opacity:.1, translate:'16px 0'},{opacity:1,translate:'0 0'}],290);
  } else modal.showModal();
  all('dialog .flow li').forEach((li,i)=>reveal(li,90+i*65));
  modal.scrollTop = 0;
  modal.querySelector('[autofocus]').focus({preventScroll:true});
  if (modal.querySelector('.example tbody')) renderExample(true);
}
function closeStudy() {
  if (history.state?.openedHere) history.back();
  else {
    history.replaceState(null,'','#projects');
    modal.close();
    $('#projects').scrollIntoView();
  }
}
function syncHash() {
  const selected = articles.find(a => '#' + a.id === location.hash);
  if (selected) showStudy(selected);
  else if (modal.open) modal.close();
  if (location.hash === '#ai') $('#ai').open = true;
}
if (typeof modal.showModal === 'function') {
  root.classList.add('enhanced');
  for (const article of articles) {
    const summary = article.querySelector('summary');
    summary.setAttribute('aria-label','Read case study — ' + article.querySelector('h3').textContent);
    summary.setAttribute('aria-haspopup','dialog');
    summary.onclick = e => {
      e.preventDefault();
      history.pushState({openedHere:true},'', '#' + article.id);
      showStudy(article);
    };
  }
  $('#next').onclick = () => {
    const visible = articles.filter(a => !a.hidden);
    const next = visible[(visible.indexOf(current) + 1) % visible.length];
    history.replaceState(history.state,'','#' + next.id);
    showStudy(next);
  };
  modal.oncancel = e => {e.preventDefault(); closeStudy();};
  modal.querySelector('[autofocus]').onclick = closeStudy;
  modal.addEventListener('click',e => {
    if (e.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) closeStudy();
  });
  window.addEventListener('hashchange',syncHash);
  syncHash();
}

// Only synthetic rows. No SQL engine or external service is used.
function renderExample(swap) {
  const body = modal.querySelector('tbody');
  const previous = [...body.rows].map(row=>row.cells[2].textContent);
  body.replaceChildren();
  let errors = 0;
  const expected = ['A','A','B','B'];
  const actual = swap ? ['A','B','A','B'] : expected;
  expected.forEach((side,index) => {
    const row = body.insertRow();
    const wrong = side !== actual[index];
    if (wrong) errors++;
    ['Item ' + (index+1),side,actual[index],wrong?'Mismatch':'Match'].forEach(text => row.insertCell().textContent = text);
    if (wrong) row.lastChild.className = 'mismatch';
    if (previous.length && previous[index] !== actual[index]) {
      play(row.cells[2],[{opacity:0,translate:'0 '+(index===1 ? '15px':'-15px')},{opacity:1,translate:'0 0'}]);
      play(row.lastChild,[{opacity:0},{opacity:1}],320,110);
    }
  });
  modal.querySelector('.verdict').textContent = 'Both sides have two items. ' + (errors ? errors + ' items are on the wrong side.' : 'All assignments match.');
  all('dialog [data-swap]').forEach(btn => {
    btn.setAttribute('aria-pressed',btn.dataset.swap === String(swap));
    btn.onclick = () => renderExample(btn.dataset.swap === 'true');
  });
}
$('#copy').onclick = async () => {
  const address = $('#email');
  try {
    await navigator.clipboard.writeText(address.textContent);
    $('#copied').textContent = 'Email address copied.';
    const icon = $('#copy use');
    icon.setAttribute('href','#i-check');
    play($('#copy svg'),[{scale:'.7'},{scale:'1.2'},{scale:'1'}]);
    clearTimeout(icon.timer);
    icon.timer=setTimeout(()=>{icon.setAttribute('href','#i-copy');$('#copied').textContent='';},2600);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copied').textContent = 'Email selected. Use your device’s copy command.';
  }
};

// Keep the caption in the same time zone as the location shown.
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Mexico_City', hour: 'numeric', minute: '2-digit'
});
function localTime() {
  const now = new Date();
  const label = $('#local-time');
  label.dateTime = now.toISOString();
  label.textContent = clock.format(now);
  setTimeout(localTime, 60000 - now.getTime() % 60000);
}
localTime();
still.addEventListener('change',()=>{
  if(still.matches && document.getAnimations) document.getAnimations().forEach(animation=>animation.cancel());
});

// Some browsers open file:// PDFs directly regardless of the download flag.
if (location.protocol === 'file:') {
  const resume = $('[download]');
  resume.removeAttribute('download');
  resume.target = '_blank';
  resume.rel = 'noopener';
  resume.firstChild.textContent = 'View résumé ';
  resume.querySelector('use').setAttribute('href','#i-out');
}

// Let content render normally. The observer adds one short entrance as each block comes into view.
if ('IntersectionObserver' in window) {
  const entrances = new IntersectionObserver(entries=>{
    const groups = new Map();
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      entrances.unobserve(target);
      if (still.matches || target.contains(document.activeElement)) continue;
      const parent = target.parentNode;
      const order = groups.get(parent) || 0;
      groups.set(parent,order+1);
      target.classList.add('arrived');
      reveal(target,Math.min(3,order)*68);
    }
  },{threshold:0.04});
  all('.section-head, .cases article, #skills h2, .matrix > div, .columns > div, .timeline li, .certs li')
    .forEach(node=>entrances.observe(node));
}
