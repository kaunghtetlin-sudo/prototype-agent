(() => {
  const main = document.querySelector('#main');
  const header = document.querySelector('#header');
  const footer = document.querySelector('#footer');
  const dialog = document.querySelector('#dialog');
  const announcement = document.querySelector('#announcement');
  const { names, workflows, documentsFor, fclTypes } = MIP;

  const samples = [
    ['MIP-260184', 'fcl', 'BOL-YGN-8319', 'Under review', '2026-12-10'],
    ['MIP-260183', 'lcl', 'BOL-YGN-8427', 'Correction required', '2026-12-10'],
    ['MIP-260175', 'fcl', 'BOL-YGN-8102', 'Ready for QR', '2026-12-09'],
    ['MIP-260166', 'mt', 'SO-3054', 'QR issued', '2026-12-09'],
    ['MIP-260161', 'xfcl', 'BK-YGN-42035', 'Completed', '2026-12-08']
  ];
  const applications = new Map(samples.map(([ref, flow, reference, status, date]) =>
    [ref, { ref, flow, reference, status, date }]));
  const steps = ['Cargo', 'Shipment', 'Files', 'Review'];
  const extraSymbols = {
    clock: 'M10 5v5l3 2 M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Z',
    alert: 'M10 2 19 17H1Z M10 7v4m0 3h.01',
    cross: 'M5 5l10 10M15 5 5 15',
    arrow: 'M4 10h12m-5-5 5 5-5 5',
    box: 'M2 5h16v10H2zM6 7v6m4-6v6m4-6v6',
    boxes: 'M2 10h7v7H2zM11 10h7v7h-7zM6.5 2h7v6h-7z',
    empty: 'M2 5h16v10H2zM5 8h10',
    upload: 'M10 13V3m-4 4 4-4 4 4M3 13v4h14v-4',
    mail: 'M2 4h16v12H2zM2 5l8 6 8-6',
    lock: 'M4 9h12v9H4zM6 9V6a4 4 0 0 1 8 0v3',
    eye: 'M1 10s3-5 9-5 9 5 9 5-3 5-9 5-9-5-9-5Z M12 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    eyeOff: 'M2 2l16 16M4 6.5A10 10 0 0 0 1 10s3 5 9 5c1 0 2-.1 3-.5M8 5.2c.7-.1 1.3-.2 2-.2 6 0 9 5 9 5a15 15 0 0 1-2.5 2.6'
  };
  const fileTypes = '.pdf,.jpg,.jpeg,application/pdf,image/jpeg';
  const helpEmail = 'customerservice@mipygn.com';
  const newDraft = (flow = 'fcl') => ({
    flow, subtype: fclTypes[0], files: {}, values: {}, mode: 'manual', stage: 'shipment', selected: ['MIPU 204189 5']
  });

  let page = 0;
  let state = newDraft();
  let registration = { files: {}, values: {}, stage: 'identity' };
  let notice = '';
  let nextReference = 260185;
  let passOrigin = 'MIP-260166';

  const escape = (value = '') => String(value).replace(/[&<>"']/g, character =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const icon = (name) => `<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="${extraSymbols[name] || MIP.symbols[name]}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const button = (label, action, style = '', extra = '') =>
    `<button type="button" class="button ${style}" data-action="${action}" ${extra}>${label}</button>`;
  const control = (label, action, extra = '') =>
    `<button type="button" class="text-button" data-action="${action}" ${extra}>${label}</button>`;
  const submit = (label, style = '') => `<button class="button ${style}" type="submit">${label}</button>`;
  const effects = {
    'Correction required': 'alert', 'Under review': 'warning', 'Advance in progress': 'warning',
    'Awaiting gate-in': 'warning', 'Truck in': 'warning',
    'Ready for QR': 'success', 'Ready to request': 'success', 'QR issued': 'success',
    Completed: 'success', 'Gate out / Completed': 'success', Attached: 'success',
    Cancelled: 'danger', Rejected: 'danger', 'Not attached': 'alert'
  };
  const statusIcon = { success: 'check', warning: 'clock', alert: 'alert', danger: 'cross' };
  const statusLabel = { 'Correction required': 'Fix needed', 'Under review': 'In review', 'Advance in progress': 'Processing', 'Ready for QR': 'QR ready', 'Ready to request': 'Ready', 'Gate out / Completed': 'Completed', 'Awaiting gate-in': 'Awaiting entry' };
  const pill = (label) => `<span class="pill ${effects[label] || ''}">${effects[label] ? icon(statusIcon[effects[label]]) : ''}${escape(statusLabel[label] || label)}</span>`;
  const callout = (title, message, tone = '') =>
    `<div class="notice ${tone}"><span class="status-mark">${icon(statusIcon[tone] || 'info')}</span><div><strong>${escape(statusLabel[title] || title)}</strong>${message ? `<p>${escape(message)}</p>` : ''}</div></div>`;
  const facts = (items) => `<dl class="facts">${items.map(([key, value]) =>
    `<div><dt>${escape(key)}</dt><dd>${escape(value || '—')}</dd></div>`).join('')}</dl>`;
  const card = (title, body, extra = '') =>
    `<section class="surface stack ${extra}"><h2>${escape(title)}</h2>${body}</section>`;
  const field = (label, key, value = '', config = {}) => {
    const { type = 'text', placeholder = '', required = false, autocomplete = '', multiline = false } = config;
    const attrs = `name="${key}" ${required ? 'required' : ''} ${autocomplete ? `autocomplete="${autocomplete}"` : ''}`;
    const input = multiline
      ? `<textarea ${attrs}>${escape(value)}</textarea>`
      : `<input ${attrs} type="${type}" value="${escape(value)}" placeholder="${escape(placeholder)}" ${type === 'number' ? 'min="1" step="1"' : ''}>`;
    return `<label class="field"><span>${escape(label)}</span>${input}</label>`;
  };
  const fileRow = (label, key, file, accept = fileTypes, track = false) =>
    `<li class="file-row"><div class="file-info"><span class="icon-tile ${file ? 'success' : track ? 'warning' : ''}">${icon(file ? 'check' : track ? 'clock' : 'file')}</span><div><strong>${escape(label)}</strong>${file ? `<p class="muted small">${escape(file)}</p>` : ''}</div></div>
      <div><input id="file-${key}" class="file-input" type="file" data-file="${key}" accept="${accept}" aria-label="${file ? 'Replace' : 'Choose'} file for ${escape(label)}"><label class="file-button" for="file-${key}">${icon('upload')}${file ? 'Replace' : 'Upload'}</label></div></li>`;
  const docList = (items) => `<ul class="data-list">${items.join('')}</ul>`;
  const stepper = (active, labels = steps) => `<div class="progress-panel">
    <ol class="stepper" aria-label="Progress" style="--steps:${labels.length}">${labels.map((label, index) =>
      `<li ${index === active ? 'aria-current="step"' : ''} class="${index < active ? 'done' : ''}"><span class="step-number" aria-hidden="true">${index < active ? icon('check') : index + 1}</span><span>${index < active ? '<span class="sr-only">Completed. </span>' : ''}${label}</span></li>`).join('')}</ol>
    <div class="progress-track" aria-hidden="true"><span style="--progress:${(active + 1) / labels.length}"></span></div>
  </div>`;
  const heading = (title, detail = '') =>
    `<div class="page-heading"><h1 tabindex="-1">${escape(title)}</h1>${detail ? `<p class="muted">${escape(detail)}</p>` : ''}</div>`;
  const appActions = (primary, back = 'applications', backLabel = 'Back') =>
    `<div class="actions">${button(backLabel, back, 'secondary')}${primary}</div>`;

  function headerContent() {
    const active = page === 8 || page === 9 ? 'gate-passes' : page >= 3 && page <= 5 ? 'new' : 'applications';
    const navItem = (label, action, symbol) =>
      `<button type="button" class="nav-item" data-action="${action}" ${active === action ? 'aria-current="page"' : ''}>${icon(symbol)}${label}</button>`;
    return `<div class="wrap header-inner">
      <button class="brand nav-item" type="button" data-action="${page < 2 ? 'sign-in' : 'applications'}" aria-label="Myanmar Industrial Port Gate Pass home"><img src="${MIP_LOGO}" alt=""><span>Gate Pass</span></button>
      ${page < 2 ? '' : `<nav class="navigation" aria-label="Agent portal">${navItem('Applications', 'applications', 'list')}${navItem('Gate passes', 'gate-passes', 'qr')}${navItem('Sign out', 'sign-out', 'exit')}</nav>`}
      ${page < 2 ? button('Sign in', 'sign-in', 'header-cta') : page !== 2 ? button(icon('plus') + ' New application', 'new', 'header-cta', active === 'new' ? 'aria-current="page"' : '') : ''}
    </div>`;
  }

  function footerContent() {
    return `<div class="wrap">
      <div class="row spread"><div><strong>Myanmar Industrial Port</strong><p class="small">MIP Gate Pass · Agent prototype</p></div>
        <div class="row footer-actions"><button type="button" class="footer-link" data-action="help">Help</button><a class="footer-link" href="mailto:${helpEmail}">Email</a><a class="footer-link" href="tel:+959976152500">Call</a></div></div>
      <div class="preview-tools"><label for="screens">Jump to screen</label><select id="screens">${names.map((name, index) => `<option value="${index}" ${index === page ? 'selected' : ''}>${name}</option>`).join('')}</select></div>
    </div>`;
  }

  function signInField(label, name, type, symbol, autocomplete) {
    const id = 'sign-in-' + name;
    return `<div class="sign-in-field">
      <label for="${id}">${label}</label>
      <div class="sign-in-input">
        ${icon(symbol)}
        <input id="${id}" name="${name}" type="${type}" autocomplete="${autocomplete}" ${type === 'email' ? 'inputmode="email" autocapitalize="none" spellcheck="false"' : ''} required aria-describedby="${id}-error">
        ${type === 'password' ? `<button type="button" class="password-toggle" data-action="toggle-password" aria-label="Show password" aria-controls="${id}">${icon('eye')}</button>` : ''}
      </div>
      <p class="sign-in-error" id="${id}-error" hidden></p>
    </div>`;
  }

  function accountLayout(content, titleId) {
    return `<div class="wrap sign-in-layout account-layout">
      <section class="surface signin" aria-labelledby="${titleId}">
        <div class="sign-in-brand"><img src="${MIP_LOGO}" alt="Myanmar Industrial Port"></div>
        ${content}
      </section>
      <div class="account-art" role="img" aria-label="Illustration of a cargo ship and cranes on the Yangon River"></div>
    </div>`;
  }

  function signIn() {
    return accountLayout(`<h1 id="sign-in-title" tabindex="-1">Agent sign-in</h1>
        ${notice ? callout('Request sent', notice, 'warning') : ''}
        <form class="sign-in-form" data-form="sign-in" novalidate>
          ${signInField('Email', 'email', 'email', 'mail', 'username')}
          ${signInField('Password', 'password', 'password', 'lock', 'current-password')}
          ${control('Reset password', 'reset', 'id="sign-in-reset"')}
          <button type="submit" class="button sign-in-submit"><span>Sign in</span>${icon('arrow')}</button>
        </form>
        <div class="sign-in-links">
          ${control(icon('plus') + ' Create account', 'register')}
          ${control('Sample account ' + icon('arrow'), 'demo')}
        </div>`, 'sign-in-title');
  }
  function showSignInError(input, message) {
    const error = document.getElementById(input.id + '-error');
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    error.hidden = !message;
    error.innerHTML = message ? icon('cross') + escape(message) : '';
  }

  function submitSignIn(form) {
    if (form.dataset.submitting) return;
    const { email, password } = form.elements;
    const emailError = email.validity.valueMissing ? 'Enter your email.' : email.validity.typeMismatch ? 'Check your email address.' : '';
    const passwordError = password.validity.valueMissing ? 'Enter your password.' : '';
    showSignInError(email, emailError);
    showSignInError(password, passwordError);
    if (emailError || passwordError) {
      (emailError ? email : password).focus();
      announcement.textContent = [emailError, passwordError].filter(Boolean).join(' ');
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show(2);
      return;
    }
    form.dataset.submitting = 'true';
    const submitButton = form.querySelector('.sign-in-submit');
    submitButton.setAttribute('aria-disabled', 'true');
    submitButton.classList.add('sign-in-confirmed');
    submitButton.innerHTML = `<span>Signed in</span>${icon('check')}`;
    announcement.textContent = 'Signed in.';
    window.setTimeout(() => {
      if (form.isConnected) show(2);
    }, 460);
  }

  function register() {
    const files = registration.stage === 'files';
    const contact = registration.stage === 'identity';
    const fields = contact ? [
      ['Full name', 'regName', 'text', 'name'], ['Email', 'regEmail', 'email', 'email'],
      ['Phone / Viber', 'phone', 'tel', 'tel']
    ] : [
      ['NRC number', 'nrc', 'text', ''], ['Card expiry', 'expiry', 'date', ''],
      ['Office address', 'address', 'text', 'street-address']
    ];
    return accountLayout(`<h1 id="register-title" tabindex="-1">${files ? 'Identity files' : contact ? 'Create account' : 'Agent details'}</h1>
      ${stepper(files ? 2 : contact ? 0 : 1, ['Contact', 'Agent ID', 'Files'])}
      <form class="stack register-form" data-form="register">
        ${files
          ? docList([fileRow('Agent card', 'agent-card', registration.files['agent-card']), fileRow('NRC copy', 'nrc-copy', registration.files['nrc-copy'])])
          : fields.map(([label, key, type, autocomplete]) =>
              field(label, key, registration.values[key], { type, autocomplete })).join('')}
        ${appActions(submit(files ? 'Submit' : 'Next'), files ? 'agent-id-back' : contact ? 'sign-in' : 'identity-back')}
      </form>`, 'register-title');
  }
  const queues = [
    ['Fix needed', 'Correction required', 'correction'],
    ['In review', 'Under review', 'review'],
    ['QR ready', 'Ready for QR', 'ready']
  ];
  let activeQueue = '';

  function applicationRow(app) {
    const cargo = workflows[app.flow];
    const symbol = { FCL: 'box', LCL: 'boxes', MT: 'empty' }[cargo.code];
    return `<li><button type="button" class="application-row" data-action="open" data-ref="${escape(app.ref)}">
      <span class="cargo-stamp ${cargo.code.toLowerCase()}">${icon(symbol)}<b>${cargo.code}</b></span>
      <span class="application-reference"><strong>${escape(app.ref)}</strong><span class="small">${cargo.group === 'IMPORT' ? 'Import' : 'Export'} · ${escape(app.reference)}</span></span>
      ${pill(app.status)}${icon('arrow')}
    </button></li>`;
  }

  function dashboard() {
    const rows = [...applications.values()].sort((a, b) => b.date.localeCompare(a.date) || b.ref.localeCompare(a.ref));
    const visible = rows.filter(app => !activeQueue || app.status === activeQueue);
    return `<div class="wrap page section-stack applications-page">
      <section class="workspace-hero"><div class="stack"><h1 tabindex="-1">My applications</h1>
        ${button(icon('plus') + ' New application', 'new')}</div></section>
      <div class="queue-grid" role="group" aria-label="Filter applications">${queues.map(([label, status, tone]) =>
        `<button type="button" class="surface metric ${tone}" data-action="filter-queue" data-queue="${status}"
          aria-pressed="${activeQueue === status}" aria-controls="records">
          <span class="icon-tile ${effects[status]}">${icon(statusIcon[effects[status]])}</span>
          <span class="metric-label">${label}</span><strong class="metric-value">${rows.filter(app => app.status === status).length}</strong>
        </button>`).join('')}</div>
      <section class="records" id="records" aria-labelledby="recent-applications">
        <div class="records-head"><h2 id="recent-applications">${activeQueue ? statusLabel[activeQueue] : 'Recent applications'} <span>${visible.length}</span></h2>
          ${activeQueue ? button('Show all', 'filter-queue', 'secondary', 'data-queue=""') : ''}</div>
        ${visible.length ? `<ul class="application-list">${visible.map(applicationRow).join('')}</ul>` : '<p class="record-empty">No applications</p>'}
      </section></div>`;
  }
  function cargoArt(code) {
    const drawings = {
      FCL: '<path d="m8 27 35-13 21 10-35 14Z M8 27v18l21 10V38 M29 55l35-13V24"/><path d="m35 38 0 10m6-12v10m6-12v10m6-12v10m6-12v10M14 33v10m8-6v10"/>',
      LCL: '<path d="m8 34 13-5 12 6-13 5Z M8 34v12l12 6V40m0 12 13-5V35 M35 35l13-5 12 6-13 5Z M35 35v12l12 6V41m0 12 13-5V36 M22 19l13-5 12 6-13 5Z M22 19v12l12 6V25m0 12 13-5V20"/>',
      MT: '<path d="m8 27 35-13 21 10-35 14Z M8 27v18l21 10V38 M29 55l35-13V24 M13 33v9l11 5v-9Z M34 39v10l25-9V30Z"/>'
    };
    return `<svg class="cargo-art" viewBox="0 0 72 68" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${drawings[code]}</svg>`;
  }

  function workflowPage() {
    const labels = { FCL: 'Full Container Load', LCL: 'Less Container Load', MT: 'Empty' };
    return `<div class="wrap page workflow-page section-stack">
      <header class="cargo-heading">${heading('Choose cargo')}${stepper(0)}</header>
      ${['IMPORT', 'EXPORT'].map(group => {
        const inbound = group === 'IMPORT';
        return `<section class="cargo-lane" aria-labelledby="lane-${group}">
          <h2 id="lane-${group}"><span aria-hidden="true">${inbound ? '↙' : '↗'}</span>${inbound ? 'Import' : 'Export'}</h2>
          <div class="cargo-options">${Object.entries(workflows).filter(([, flow]) => flow.group === group).map(([key, flow]) =>
            `<button type="button" class="surface workflow-card cargo-choice ${flow.code.toLowerCase()}" data-action="choose-workflow"
              data-flow="${key}" aria-label="Select ${flow.name} workflow, ${labels[flow.code]}">
              <span class="cargo-visual">${cargoArt(flow.code)}</span>
              <span class="cargo-label"><b>${flow.code}</b><strong>${labels[flow.code]}</strong></span>
              <span class="cargo-next">${icon('arrow')}</span>
            </button>`).join('')}</div>
        </section>`;
      }).join('')}</div>`;
  }
  function details() {
    const v = workflows[state.flow];
    const uploads = state.stage === 'files';
    const values = state.values;
    const manual = [
      [v.ref, 'reference', v.value], [v.units, 'units', v.unitValue],
      ['Vessel', 'vessel', 'MV Ayeyar Horizon'], ['Voyage', 'voyage', 'V.026E']
    ];
    if (v.quantity) manual.push([v.quantity, 'quantity', '24']);
    if (state.flow === 'xmt') manual.push(['Container quantity', 'containerQuantity', '', 'number']);
    if (state.flow === 'mt') manual.push(['Shipping line', 'line', 'Ayeyar Shipping'], ['Container size / type', 'size', '40 ft / High cube']);
    const docs = documentsFor(state);
    const count = docs.filter((_, i) => state.files["doc-" + i]).length;
    const group = (title, symbol, items) => `<fieldset class="shipment-group"><legend>${icon(symbol)} ${title}</legend>
      <div class="fields">${items.map(([label, key, example, type]) => field(label, key, values[key] ?? example, { type })).join("")}</div></fieldset>`;
    const sailing = ([, key]) => ["vessel", "voyage", "line"].includes(key);
    return `<div class="narrow page section-stack shipment-page">
      <header class="shipment-heading"><span class="shipment-symbol">${cargoArt(v.code)}</span>
        <div><span>${escape(v.name)}</span>${heading(uploads ? "Upload files" : "Shipment details")}</div></header>
      ${stepper(uploads ? 2 : 1)}
      <form class="surface stack shipment-form" data-form="details">
        ${uploads ? `<div class="attachment-meter"><div><strong>Attached</strong><b>${count} / ${docs.length}</b></div>
          <progress aria-label="Attached documents" value="${count}" max="${docs.length}"></progress></div>
          ${docList(docs.map((doc, i) => fileRow(doc, "doc-" + i, state.files["doc-" + i], doc === "Other" || doc.startsWith("Vehicle") ? "" : fileTypes, true)))}`
          : `<div class="row entry-method" role="group" aria-label="Entry method">
            ${button(icon('list') + ' Manual', 'manual', 'secondary', `aria-pressed="${state.mode === 'manual'}"`)}
            ${button(icon('upload') + ' CSV upload', 'csv', 'secondary', `aria-pressed="${state.mode === 'csv'}"`)}
          </div>
          ${state.mode === "manual" ? group("Cargo", "box", manual.filter(item => !sailing(item))) + group("Sailing", "clock", manual.filter(sailing))
            : docList([fileRow('Shipment CSV', 'batch', state.files.batch, '.csv,text/csv')]) + '<p class="small muted">One row per container or Bill of Lading.</p>'}
          ${state.flow === 'fcl' ? `<label class="field">FCL type<select name="subtype">${fclTypes.map((type) => `<option ${type === state.subtype ? 'selected' : ''}>${type}</option>`).join('')}</select></label>` : ''}
          ${state.flow === 'mt' ? '<p class="small muted">Agent ID MIP-A-0248</p>' : ''}`}
        ${appActions(submit(uploads ? 'Review' : 'Next'), uploads ? 'shipment-back' : 'workflow-back')}
      </form></div>`;
  }

  function review() {
    const v = workflows[state.flow];
    const values = state.values;
    const shipment = [['Workflow', state.flow === 'fcl' ? state.subtype : v.name]];
    if (state.mode === 'csv') shipment.push(['Batch CSV', state.files.batch || 'Not attached']);
    else {
      shipment.push([v.ref, values.reference ?? v.value], [v.units, values.units ?? v.unitValue],
        ['Vessel / voyage', (values.vessel ?? 'MV Ayeyar Horizon') + ' / ' + (values.voyage ?? 'V.026E')]);
      if (v.quantity) shipment.push([v.quantity, values.quantity ?? '24']);
      if (state.flow === 'xmt') shipment.push(['Quantity', values.containerQuantity]);
      if (state.flow === 'mt') shipment.push(['Shipping line', values.line ?? 'Ayeyar Shipping'],
        ['Container size / type', values.size ?? '40 ft / High cube']);
    }
    const docs = documentsFor(state);
    const attached = docs.filter((_, index) => state.files['doc-' + index]).length;
    const sectionHead = (label, symbol, action) => `<div class="review-section-head">
      <h2>${icon(symbol)} ${label}</h2>${button('Edit', action, 'secondary', `aria-label="Edit ${label.toLowerCase()}"`)}</div>`;
    return `<div class="wrap page section-stack review-page">
      <header class="review-heading"><div>${heading('Review')}<span>${escape(v.name)}</span></div>
        <span class="review-art">${cargoArt(v.code)}</span></header>
      ${stepper(3)}
      <div class="review-grid">
        <section class="surface review-card">${sectionHead('Shipment', 'box', 'shipment-back')}
          ${facts(shipment)}</section>
        <section class="surface review-card">${sectionHead('Documents', 'file', 'details')}
          <div class="review-count"><span>Attached</span><strong>${attached} / ${docs.length}</strong></div>
          <progress aria-label="Attached documents" value="${attached}" max="${docs.length}"></progress>
          ${docList(docs.map((doc, index) => {
            const file = state.files['doc-' + index];
            return `<li><span class="icon-tile ${file ? 'success' : 'warning'}">${icon(file ? 'check' : 'clock')}</span>
              <div><strong>${escape(doc)}</strong><span class="small muted">${file ? escape(file) : 'Not attached'}</span></div></li>`;
          }))}</section>
      </div>
      <div class="review-submit">${appActions(button('Submit ' + icon('arrow'), 'submit-application'), 'details')}</div>
    </div>`;
  }
  function tracking() {
    const v = workflows[state.flow];
    const order = ['Under review', 'Advance in progress', 'Ready for QR', 'QR issued', 'Truck in', 'Completed'];
    const progress = order.indexOf(state.status);
    const closed = state.status === 'Cancelled' || state.status === 'Rejected';
    const milestones = [
      ['Submitted', true],
      ['File review', progress >= 1],
      ['Advance', progress >= 2],
      ['QR issued', progress >= 3],
      ['Gate movement', progress >= 5]
    ];
    const current = closed ? -1 : milestones.findIndex(([, done]) => !done);
    const next = progress === 2 ? button('Request QR', 'qr')
      : progress >= 3 ? button('View pass', 'pass')
      : state.status === 'Correction required' ? button('Fix files', 'correct') : '';
    const complete = milestones.filter(([, done]) => done).length;
    return `<div class="wrap page section-stack case-page">
      <header class="case-header"><div>${heading(state.ref)}<span>${escape(v.name)}</span></div>${pill(state.status)}</header>
      ${notice && state.status === 'Under review' ? callout('Submitted', notice, 'success') : ''}
      <div class="case-grid"><section class="surface case-card">
        <div class="case-title"><h2>Tracking</h2><strong aria-label="${complete} of ${milestones.length} complete">${complete} / ${milestones.length}</strong></div>
        <div class="progress-track" aria-hidden="true"><span style="--progress:${complete / milestones.length}"></span></div>
        <ol class="timeline">${milestones.map(([label, done], index) =>
          `<li class="${done ? 'done' : ''}" ${index === current ? 'aria-current="step"' : ''}><span class="timeline-mark" aria-hidden="true">${done ? icon('check') : index === current ? icon(state.status === 'Correction required' ? 'alert' : 'clock') : index + 1}</span>
          <strong>${done ? '<span class="sr-only">Completed. </span>' : ''}${label}</strong></li>`).join('')}</ol>
      </section>${card('Shipment', facts([['Reference', state.reference || v.value], ['Cargo', v.detail], ['Containers', state.values.units || v.unitValue]]), 'case-card')}</div>
      ${appActions(next)}
    </div>`;
  }

  function taskBanner(title, symbol, badge) {
    const workflow = workflows[state.flow];
    return `<header class="task-banner"><div class="task-cover" aria-hidden="true"></div>
      <div class="task-identity"><span class="task-emblem">${icon(symbol)}</span>${heading(title)}
        ${badge}<dl class="task-meta"><div><dt>Application</dt><dd>${escape(state.ref)}</dd></div>
        <div><dt>Cargo</dt><dd>${escape(workflow.name)}</dd></div></dl></div></header>`;
  }
  function correction() {
    const replacement = state.files.correction;
    return `<div class="wrap page section-stack task-page">
      ${taskBanner('Fix files', 'file', pill('Correction required'))}
      <form class="surface task-sheet stack" data-form="correction">
        ${callout('Unreadable reference', 'Upload a clearer Delivery Order.', 'alert')}
        <section class="stack"><h2>Replacement file</h2>
          ${docList([fileRow('Delivery Order (DO)', 'correction', replacement, fileTypes, true)])}
        </section>
        <details class="task-disclosure" ${state.values.reason ? 'open' : ''}><summary>Add note</summary>
          ${field('Optional note', 'reason', state.values.reason ?? '', { multiline: true })}</details>
        <details class="task-disclosure"><summary>Other files</summary>${docList(['Annex 90', 'Special Power of Attorney'].map(label =>
          `<li><strong>${label}</strong>${pill('Attached')}</li>`))}</details>
        ${appActions(submit('Resubmit'))}
      </form><details class="task-disclosure task-more"><summary>More actions</summary>${button('Cancel application', 'cancel', 'danger')}</details>
    </div>`;
  }
  function unitsForPass() {
    if (state.issued?.length) return state.issued;
    const v = workflows[state.flow];
    const units = state.values.units || v.unitValue;
    return units.split(',').map((unit) => unit.trim()).filter(Boolean);
  }

  function qrRequest() {
    const v = workflows[state.flow];
    const units = unitsForPass();
    return `<div class="wrap page section-stack task-page">
      ${taskBanner('Request QR', 'qr', pill('Ready for QR'))}
      <section class="surface task-sheet stack"><div class="task-picker-head"><div><h2>Containers</h2>
        <strong class="small muted" id="selection-count" role="status">${state.selected.length} of ${units.length} selected</strong></div>
        ${button(state.selected.length === units.length ? 'Clear all' : 'Select all', 'select-batch', 'secondary')}</div>
        <fieldset class="unit-picker"><legend class="sr-only">Containers to request</legend>
          ${units.map((unit, index) => `<label class="unit-option"><span class="unit-art">${cargoArt(v.code)}</span>
            <strong>${escape(unit)}</strong><input type="checkbox" data-unit="${index}" ${state.selected.includes(unit) ? 'checked' : ''}></label>`).join('')}
        </fieldset>
        ${appActions(button('Request QR', 'issue', '', state.selected.length ? '' : 'disabled'))}
      </section></div>`;
  }
  function digitalPass() {
    const v = workflows[state.flow];
    const units = state.issued?.length ? state.issued : unitsForPass().slice(0, 1);
    const unit = units[state.passIndex || 0] || units[0];
    const passStatus = state.status === 'Completed' ? 'Gate out / Completed' : state.status === 'Truck in' ? 'Truck in' : 'Awaiting gate-in';
    const qr = `<svg class="qr" viewBox="0 0 25 25" aria-label="Illustrative sample QR code" role="img">${MIP.qrCells().map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1" fill="#142b43"/>`).join('')}</svg>`;
    const selector = units.length > 1 ? `<label class="field pass-selector">View container<select id="pass-container">${units.map((value, index) =>
      `<option value="${index}" ${index === (state.passIndex || 0) ? 'selected' : ''}>${escape(value)}</option>`).join('')}</select></label>` : '';
    const voyage = [state.values.vessel ?? 'MV Ayeyar Horizon', state.values.voyage ?? 'V.026E'].join(' / ');
    return `<div class="wrap page section-stack digital-pass">
      <div class="pass-heading">${heading('Gate pass')}${pill(state.status === 'Completed' ? 'Completed' : 'QR issued')}</div>
      ${notice ? callout('Pass issued', notice, 'success') : ''}
      <div class="pass-columns"><section class="pass-ticket" aria-labelledby="container-qr">
        <header class="ticket-band"><span class="ticket-stamp">${icon('qr')}</span><div><h2 id="container-qr">Container QR</h2><span>${escape(v.name)}</span></div></header>
        <div class="qr-area ticket-body">${qr}<span class="small muted">Sample QR</span>
          <strong class="ticket-unit">${escape(unit)}</strong>${selector}
          <div class="row ticket-tools">${button('Print', 'print', 'secondary')}${button('Copy reference', 'copy', 'secondary')}</div>
        </div>
      </section><section class="surface pass-manifest stack"><div class="pass-heading"><h2>Pass details</h2>${pill(passStatus)}</div>
        ${facts([['Application', state.ref], [state.flow === 'mt' ? 'Shipping Order' : 'Vessel / voyage', state.flow === 'mt' ? state.reference || v.value : voyage]])}
        <h3>Documents</h3>${docList(['Digital CMO / A4 PDF', 'Movement Order (MO)'].map(label => `<li><strong>${label}</strong>${pill('Attached')}</li>`))}
        ${button('Track pass ' + icon('arrow'), 'tracking')}
      </section></div>${button('Back', 'applications', 'secondary pass-back')}
    </div>`;
  }
  function show(nextPage, nextNotice = '', focus = true) {
    page = nextPage;
    notice = nextNotice;
    document.title = `${names[page]} · MIP Gate Pass`;
    header.hidden = page === 0;
    header.innerHTML = page === 0 ? '' : headerContent();
    const views = [signIn, register, dashboard, workflowPage, details, review, tracking, correction, qrRequest, digitalPass];
    main.innerHTML = views[page]();
    footer.innerHTML = footerContent();
    if (focus) {
      window.scrollTo(0, 0);
      main.querySelector('h1').focus({ preventScroll: true });
    }
    if (notice) announcement.textContent = notice;
  }

  function showAndFocus(nextPage, selector) {
    show(nextPage, notice, false);
    document.querySelector(selector)?.focus();
  }

  function openApplication(ref, forcedPage) {
    const app = applications.get(ref) || applications.get('MIP-260166');
    state = { ...newDraft(app.flow), ...app };
    const byStatus = { 'Correction required': 7, 'Ready for QR': 8, 'QR issued': 9, 'Truck in': 9 };
    const nextPage = forcedPage ?? byStatus[app.status] ?? 6;
    if (nextPage === 9) passOrigin = app.ref;
    show(nextPage);
  }

  function saveApplication(status) {
    state.status = status;
    state.reference = state.values.reference || state.reference || workflows[state.flow].value;
    state.date = '2026-12-10';
    applications.set(state.ref, { ...state });
  }

  function openDialog(kind) {
    const dialogs = {
      reset: ['Reset your password', 'Enter your registered email address to request a reset link.', field('Registered email', 'resetEmail', '', { type: 'email', autocomplete: 'email', required: true }), 'Request reset'],
      cancel: ['Cancel this application?', 'Cancelling closes this application and stops terminal verification.', '', 'Cancel application'],
      help: ['Help and accessibility', 'For help using Gate Pass or accessing its forms, contact MIP customer service.', `<p><a class="text-button" href="mailto:${helpEmail}">${helpEmail}</a></p>`, '']
    };
    const [title, copy, content, action] = dialogs[kind];
    dialog.innerHTML = `<form class="stack" data-form="${kind}"><h2 id="dialog-title">${title}</h2><p>${copy}</p>${content}
      <div class="actions">${button(kind === 'help' ? 'Close help' : 'Go back', 'close', 'secondary', action ? '' : 'autofocus')}${action ? submit(action, kind === 'cancel' ? 'destructive' : '') : ''}</div></form>`;
    dialog.showModal();
  }

  async function copyPass() {
    const unit = (state.issued?.length ? state.issued : unitsForPass())[state.passIndex || 0];
    const value = state.ref + ' / ' + unit;
    try {
      await navigator.clipboard.writeText(value);
      showAndFocus(9, '[data-action="copy"]');
      const message = 'Pass reference copied.';
      main.querySelector('.qr-area').insertAdjacentHTML('beforeend', `<p>${message}</p>`);
      announcement.textContent = message;
    } catch {
      dialog.innerHTML = `<div class="stack"><h2 id="dialog-title">Copy pass reference</h2><p>Select and copy this reference.</p><input aria-label="Pass reference" value="${escape(value)}" readonly>${button('Close', 'close', 'secondary')}</div>`;
      dialog.showModal();
      dialog.querySelector('input').select();
    }
  }

  const actions = {
    'sign-in': () => show(0),
    'toggle-password': (target) => {
      const input = document.getElementById(target.getAttribute('aria-controls'));
      const reveal = input.type === 'password';
      input.type = reveal ? 'text' : 'password';
      target.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
      target.innerHTML = icon(reveal ? 'eyeOff' : 'eye');
    },
    'sign-out': () => { state = newDraft(); show(0); },
    register: () => { registration.stage = 'identity'; show(1); },
    'agent-id-back': () => { registration.stage = 'agent-id'; show(1); },
    'identity-back': () => { registration.stage = 'identity'; show(1); },
    demo: () => show(2),
    applications: () => { activeQueue = ''; show(2); },
    'filter-queue': (target) => {
      const queue = target.dataset.queue;
      activeQueue = activeQueue === queue ? '' : queue;
      show(2, '', false);
      const selector = queue ? `[data-queue="${queue}"]` : '[data-action="filter-queue"]';
      main.querySelector(selector).focus({ preventScroll: true });
      announcement.textContent = main.querySelector('#recent-applications').textContent;
    },
    new: () => { state = newDraft(); show(3); },
    'workflow-back': () => show(3),
    'gate-passes': () => openApplication(passOrigin, 9),
    open: (target) => openApplication(target.dataset.ref),
    'choose-workflow': (target) => {
      if (state.flow !== target.dataset.flow) state = newDraft(target.dataset.flow);
      state.stage = 'shipment';
      show(4);
    },
    details: () => { state.stage = 'files'; show(4); },
    'shipment-back': () => { state.stage = 'shipment'; show(4); },
    manual: () => { state.mode = 'manual'; showAndFocus(4, '[data-action="manual"]'); },
    csv: () => { state.mode = 'csv'; showAndFocus(4, '[data-action="csv"]'); },
    'submit-application': () => {
      state.ref = 'MIP-' + nextReference++;
      saveApplication('Under review');
      show(6, 'MIP received your application.');
    },
    correct: () => show(7),
    tracking: () => show(6),
    qr: () => show(8),
    pass: () => { passOrigin = state.ref; show(9); },
    'select-batch': () => {
      const units = unitsForPass();
      state.selected = state.selected.length === units.length ? [] : units;
      showAndFocus(8, '[data-action="select-batch"]');
    },
    issue: () => {
      state.issued = unitsForPass().filter((unit) => state.selected.includes(unit));
      state.passIndex = 0;
      passOrigin = state.ref;
      saveApplication('QR issued');
      show(9);
    },
    print: () => window.print(),
    copy: copyPass,
    help: () => openDialog('help'),
    reset: () => openDialog('reset'),
    cancel: () => openDialog('cancel'),
    close: () => dialog.close()
  };

  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (target) actions[target.dataset.action](target);
  });

  document.addEventListener('submit', (event) => {
    const form = event.target.dataset.form;
    if (!form) return;
    event.preventDefault();
    switch (form) {
      case 'sign-in': submitSignIn(event.target); break;
      case 'register':
        if (registration.stage !== 'files') {
          registration.stage = registration.stage === 'identity' ? 'agent-id' : 'files';
          show(1);
        } else {
          registration = { files: {}, values: {}, stage: 'identity' };
          show(0, 'Registration sent for review.');
        }
        break;
      case 'details':
        if (state.stage === 'shipment') {
          state.stage = 'files';
          show(4);
        } else show(5);
        break;
      case 'correction':
        if (!state.files.correction) {
          const row = main.querySelector('.file-row');
          row.querySelector('[role="alert"]')?.remove();
          row.insertAdjacentHTML('beforeend', `<p class="notice danger" role="alert">${icon('cross')}Choose a file.</p>`);
          row.querySelector('input').focus();
          break;
        }
        saveApplication('Under review');
        show(6, 'MIP received your files.');
        break;
      case 'reset':
        dialog.close();
        show(0, 'A password reset was requested in this demo.');
        break;
      case 'cancel':
        dialog.close();
        saveApplication('Cancelled');
        show(6);
        break;
    }
  });

  main.addEventListener('input', ({ target }) => {
    const form = target.form?.dataset.form;
    if (form === 'sign-in' && target.hasAttribute('aria-invalid') && target.validity.valid) showSignInError(target, '');
    if (!target.name || target.name === 'subtype') return;
    if (form === 'details' || form === 'correction') state.values[target.name] = target.value;
    if (form === 'register') registration.values[target.name] = target.value;
  });

  main.addEventListener('change', ({ target }) => {
    if (target.dataset.file && target.files.length) {
      const files = page === 1 ? registration.files : state.files;
      const file = target.files[0];
      const accept = target.accept.split(',').filter(Boolean);
      if (accept.length && !accept.some((type) => type === file.type || file.name.toLowerCase().endsWith(type))) {
        const message = 'This file type is unsupported. Choose ' + (target.dataset.file === 'batch' ? 'a CSV file.' : 'a PDF or JPG file.');
        const row = target.closest('.file-row');
        row.querySelector('[role="alert"]')?.remove();
        row.insertAdjacentHTML('beforeend', `<p class="notice danger" role="alert">${icon("cross")}${message}</p>`);
        target.value = '';
        return;
      }
      files[target.dataset.file] = file.name;
      showAndFocus(page, '#' + target.id);
      announcement.textContent = 'File attached. ' + file.name;
    }
    if (target.name === 'subtype') {
      state.subtype = target.value;
      showAndFocus(4, '[name="subtype"]');
    }
    if (target.dataset.unit !== undefined) {
      const units = unitsForPass();
      const unit = units[Number(target.dataset.unit)];
      state.selected = target.checked ? [...state.selected, unit] : state.selected.filter((entry) => entry !== unit);
      main.querySelector('#selection-count').textContent = `${state.selected.length} of ${units.length} selected`;
      main.querySelector('[data-action="issue"]').disabled = !state.selected.length;
      main.querySelector('[data-action="select-batch"]').textContent = state.selected.length === units.length ? 'Clear all' : 'Select all';
    }
    if (target.id === 'pass-container') {
      state.passIndex = Number(target.value);
      showAndFocus(9, '#pass-container');
    }
  });

  footer.addEventListener('change', ({ target }) => {
    if (target.id !== 'screens') return;
    const index = Number(target.value);
    const examples = { 6: 'MIP-260184', 7: 'MIP-260183', 8: 'MIP-260175', 9: passOrigin };
    if (examples[index]) {
      const record = applications.get(examples[index]);
      if (index === 7 || index === 8) {
        const sample = samples.find(([ref]) => ref === record.ref);
        state = { ...newDraft(sample[1]), ref: sample[0], reference: sample[2], status: sample[3], date: sample[4] };
        show(index);
      } else openApplication(record.ref, index);
      return;
    }
    if (index === 4 || index === 5) {
      state = newDraft();
      if (index === 5) state.files = { 'doc-0': 'delivery-order.pdf', 'doc-1': 'annex-90.pdf', 'doc-2': 'authorization.pdf' };
    }
    if (index === 1) registration.stage = 'identity';
    show(index);
  });

  show(0, '', false);
})();
