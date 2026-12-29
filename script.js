'use strict';

/* =====================================================================
   1. CONTENT YOU CAN EDIT
   ===================================================================== */

/* Roles shown in the career graph, newest first. Dates are 'YYYY-MM'.
   Leave end as '' for your current role. Keep in step with the
   Experience section in index.html. */
const ROLES = [
  { title: 'IT Analyst', city: 'Mexico City', start: '2024-08', end: '' },
  { title: 'Lead System Engineer', city: 'Mexico City', start: '2022-05', end: '2024-07' },
  { title: 'Software Engineer', city: 'Hyderabad', start: '2020-02', end: '2022-04' }
];

/* Projects. To add one, copy a { ... } block, change the text and save.

   Required: id (lowercase-with-dashes, unique), title, category, summary, stack.
   Optional: leave any of these out and that heading is not shown.
     domain        text   Industry
     period        text   When, such as '2022 to 2023'
     overview      text   Project overview
     problem       text   Business problem
     objectives    list   Project objectives
     role          list   My part
     team          text   Team and individual work
     flow          list   Diagram steps: ['Label', 'Short note']
     approach      list   Implementation approach
     challenges    list   Challenges faced
     solutions     list   Solutions implemented
     results       list   Results and benefits
     learnings     list   Key learnings
     images        list   { src: 'assets/images/projects/x.png', alt: '...' }
     github, demo  link   Full https:// address
     note          text   Small print at the end

   Filter buttons are created from the category names you use. */
const PRIVATE_NOTE = 'Client names, internal system names, code and data are private, so they are not included here.';
const BANKING = 'Banking and financial services';

