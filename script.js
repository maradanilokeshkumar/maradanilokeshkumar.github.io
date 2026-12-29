'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const menu = $('#menu');
const nav = $('nav');
const theme = $('#theme');
const years = new Date().getFullYear();
$('#year').textContent = years;

function updateThemeLabel() {
  theme.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
updateThemeLabel();
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('mlk-theme', root.dataset.theme); } catch {}
  updateThemeLabel();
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
function currentSection() {
  const reference = $('header').offsetHeight + 80;
  let active = links.filter(a => $(a.hash).getBoundingClientRect().top <= reference).pop();
  if (window.scrollY + innerHeight >= root.scrollHeight - 3) active = null;
  links.forEach(a => {
    if (a === active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',currentSection,{passive:true});
window.addEventListener('resize',currentSection);
currentSection();

const articles = all('.cases article');
const filters = all('[data-filter]');
const search = $('#search');
const toggle = $('#search-toggle');
let group = 'all';
function filterStudies() {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  filters.forEach(btn => btn.setAttribute('aria-pressed',btn.dataset.filter === group));
  for (const study of articles) {
    study.hidden = (group !== 'all' && study.dataset.group !== group) ||
      !words.every(word => study.textContent.toLowerCase().includes(word));
  }
  const count = articles.filter(a => !a.hidden).length;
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
function showStudy(article) {
  current = article;
  const title = document.createElement('h2');
  title.id = 'case-title';
  title.textContent = article.querySelector('h3').textContent;
  const clone = s => article.querySelector(s).cloneNode(true);
  modal.querySelector('.content').replaceChildren(clone('.meta'),title,clone('.tags'),clone('.detail'));
  $('#next').hidden = articles.filter(a => !a.hidden).length < 2;
  if (!modal.open) modal.showModal();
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
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copied').textContent = 'Email selected. Use your device’s copy command.';
  }
};

// Decorative data paths behind the portrait.
const sequence = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
const still = matchMedia('(prefers-reduced-motion: reduce)');
function drawWaves() {
  const lines = sequence(32,i=>{
    const d = 'M-40 '+(290+i*6)+' C 145 '+(605-i*10)+' 225 '+(65+i*8)+' 439 '+(285+i*5)+' S 720 '+(60+i*7)+' 1060 '+(170+i*6);
    const points = i%6===0 && !still.matches ?
      '<circle fill="#69f5dc" r="2.3"><animateMotion dur="4.6s" repeatCount="1" begin="-'+(i/10)+'s" path="'+d+'"/></circle>' : '';
    return '<path d="'+d+'" stroke="#49dbc7" opacity="'+(i%6 ? .23 : .59)+'" stroke-width="'+(i%6 ? .75 : 1.25)+'"/>'+points;
  });
  const marks = [[190,152],[295,96],[705,123],[817,338],[230,456],[765,487]].map(([x,y])=>
    '<path d="M'+x+' '+y+'h10m-5 -5v10" stroke="#62f5df" opacity=".55"/>').join('');
  $('.waves').innerHTML='<svg viewBox="0 0 1000 600" preserveAspectRatio="none" stroke="none">'+lines+marks+'</svg>';
}
drawWaves();
still.addEventListener('change',drawWaves);

// Original vector illustrations for the four project cards.
function illustration(kind) {
  const paint = 'url(#'+kind+'-glass)';
  const groupAt = (x,y,s,content) => '<g transform="translate('+x+' '+y+') scale('+s+')">'+content+'</g>';
  const database = (x,y,s) => groupAt(x,y,s, sequence(3,i=>groupAt(0,-i*17,1,
    '<path d="M-39 0v13a39 13 0 0 0 78 0V0" fill="'+paint+'"/><ellipse rx="39" ry="13" fill="#102837"/><path d="M-26 16l6 2" stroke-width="2"/>'))+
    '<ellipse cy="-34" rx="39" ry="13" fill="currentColor" opacity=".23"/><ellipse cy="-34" rx="28" ry="8" opacity=".55"/>');
  const chip = (x,y,s) => groupAt(x,y,s,
    '<path d="M-49 0v10l49 25 49-25V0" fill="'+paint+'"/><path d="M-49 0 0-25 49 0 0 25Z" fill="#193248"/><path d="m-35 0 35-17 35 17L0 17Z" fill="currentColor" opacity=".19"/><path d="M0 25v10m-33-11 9 5" />');
  const file = (x,y,s) => groupAt(x,y,s,
    '<path d="M-21 19V-40L8-26 22-6v46Z" fill="'+paint+'"/><path d="M8-26v14l14 6m-34-12 13 7M-12-7 13 5M-12 3l25 12M-12 13 4 21"/>');
  const cable = d => '<path d="'+d+'" stroke-width="7" opacity=".11"/><path d="'+d+'" stroke-width="1.6" opacity=".85"/><path d="'+d+'" stroke="#e7ffff" stroke-width="2" stroke-dasharray="4 39"/>';
  const circuit = sequence(19,i => '<path opacity=".08" d="M'+(i*48-320)+' 0l400 200m-400 0 400-200"/>')+
    sequence(10,i=>'<circle cx="'+(64+i*53)+'" cy="'+(66+(i*47)%118)+'" r="1.8" fill="currentColor" opacity=".62"/>');
  const art = {
    split: cable('M-30 192 131 111H290L386 63H640M290 111 386 159H630')+
      database(168,116,1.06)+chip(286,110,.62)+database(423,66,.78)+database(423,162,.78),
    monitor: cable('M0 156H128L236 102H432L550 161H615')+database(158,142,.82)+
      chip(306,141,1.35)+groupAt(306,92,1,'<rect x="-80" y="-45" width="160" height="92" rx="8" fill="'+paint+'"/><path d="M-80-25H80M-69-35h2m6 0h2m6 0h2"/><path stroke-width="2.7" d="M-65 11H-43l10-14 11 24 14-36L5 31l14-32 8 12h38"/>')+
      groupAt(449,110,1,'<circle r="25" fill="#142646"/><circle r="31" stroke-dasharray="1 4"/><path stroke-width="3" d="M-10 0l7 7L11-8"/>'),
    server:cable('M0 152H101L280 62M280 150 460 60H610M255 164l135 67')+
      chip(291,138,1.7)+chip(291,107,1.7)+chip(291,76,1.7)+
      groupAt(291,75,1,'<path stroke-width="2" d="M-18-1 0-10 18-1M0-10v21"/>')+chip(145,125,.64)+chip(438,74,.64),
    files:cable('M0 160H178L324 87H485L622 155M115 83l115 55h153')+
      chip(164,134,.94)+file(145,104,.95)+file(158,98,.95)+file(171,92,.95)+
      chip(301,101,.66)+database(433,106,1.12)
  };
  return '<svg viewBox="0 0 600 200" aria-hidden="true"><defs><linearGradient id="'+kind+'-glass"><stop stop-color="#0e2133"/><stop offset=".48" stop-color="#1b364a"/><stop offset=".5" stop-color="#102035"/><stop offset="1" stop-color="currentColor" stop-opacity=".34"/></linearGradient></defs>'+circuit+art[kind]+'</svg>';
}
all('.art').forEach(panel=>panel.insertAdjacentHTML('beforeend',illustration(panel.dataset.art)));

// Some browsers open file:// PDFs directly regardless of the download flag.
if (location.protocol === 'file:') {
  const resume = $('[download]');
  resume.removeAttribute('download');
  resume.target = '_blank';
  resume.rel = 'noopener';
  resume.firstChild.textContent = 'View résumé ';
  resume.querySelector('use').setAttribute('href','#i-out');
}
