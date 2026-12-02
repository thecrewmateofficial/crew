/*
 * Crewmate admin dashboard. Plain JS, no build step.
 * Talks to /api/admin/* with the session cookie set at sign-in. Every value
 * from the database is written with textContent, never as HTML.
 */
(() => {
  const $ = (s) => document.querySelector(s);
  const API = '/api/admin';
  const state = { tab: 'leads', rows: [], summary: null, current: null, selected: new Set() };

  const TABS = {
    leads: {
      cols: [['created_at', 'Received'], ['name', 'Name'], ['company', 'Business'], ['phone', 'Phone'], ['requirement', 'Looking for'], ['source', 'Form'], ['status', 'Status']],
      search: ['id', 'name', 'company', 'phone', 'email', 'requirement', 'details', 'industry'],
      labels: {
        id: 'Lead ID', created_at: 'Received (IST)', name: 'Name', phone: 'Phone / WhatsApp', email: 'Email', company: 'Business',
        requirement: 'Looking for', website: 'Website', industry: 'Industry', budget: 'Budget', timeline: 'Timeline', details: 'Details',
        source: 'Form', landing_page: 'Landing page', referrer: 'Referrer', utm_source: 'UTM source', utm_medium: 'UTM medium',
        utm_campaign: 'UTM campaign', utm_content: 'UTM content', utm_term: 'UTM term', notes: 'Site notes', status: 'Status',
      },
      hidden: ['submission_key', 'admin_notes'],
    },
    applications: {
      cols: [['created_at', 'Received'], ['name', 'Name'], ['role', 'Role'], ['phone', 'Phone'], ['email', 'Email'], ['experience', 'Experience'], ['status', 'Status']],
      search: ['id', 'name', 'role', 'phone', 'email', 'city', 'degree'],
      labels: {
        id: 'Application', created_at: 'Received (IST)', role: 'Role', name: 'Name', email: 'Email', phone: 'Phone', city: 'City',
        degree: 'Qualification', year_passed: 'Year passed', experience: 'Experience', notice: 'Notice period',
        current_salary: 'Current salary', expected_salary: 'Expected salary', portfolio: 'Portfolio', note: 'Note',
        resume_name: 'CV file', resume_size: 'CV size', status: 'Status',
      },
      hidden: ['resume_key', 'resume_type'],
    },
    jobs: {
      cols: [['title', 'Role'], ['team', 'Team'], ['location', 'Location'], ['job_type', 'Type'], ['openings', 'Openings'], ['is_open', 'Status']],
      search: ['title', 'team', 'location', 'slug'],
      key: 'slug',
    },
  };

  /* ---------- helpers ---------- */
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) n.setAttribute(k, v === true ? '' : v);
    });
    kids.flat().forEach((c) => n.append(c instanceof Node ? c : document.createTextNode(c ?? '')));
    return n;
  };

  let toastTimer;
  const toast = (msg) => {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2600);
  };

  async function api(path, body) {
    const res = await fetch(`${API}/${path}`, body === undefined
      ? { credentials: 'same-origin' }
      : { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-Crewmate-Admin': '1' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({ ok: false }));
    if (res.status === 401 && path !== 'login') { showLogin(); throw new Error('signed out'); }
    if (!res.ok || !data.ok) { const e = new Error(data.code || `HTTP ${res.status}`); e.code = data.code; e.data = data; throw e; }
    return data;
  }

  const safeUrl = (v) => (/^https?:\/\//i.test(String(v || '')) ? String(v) : null);
  const digits = (v) => String(v || '').replace(/\D/g, '');

  /* ---------- sign in ---------- */
  function showLogin() {
    $('#app').hidden = true;
    $('#drawer').hidden = true;
    $('#login').hidden = false;
    $('#login-form [name=email]').focus();
  }

  $('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const btn = f.querySelector('button');
    $('#login-err').textContent = '';
    btn.disabled = true;
    try {
      await api('login', { email: f.email.value, password: f.password.value });
      f.password.value = '';
      await start();
    } catch (err) {
      $('#login-err').textContent = {
        wrong_credentials: 'That email and password do not match.',
        too_many_attempts: 'Too many attempts. Try again in 15 minutes.',
        not_configured: 'The admin sign-in is not set up yet (ADMIN_EMAIL and ADMIN_PASSWORD_HASH).',
      }[err.code] || 'Could not sign in. Try again.';
    } finally {
      btn.disabled = false;
    }
  });

  $('#logout').addEventListener('click', async () => {
    await api('logout', {}).catch(() => {});
    showLogin();
  });

  /* ---------- dashboard ---------- */
  async function start() {
    const me = await api('me');
    $('#me').textContent = me.email;
    $('#login').hidden = true;
    $('#app').hidden = false;
    await loadSummary();
    await loadTab(state.tab);
  }

  async function loadSummary() {
    const s = await api('summary');
    state.summary = s;
    const stats = [[s.newLeads, 'New leads'], [s.leads, 'All leads'], [s.newApplications, 'New applications'], [s.applications, 'All applications'], [s.openRoles, 'Open roles']];
    $('#stats').replaceChildren(...stats.map(([n, l]) => el('div', { class: 'stat' }, el('b', {}, String(n)), el('span', {}, l))));
    document.querySelectorAll('[data-count]').forEach((b) => { b.textContent = s[b.dataset.count] ? String(s[b.dataset.count]) : ''; });
  }

  async function loadTab(tab) {
    state.tab = tab;
    document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    const filter = $('#filter');
    const statuses = tab === 'leads' ? state.summary?.leadStatuses : tab === 'applications' ? state.summary?.applicationStatuses : ['Open', 'Closed'];
    filter.replaceChildren(el('option', { value: '' }, 'All statuses'), ...(statuses || []).map((s) => el('option', { value: s }, s)));
    $('#csv').hidden = tab === 'jobs';
    $('#add-role').hidden = tab !== 'jobs';
    state.selected.clear();
    syncSelection();
    $('#csv').href = `${API}/${tab}?format=csv`;
    $('#q').value = '';
    const data = await api(tab);
    state.rows = data.rows;
    render();
  }

  function render() {
    const conf = TABS[state.tab];
    const q = $('#q').value.trim().toLowerCase();
    const f = $('#filter').value;
    const rows = state.rows.filter((r) => {
      if (f) {
        const st = state.tab === 'jobs' ? (r.is_open ? 'Open' : 'Closed') : r.status;
        if (st !== f) return false;
      }
      return !q || conf.search.some((k) => String(r[k] ?? '').toLowerCase().includes(q));
    });

    const keyOf = (r) => String(r[conf.key || 'id']);
    const all = el('input', { type: 'checkbox', 'aria-label': 'Select all',
      onclick: (e) => { e.stopPropagation(); rows.forEach((r) => (e.target.checked ? state.selected.add(keyOf(r)) : state.selected.delete(keyOf(r)))); render(); } });
    all.checked = rows.length > 0 && rows.every((r) => state.selected.has(keyOf(r)));
    $('#table thead').replaceChildren(el('tr', {}, el('th', { class: 'sel' }, all), conf.cols.map(([, l]) => el('th', {}, l)), state.tab === 'jobs' ? el('th', {}, '') : []));
    $('#table tbody').replaceChildren(...rows.map((r) => {
      const box = el('input', { type: 'checkbox', 'aria-label': 'Select row',
        onclick: (e) => { e.stopPropagation(); if (e.target.checked) state.selected.add(keyOf(r)); else state.selected.delete(keyOf(r)); syncSelection(); e.target.closest('tr').classList.toggle('is-selected', e.target.checked); } });
      box.checked = state.selected.has(keyOf(r));
      const cells = [el('td', { class: 'sel', onclick: (e) => e.stopPropagation() }, box), ...conf.cols.map(([k]) => {
        if (k === 'status') return el('td', {}, el('span', { class: `pill pill--${String(r.status).replace(/\s/g, '')}` }, r.status));
        if (k === 'is_open') return el('td', {}, el('span', { class: `pill pill--${r.is_open ? 'open' : 'closed'}` }, r.is_open ? 'Open' : 'Closed'));
        return el('td', { class: 'wrap' }, String(r[k] ?? ''));
      })];
      if (state.tab === 'jobs') {
        cells.push(el('td', {}, el('button', {
          type: 'button',
          class: 'btn btn--ghost',
          onclick: async (e) => {
            e.stopPropagation();
            await api('job', { slug: r.slug, open: !r.is_open });
            r.is_open = r.is_open ? 0 : 1;
            toast(`${r.title} is now ${r.is_open ? 'open' : 'closed'}`);
            render();
            loadSummary();
          },
        }, r.is_open ? 'Close role' : 'Reopen')));
        return el('tr', { class: box.checked ? 'is-selected' : '', onclick: () => openRole(r.slug) }, cells);
      }
      return el('tr', { class: box.checked ? 'is-selected' : '', onclick: () => openDetail(r) }, cells);
    }));
    $('#empty').hidden = rows.length > 0;
    syncSelection();
  }

  function syncSelection() {
    const n = state.selected.size;
    const b = $('#del-sel');
    b.hidden = n === 0;
    b.textContent = `Delete ${n} selected`;
  }

  const NOUN = { leads: ['lead', 'leads'], applications: ['application', 'applications'], jobs: ['role', 'roles'] };

  /** Permanent delete, after a plain confirmation. Applications take their CV with them. */
  async function removeRows(table, ids) {
    const [one, many] = NOUN[table];
    const what = ids.length === 1 ? `this ${one}` : `${ids.length} ${many}`;
    const extra = table === 'applications' ? ' Their CVs are deleted too.' : '';
    if (!window.confirm(`Delete ${what} permanently?${extra} This cannot be undone.`)) return false;
    const d = await api('delete', { table, ids });
    toast(`Deleted ${d.removed} ${d.removed === 1 ? one : many}`);
    state.selected.clear();
    closeDrawer();
    await loadSummary();
    await loadTab(table);
    return true;
  }

  /* ---------- detail ---------- */
  function openDetail(r) {
    state.current = r;
    const isLead = state.tab === 'leads';
    const conf = TABS[state.tab];
    $('#drawer-title').textContent = `${r.name || 'Unnamed'} · ${r.id}`;

    const statuses = isLead ? state.summary.leadStatuses : state.summary.applicationStatuses;
    const select = el('select', { 'aria-label': 'Status' }, statuses.map((s) => el('option', { value: s, selected: s === r.status }, s)));
    const save = el('button', {
      type: 'button',
      class: 'btn btn--dark',
      onclick: async () => {
        await api('status', { table: state.tab, id: r.id, status: select.value });
        r.status = select.value;
        toast('Status saved');
        render();
        loadSummary();
      },
    }, 'Save status');

    const contact = [];
    const phone = digits(r.phone);
    if (phone) {
      contact.push(el('a', { class: 'btn btn--ghost', href: `tel:+${phone.length === 10 ? `91${phone}` : phone}` }, 'Call'));
      contact.push(el('a', { class: 'btn btn--ghost', href: `https://wa.me/${phone.length === 10 ? `91${phone}` : phone}`, target: '_blank', rel: 'noopener' }, 'WhatsApp'));
    }
    if (r.email) contact.push(el('a', { class: 'btn btn--ghost', href: `mailto:${r.email}` }, 'Email'));
    if (!isLead && r.resume_key) contact.push(el('a', { class: 'btn btn--dark', href: `${API}/resume?id=${encodeURIComponent(r.id)}` }, 'Download CV'));

    const actions = [el('div', { class: 'row' }, select, save), contact.length ? el('div', { class: 'row' }, contact) : []];
    if (isLead) {
      const notes = el('textarea', { placeholder: 'Your notes on this lead (only the team sees these)' });
      notes.value = r.admin_notes || '';
      actions.push(el('label', {}, 'Team notes'), notes, el('div', { class: 'row' }, el('button', {
        type: 'button',
        class: 'btn btn--ghost',
        onclick: async () => {
          await api('notes', { id: r.id, notes: notes.value });
          r.admin_notes = notes.value;
          toast('Notes saved');
        },
      }, 'Save notes')));
    }
    actions.push(el('div', { class: 'danger-zone' },
      el('span', {}, `Remove this ${isLead ? 'lead' : 'application'} and everything saved with it.`),
      el('button', { type: 'button', class: 'btn btn--danger', onclick: () => removeRows(state.tab, [r.id]).catch(() => toast('Could not delete')) }, 'Delete')));
    $('#actions').replaceChildren(...actions.flat());

    const items = Object.entries(r).filter(([k, v]) => !conf.hidden.includes(k) && v !== null && String(v).trim() !== '');
    $('#fields').replaceChildren(...items.flatMap(([k, v]) => {
      const url = safeUrl(v);
      const value = k === 'resume_size' ? `${Math.round(Number(v) / 1024)} KB` : String(v);
      return [el('dt', {}, conf.labels[k] || k), el('dd', {}, url ? el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, value) : value)];
    }));
    $('#drawer').hidden = false;
    $('#close').focus();
  }

  /* ---------- roles: add and edit ---------- */
  const ROLE_FIELDS = [
    ['title', 'Role title', 'input'], ['slug', 'Web address', 'input', 'crewmate.in/careers/…  Leave empty to make one from the title.'],
    ['team', 'Crew', 'input', 'Technology, Growth, Intelligence…'], ['location', 'Location', 'input', 'Chennai, Trichy'],
    ['job_type', 'Type', 'input', 'Full Time, Internship…'], ['experience', 'Experience', 'input', '0 to 2 years'],
    ['degree', 'Qualification', 'input'], ['openings', 'Openings', 'number'],
    ['hours', 'Hours', 'input', '10:30 AM to 6:30 PM'], ['days', 'Work week', 'input', '5 Days'],
    ['tagline', 'One-line summary', 'textarea'],
    ['duties', 'What they will do', 'lines', 'One per line'], ['skills', 'Skills', 'lines', 'One per line'],
    ['benefits', 'What they get', 'lines', 'One per line (optional)'], ['sort', 'Order on the page', 'number', 'Lower shows first'],
  ];

  async function openRole(slug) {
    let role = { is_open: 1, openings: 1, sort: 0, duties: [], skills: [], benefits: [] };
    if (slug) role = (await api(`role?slug=${encodeURIComponent(slug)}`)).role;
    state.current = role;
    $('#drawer-title').textContent = slug ? `Edit role · ${role.title}` : 'Add a role';
    $('#fields').replaceChildren();

    const inputs = {};
    const errs = {};
    const form = el('form', { class: 'roleform', novalidate: true });
    const pairs = [];
    ROLE_FIELDS.forEach(([k, label, kind, hint]) => {
      const v = role[k];
      const input = kind === 'textarea' || kind === 'lines'
        ? el('textarea', { name: k, placeholder: hint || '' })
        : el('input', { name: k, type: kind === 'number' ? 'number' : 'text', placeholder: hint || '' });
      input.value = kind === 'lines' ? (v || []).join('\n') : (v ?? '');
      inputs[k] = input;
      errs[k] = el('span', { class: 'err' });
      pairs.push(el('label', {}, label, kind === 'lines' && hint ? el('small', {}, hint) : [], input, errs[k]));
    });
    const open = el('input', { type: 'checkbox', name: 'is_open' });
    open.checked = Boolean(role.is_open);
    const half = (a, b) => el('div', { class: 'two' }, a, b);
    form.append(pairs[0], pairs[1], half(pairs[2], pairs[3]), half(pairs[4], pairs[5]), half(pairs[6], pairs[7]), half(pairs[8], pairs[9]),
      pairs[10], pairs[11], pairs[12], pairs[13], pairs[14],
      el('label', { class: 'check' }, open, 'Show this role on the careers page'),
      el('div', { class: 'row' }, el('button', { type: 'submit', class: 'btn btn--dark' }, slug ? 'Save changes' : 'Add role')));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      Object.values(errs).forEach((x) => { x.textContent = ''; });
      const body = { original: slug || '', is_open: open.checked };
      ROLE_FIELDS.forEach(([k, , kind]) => { body[k] = kind === 'lines' ? inputs[k].value.split('\n') : inputs[k].value; });
      try {
        const d = await api('role', body);
        toast(slug ? 'Role saved' : 'Role added');
        closeDrawer();
        await loadSummary();
        await loadTab('jobs');
        return d;
      } catch (err) {
        Object.entries(err.data?.errors || {}).forEach(([k, m]) => { if (errs[k]) errs[k].textContent = m; });
        toast('Check the highlighted fields');
        return null;
      }
    });

    const actions = [form];
    if (slug) {
      actions.push(el('div', { class: 'danger-zone' },
        el('span', {}, 'Remove this role from the site. Applications already received stay.'),
        el('button', { type: 'button', class: 'btn btn--danger', onclick: () => removeRows('jobs', [slug]).catch(() => toast('Could not delete')) }, 'Delete role')));
    }
    $('#actions').replaceChildren(...actions);
    $('#drawer').hidden = false;
    inputs.title.focus();
  }

  const closeDrawer = () => { $('#drawer').hidden = true; };
  $('#close').addEventListener('click', closeDrawer);
  $('#drawer').addEventListener('click', (e) => { if (e.target.id === 'drawer') closeDrawer(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => loadTab(b.dataset.tab).catch(() => {})));
  $('#q').addEventListener('input', render);
  $('#filter').addEventListener('change', render);
  $('#add-role').addEventListener('click', () => openRole(null).catch(() => {}));
  $('#del-sel').addEventListener('click', () => removeRows(state.tab, [...state.selected]).catch(() => toast('Could not delete')));
  $('#refresh').addEventListener('click', async () => { await loadSummary(); await loadTab(state.tab); toast('Up to date'); });

  start().catch(showLogin);
})();