const PROJECTS = [
  {
    id: 'data-separation',
    title: 'Large-scale data separation',
    category: 'Data separation',
    period: '2024',
    domain: BANKING,
    summary: 'I led pre-validation testing for one platform while shared Teradata data was divided between two organizations by a fixed date.',
    overview: 'Two organizations shared the same data and had to be separated by a legal deadline. I led the pre-validation testing for one of the platforms involved.',
    problem: 'Shared data and Teradata tables had to be segregated under the program’s separation guidelines, with every record ending up on the correct side.',
    role: [
      'Planned the pre-validation testing for the platform, set its strategy and led its execution.',
      'Worked on segregating the platform’s Teradata tables.',
      'Created report scripts that emailed the execution results.',
      'Handled change deployments.'
    ],
    team: 'This was a large team effort across many systems. I led the validation work for one platform.',
    flow: [['Shared data', 'Combined tables'], ['Segregate', 'By the guidelines'], ['Validate', 'Counts and details'], ['Report', 'Results by email'], ['Separate flow', 'Dedicated data']],
    stack: ['Teradata', 'Data validation', 'Leading validation', 'Ab Initio GDE', 'Autosys', 'NDM file transfer', 'Bitbucket', 'Jenkins', 'ALM', 'ServiceNow', 'Change management'],
    challenges: ['Validating the data on both sides: record counts and details had to match for each organization’s customers.'],
    solutions: ['We checked counts and details as a team and kept backup options ready for immediate use.'],
    results: ['The separation was completed on the legal date, with only very minor issues.'],
    learnings: ['Managing time at every stage, holding timely review meetings, leading under pressure and adapting when plans change suddenly.'],
    note: PRIVATE_NOTE
  },
  {
    id: 'etl-support',
    title: 'L3 support and process stabilization',
    category: 'Production support',
    period: '2025 to present',
    domain: BANKING,
    summary: 'L3 support for a banking ETL platform, alongside guiding smaller reconciliation and automation projects.',
    overview: 'Raw data arrives from source systems, is transformed to business requirements and is loaded into Teradata. I support that process in production and guide smaller projects alongside it.',
    role: [
      'Monitor scheduled jobs in Autosys.',
      'Write KSH scripts on Linux for file monitoring and alerts.',
      'Configure NDM nodes for sending and receiving files.',
      'Guide smaller projects at the same time, including Teradata reconciliation using control figures and tracking automation.'
    ],
    team: 'I work in a team of 6.',
    flow: [['Monitor', 'Autosys jobs'], ['Fix', 'Minor errors'], ['Deploy', 'Planned changes'], ['Stable process', 'No new incidents']],
    stack: ['L3 support', 'Autosys', 'KSH scripts', 'Linux', 'NDM file transfer', 'Teradata', 'Ab Initio GDE', 'Guiding projects', 'Git', 'GitHub', 'Harness', 'ALM', 'ServiceNow'],
    challenges: ['Validating data so that record counts and details match.'],
    solutions: ['Fixing minor errors, monitoring continuously and deploying changes until the process was stable.'],
    results: ['No new incidents since the process stabilized.'],
    learnings: ['Handling several projects at the same time.'],
    note: PRIVATE_NOTE
  },
  {
    id: 'platform-upgrades',
    title: 'Offer management platform upgrades',
    category: 'Platform upgrades',
    period: '2022 to 2023',
    domain: BANKING,
    summary: 'Linux, database and application server upgrades for a platform that helps a bank make offers to its customers.',
    overview: 'Business users set rules on this platform, view the matching data and use it to make offers to customers. I looked after the servers and software it runs on.',
    role: [
      'Installed and upgraded Teradata, Java, Ab Initio and Linux kernel versions on Linux servers.',
      'Deployed WAR files using IBM WebSphere.',
      'Configured NDM nodes and ran configuration updates using playbooks.',
      'Set up release configuration for Ab Initio, Oracle and Teradata.',
      'Monitored jobs and uploaded test cases to ALM.'
    ],
    team: 'I worked in a team of 30, focused mostly on configuration updates, installations and upgrades.',
    flow: [['Source data', 'Legacy systems'], ['Platform', 'Receives data'], ['Business rules', 'Set by users'], ['Offers', 'For customers']],
    stack: ['Linux', 'Apache Tomcat', 'IBM WebSphere', 'Teradata', 'Ab Initio GDE', 'Express>IT (BRE)', 'NDM file transfer', 'Bitbucket', 'Jenkins', 'ALM', 'Autosys', 'ServiceNow'],
    challenges: ['The platform’s job control center ran on Tomcat servers, which became difficult to maintain.'],
    solutions: ['Continuous monitoring, regular Tomcat upgrades and moving the other packages to their latest versions.'],
    results: ['Processes ran without interruption on the upgraded versions.'],
    learnings: ['Working with Linux configuration the way an administrator does, writing process documents and using QA test metrics.'],
    note: PRIVATE_NOTE
  },
  {
    id: 'data-platform-support',
    title: 'Central data platform support',
    category: 'Production support',
    period: '2020 to 2022',
    domain: BANKING,
    summary: 'My first project: L3 support for the platform that turns raw banking data into tables and files the business can use.',
    overview: 'Legacy systems send raw data to a central platform, where Ab Initio transforms it as business users request. The result is loaded into Teradata tables or sent on as files.',
    objectives: ['Load data as the business requires, without errors or mismatches.'],
    role: [
      'Monitored scheduled jobs in Autosys.',
      'Created KSH scripts on Linux for file monitoring and alerts.',
      'Configured NDM nodes for sending and receiving files.'
    ],
    team: 'I worked in a team of 8.',
    flow: [['Source data', 'Legacy systems'], ['Transfer', 'NDM nodes'], ['Transform', 'Ab Initio'], ['Deliver', 'Teradata or files']],
    stack: ['L3 support', 'Autosys', 'KSH scripts', 'Linux', 'NDM file transfer', 'Teradata', 'Ab Initio GDE', 'Tectia', 'ServiceNow'],
    challenges: ['Some transformations were very large and needed several stages of conversion.'],
    solutions: ['The team used the platform’s own framework to handle these larger transformations.'],
    learnings: ['Project guidelines and deadlines, how changes are implemented, how Autosys works and how to write KSH scripts.'],
    note: PRIVATE_NOTE
  }
];

/* =====================================================================
   2. HELPERS
   ===================================================================== */

const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Create an element: el('p', { className: 'x' }, 'text', childNode) */
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

/* Run each feature separately, so a fault in one never breaks the others. */
function start(name, fn) {
  try { fn(); } catch (error) { console.error('Portfolio: ' + name + ' did not start.', error); }
}

/* =====================================================================
   3. THEME, MENU AND NAVIGATION
   ===================================================================== */

function initTheme() {
  const button = $('theme');
  const label = () => button.setAttribute('aria-label',
    root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* storage blocked */ }
    label();
  });
  label();
}

function initMenu() {
  const nav = $('nav');
  const button = $('menu');
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    $('menu-icon').setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  const isOpen = () => nav.classList.contains('open');
  button.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('#site-header')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setOpen(false); button.focus(); }
  });
}

/* Mark the section being read in the navigation bar. */
function initActiveSection() {
  const links = [...document.querySelectorAll('.nav a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * 0.35;
    const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
    let current = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) current = i; });
    if (atEnd) current = sections.length - 1;
    links.forEach((a, i) => {
      if (i === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* Fade blocks in once as they scroll into view. */
function initReveal() {
  const blocks = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    blocks.forEach((b) => b.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  blocks.forEach((b) => observer.observe(b));
}

/* Keep the year and the years of experience correct without editing. */
function initDates() {
  const now = new Date();
  $('year').textContent = now.getFullYear();
  const [y, m] = $('years').dataset.since.split('-').map(Number);
  const months = (now.getFullYear() - y) * 12 + now.getMonth() + 1 - m;
  $('years').textContent = Math.floor(months / 12) + '+';
}

/* =====================================================================
   4. CAREER GRAPH
   Each step really transforms the output of the step before it.
   ===================================================================== */

function initGraph() {
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  const thisMonth = now.getFullYear() * 12 + now.getMonth();
  const toMonth = (s) => {
    if (!s) return thisMonth;
    const [y, m] = s.split('-').map(Number);
    return y * 12 + m - 1;
  };
  const show = (m) => MONTHS[m % 12] + ' ' + Math.floor(m / 12);
  const until = (r) => (r.open ? 'Present' : show(r.to));
  const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');
  const span = (n) => [
    Math.floor(n / 12) && plural(Math.floor(n / 12), 'year'),
    n % 12 && plural(n % 12, 'month')
  ].filter(Boolean).join(' ');

  const reformatted = ROLES.map((r) => (
    { title: r.title, city: r.city, from: toMonth(r.start), to: toMonth(r.end), open: !r.end }));
  const sorted = [...reformatted].sort((a, b) => a.city.localeCompare(b.city) || a.from - b.from);
  const rolled = [];
  sorted.forEach((r) => {
    const last = rolled[rolled.length - 1];
    if (last && last.city === r.city) {
      last.to = Math.max(last.to, r.to);
      last.open = last.open || r.open;
      last.roles += 1;
    } else {
      rolled.push({ city: r.city, from: r.from, to: r.to, open: r.open, roles: 1 });
    }
  });

  const steps = [
    { name: 'Input', text: 'My roles at Tata Consultancy Services, as raw records.',
      head: ['Role', 'City', 'Start', 'End'],
      rows: ROLES.map((r) => [r.title, r.city, r.start, r.end || 'null']) },
    { name: 'Reformat', text: 'Turns raw dates into readable months and fills the empty end date.',
      head: ['Role', 'City', 'From', 'To'],
      rows: reformatted.map((r) => [r.title, r.city, show(r.from), until(r)]) },
    { name: 'Sort', text: 'Orders records by city, then start date, ready for the rollup.',
      head: ['Role', 'City', 'From', 'To'],
      rows: sorted.map((r) => [r.title, r.city, show(r.from), until(r)]) },
    { name: 'Rollup', text: 'Groups by city, keeping the earliest start and latest end.',
      head: ['City', 'Roles', 'From', 'To'],
      rows: rolled.map((r) => [r.city, r.roles, show(r.from), until(r)]) },
    { name: 'Output', text: 'Where I have worked, and for how long.',
      head: ['City', 'Roles', 'Time'],
      rows: rolled.map((r) => [r.city, r.roles, span(r.to - r.from + 1)]) }
  ];

  const flow = $('flow');
  const nodes = [];
  const links = [];
  const sheets = [];
  const last = steps.length - 1;
  let timer = null;
  const stop = () => { clearTimeout(timer); timer = null; };

  steps.forEach((step, i) => {
    if (i) {
      const link = el('div', { className: 'link' }, el('span', {}, steps[i - 1].rows.length + ' records'));
      link.setAttribute('role', 'presentation');
      flow.append(link);
      links.push(link);
    }
    const node = el('button', { type: 'button', className: 'node', id: 'step-' + i }, step.name);
    node.setAttribute('role', 'tab');
    node.setAttribute('aria-controls', 'records-' + i);
    node.addEventListener('click', () => { stop(); select(i); });
    flow.append(node);
    nodes.push(node);

    const table = el('table');
    const headRow = table.createTHead().insertRow();
    step.head.forEach((h) => headRow.append(el('th', { scope: 'col' }, h)));
    const body = table.createTBody();
    step.rows.forEach((cells) => {
      const row = body.insertRow();
      cells.forEach((c) => { row.insertCell().textContent = c; });
    });
    const sheet = el('div', { className: 'panel', id: 'records-' + i }, el('p', {}, step.text), table);
    sheet.setAttribute('role', 'tabpanel');
    sheet.setAttribute('aria-labelledby', 'step-' + i);
    $('panels').append(sheet);
    sheets.push(sheet);
  });

  function select(i) {
    nodes.forEach((node, k) => {
      node.setAttribute('aria-selected', String(k === i));
      node.tabIndex = k === i ? 0 : -1;
      node.classList.toggle('done', k <= i);
      sheets[k].classList.toggle('on', k === i);
    });
    links.forEach((link, k) => link.classList.toggle('done', k < i));
  }

  function run() {
    stop();
    if (reducedMotion()) { select(last); return; }
    let i = 0;
    (function next() {
      select(i);
      if (i++ < last) timer = setTimeout(next, 1000);
    })();
  }

  flow.addEventListener('keydown', (e) => {
    const i = nodes.indexOf(document.activeElement);
    const to = { ArrowRight: (i + 1) % nodes.length, ArrowLeft: (i + last) % nodes.length, Home: 0, End: last }[e.key];
    if (i < 0 || to === undefined) return;
    e.preventDefault();
    stop();
    select(to);
    nodes[to].focus();
  });

  $('run').addEventListener('click', run);
  $('graph').hidden = false;
  select(0);

  /* Play once, the first time the graph is on screen. */
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { seen.disconnect(); run(); }
    }, { threshold: 0.4 });
    seen.observe(flow);
  } else {
    run();
  }
}

/* =====================================================================
   5. PROJECTS
   ===================================================================== */

const SVG = 'http://www.w3.org/2000/svg';
function svg(tag, attrs = {}, ...children) {
  const node = document.createElementNS(SVG, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

/* Small pipeline drawing on a card: one box for each step in the flow. */
function miniFlow(count) {
  const art = svg('svg', { viewBox: `0 0 ${count * 44 - 20} 18`, class: 'mini', 'aria-hidden': 'true' });
  for (let i = 0; i < count; i++) {
    if (i) art.append(svg('path', { d: `M${i * 44 - 20} 9h20` }));
    art.append(svg('rect', { x: i * 44 + 1, y: 2, width: 22, height: 14, rx: 3, class: i === count - 1 ? 'end' : '' }));
  }
  return art;
}

/* Process diagram, drawn across for wide screens or down for phones. */
function drawFlow(steps, down) {
  const w = 148, h = 66, gap = down ? 34 : 40;
  const n = steps.length;
  const width = down ? 260 : n * w + (n - 1) * gap + 4;
  const height = down ? n * h + (n - 1) * gap + 4 : h + 4;
  const boxW = down ? 256 : w;
  const art = svg('svg', {
    viewBox: `0 0 ${width} ${height}`, class: 'diagram ' + (down ? 'down' : 'across'), role: 'img',
    'aria-label': 'Process flow: ' + steps.map((s) => s.join(', ')).join('; then ') + '.'
  });
  if (!down) art.style.maxWidth = width + 'px';
  steps.forEach(([label, note], i) => {
    const x = down ? 2 : 2 + i * (w + gap);
    const y = down ? 2 + i * (h + gap) : 2;
    if (i) {
      art.append(svg('path', {
        class: 'wire',
        d: down
          ? `M${x + boxW / 2} ${y - gap}v${gap - 3}m-5 -6l5 6l5 -6`
          : `M${x - gap} ${y + h / 2}h${gap - 3}m-6 -5l6 5l-6 5`
      }));
    }
    const cx = x + boxW / 2;
    art.append(svg('g', { class: i === n - 1 ? 'box end' : 'box' },
      svg('rect', { x, y, width: boxW, height: h, rx: 7 }),
      svg('text', { x: cx, y: y + 28, class: 'label' }, label),
      svg('text', { x: cx, y: y + 48, class: 'note' }, note || '')));
  });
  return art;
}

function buildCase(p) {
  const body = el('div');
  body.append(el('h2', { id: 'case-title', tabIndex: -1 }, p.title));
  const section = (title, ...content) => body.append(el('section', {}, el('h3', {}, title), ...content));
  const text = (title, value) => { if (value) section(title, el('p', {}, value)); };
  const list = (title, items) => {
    if (items && items.length) section(title, el('ul', {}, ...items.map((t) => el('li', {}, t))));
  };

  if (p.overview) body.append(el('p', { className: 'large' }, p.overview));
  text('Business problem', p.problem);
  list('Objectives', p.objectives);
  if (p.flow && p.flow.length) {
    section('How it flows', drawFlow(p.flow, false), drawFlow(p.flow, true));
  }
  list('My part', p.role);
  text('Team and individual work', p.team);
  section('Technology and skills', el('ul', { className: 'badges' }, ...p.stack.map((t) => el('li', {}, t))));
  list('Implementation approach', p.approach);
  list('Challenges', p.challenges);
  list('Solutions', p.solutions);
  list('Results', p.results);
  list('What I learned', p.learnings);
  if (p.images && p.images.length) {
    section('Screenshots', ...p.images.map((im) => {
      const img = el('img', { src: im.src, alt: im.alt || '', loading: 'lazy' });
      img.addEventListener('error', () => img.remove());
      return img;
    }));
  }
  const links = [['GitHub repository', p.github], ['Live demo', p.demo]].filter(([, href]) => href);
  if (links.length) {
    body.append(el('div', { className: 'actions' }, ...links.map(([label, href]) =>
      el('a', { className: 'btn', href, target: '_blank', rel: 'noopener' }, label))));
  }
  if (p.note) body.append(el('p', { className: 'note-text' }, p.note));
  return body;
}

function initProjects() {
  const dialog = $('case');
  const search = $('search');
  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];
  let category = 'All';

  /* Each case study has its own address, such as #project-autosys-scheduling. */
  function openCase(p) {
    $('case-domain').textContent = [p.domain || p.category, p.period].filter(Boolean).join(', ');
    $('case-body').replaceChildren(buildCase(p));
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    $('case-title').focus({ preventScroll: true });
    history.replaceState(null, '', '#project-' + p.id);
  }
  $('case-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (location.hash.startsWith('#project-')) history.replaceState(null, '', location.pathname + location.search);
  });

  const cards = PROJECTS.map((p, i) => {
    const open = el('button', { type: 'button', className: 'card-open' }, p.title);
    open.setAttribute('aria-haspopup', 'dialog');
    open.addEventListener('click', () => openCase(p));
    const card = el('article', { className: 'card' },
      miniFlow(p.flow && p.flow.length ? p.flow.length : 3),
      el('h3', {}, open),
      el('p', { className: 'period' }, p.period || ''),
      el('p', {}, p.summary),
      el('ul', { className: 'badges' }, ...p.stack.slice(0, 5).map((t) => el('li', {}, t))),
      el('span', { className: 'card-cue' }, 'Read case study'));
    card.lastChild.setAttribute('aria-hidden', 'true');
    /* The first card is wide enough to show its labelled diagram. */
    if (i === 0 && p.flow && p.flow.length) card.prepend(drawFlow(p.flow, false));
    const text = JSON.stringify([p.title, p.category, p.domain, p.period, p.summary, p.overview, p.role, p.stack]).toLowerCase();
    return { card, text, category: p.category };
  });
  $('cards').append(...cards.map((c) => c.card));

  const buttons = categories.map((name) => {
    const button = el('button', { type: 'button', className: 'filter' }, name);
    button.addEventListener('click', () => { category = name; update(); });
    return button;
  });
  $('filters').append(...buttons);

  function update() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach((c) => {
      const match = (category === 'All' || c.category === category) && words.every((w) => c.text.includes(w));
      c.card.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(categories[i] === category)));
    $('cards').classList.toggle('filtered', shown < cards.length);
    $('count').textContent = shown === cards.length
      ? 'Showing all ' + shown
      : 'Showing ' + shown + ' of ' + cards.length;
    $('empty').hidden = shown > 0;
  }
  const reset = (term) => { search.value = term; category = 'All'; update(); };
  search.addEventListener('input', update);
  $('clear').addEventListener('click', () => { reset(''); search.focus(); });
  update();

  /* Turn a skill badge into a button when a project uses that skill. */
  document.querySelectorAll('.skills .badges li').forEach((li) => {
    const skill = li.textContent;
    const uses = PROJECTS.filter((p) => p.stack.includes(skill)).length;
    if (!uses) return;
    const button = el('button', { type: 'button' }, skill);
    button.setAttribute('aria-label', skill + ', show ' + uses + (uses === 1 ? ' project' : ' projects'));
    button.addEventListener('click', () => {
      reset(skill);
      $('projects').scrollIntoView();
      search.focus({ preventScroll: true });
    });
    li.replaceChildren(button);
  });

  const openFromAddress = () => {
    const p = PROJECTS.find((item) => location.hash === '#project-' + item.id);
    if (p) openCase(p);
  };
  addEventListener('hashchange', openFromAddress);
  openFromAddress();
}

/* =====================================================================
   6. CONTACT
   ===================================================================== */

function initCopy() {
  const status = $('copy-status');
  const email = $('email');
  let timer;
  $('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = 'Email address copied.';
    } catch (e) {
      /* Clipboard blocked: select the address so it can be copied by hand. */
      getSelection().selectAllChildren(email);
      status.textContent = 'Copying is blocked in this browser. The address is selected, so you can copy it yourself.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 6000);
  });
}

/* =====================================================================
   7. START
   ===================================================================== */

start('theme', initTheme);
start('menu', initMenu);
start('projects', initProjects);
start('career graph', initGraph);
start('navigation', initActiveSection);
start('reveal', initReveal);
start('dates', initDates);
start('copy button', initCopy);
