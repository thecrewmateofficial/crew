import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { jobs as builtInJobs, jobBySlug } from '../../data/careers';
import { contact } from '../../data/site';
import { validateApplication, checkResume, EXPERIENCE, NOTICE, OPEN_APPLICATION } from '../../../server/careers.js';
import { Label, Display, Arrow } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import NotFound from '../common/NotFound';
import { useEditorial } from '../../lib/editorial';

/* Taken from the benefits listed on the roles in src/data/careers.js. */
const PERKS = [
  ['Flexible hours', 'Plan your day around the work, not the clock.'],
  ['Real projects', 'Websites, campaigns and automations for live businesses.'],
  ['Learn across crews', 'Technology, growth and AI sit in one team.'],
  ['Mentorship', 'Interns work beside experienced crew members, with a path to full time.'],
];

const HOW = [
  ['Apply', 'Send your CV for an open role, or an open application if none fits yet.'],
  ['We read it', 'Our hiring team reads every application, not a keyword filter.'],
  ['We talk', 'If your profile fits, we call you to talk about the role and the work.'],
];

/** Openings from the database when it answers, the built-in list otherwise. */
function useJobs() {
  const [list, setList] = useState(builtInJobs);
  useEffect(() => {
    let alive = true;
    fetch('/api/jobs').then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (alive && d?.ok && Array.isArray(d.jobs) && d.jobs.length) setList(d.jobs);
    }).catch(() => {});
    return () => { alive = false; };
  }, []);
  return list;
}

export function Careers() {
  useEditorial();
  const list = useJobs();
  const teams = useMemo(() => [...new Set(list.map((j) => j.team).filter(Boolean))], [list]);
  const openings = list.reduce((n, j) => n + (Number(j.openings) || 0), 0);

  return (
    <div className="e cm-careers">
      <PageMeta
        path="/careers"
        title="Software &amp; Marketing Jobs in Chennai | Crewmate Careers"
        description="Open roles at Crewmate, a software and digital marketing company in Chennai — frontend, backend, design, content and sales. Not a shipping or crewing agency."
        socialTitle="Careers at Crewmate"
      />
      <section className="epage epage--careers" data-chapter="Careers" aria-labelledby="cm-careers-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-careers-title" boot className="edisplay--page" lines={['Join', { t: 'the crew.', i: true }]} />
          <p className="elede epage__lede" data-split>
            We plan, build and run the technology, marketing and automation behind businesses across India. If you would rather
            own the outcome than wait for a ticket, there is a seat for you in Chennai.
          </p>
          <p className="ework-page__count" data-rise><b>{list.length}</b> roles <em>open now</em>{openings > 0 && <> · <b>{openings}</b> openings</>}</p>
        </div>
      </section>

      <section className="esec" id="roles" data-chapter="Open roles" aria-labelledby="cm-roles-title">
        <div className="ewrap">
          <header className="ehead ehead--split">
            <div>
              <Label n="01">Open roles</Label>
              <h2 className="etitle etitle--xl" id="cm-roles-title" data-split>Roles open <em>right now.</em></h2>
            </div>
            {teams.length > 0 && <p className="cm-roles__teams" data-rise>{teams.join(' · ')}</p>}
          </header>
          <ol className="cm-roles">
            {list.map((job, i) => (
              <li key={job.slug} data-rise>
                <Link to={`/careers/${job.slug}`} className="cm-role" data-cursor="enter">
                  <span className="cm-role__n">( {String(i + 1).padStart(2, '0')} )</span>
                  <span className="cm-role__main">
                    <b>{job.title}</b>
                    <small>{job.team} crew · {job.location}</small>
                  </span>
                  <span className="cm-role__meta">
                    <span>{job.type}</span>
                    <span>{job.experience}</span>
                    {job.openings ? <span>{job.openings} openings</span> : null}
                  </span>
                  <span className="cm-role__go"><span>View role</span><i className="ebtn__dot" aria-hidden="true"><Arrow /></i></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="esec esec--paper2" data-chapter="How hiring works" aria-labelledby="cm-hire-title">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="02">How hiring works</Label>
          <h2 className="etitle etitle--xl" id="cm-hire-title" data-split>Three steps, <em>and a real reply.</em></h2>
        </div>
        <div className="ewrap cm-philo">
          {HOW.map(([t, b], i) => (
            <div className="cm-philo__item" key={t} data-rise>
              <span>( {String(i + 1).padStart(2, '0')} )</span>
              <h3>{t}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="esec cm-apply-open" id="apply" data-chapter="Open application" aria-labelledby="cm-open-title">
        <div className="ewrap cm-jobgrid">
          <div className="cm-open__side">
            <Label n="03">Not the right role?</Label>
            <h2 className="etitle etitle--xl" id="cm-open-title" data-split>Send your CV <em>anyway.</em></h2>
            <p className="elede" data-rise>We hire when we meet the right person. Send an open application and we will keep it on file for the next opening that fits.</p>
            <ul className="cm-perks">
              {PERKS.map(([t, b], i) => (
                <li key={t} data-rise style={{ '--i': i }}><span>( {String(i + 1).padStart(2, '0')} )</span><b>{t}</b><p>{b}</p></li>
              ))}
            </ul>
            {contact.email
              ? <p className="cm-open__mail" data-rise>Prefer email? Send your CV to <a href={`mailto:${contact.email}?subject=${encodeURIComponent('Open application')}`} className="elink">{contact.email}</a></p>
              : <p className="cm-open__mail" data-rise>Rather talk first? <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="elink">Message us on WhatsApp</a></p>}
          </div>
          <div className="cm-apply" data-rise>
            <ApplyForm role={OPEN_APPLICATION} />
          </div>
        </div>
      </section>
    </div>
  );
}

/** A role from the built-in list, or one added in the admin dashboard. */
function useJob(slug) {
  const builtIn = jobBySlug(slug);
  const [state, setState] = useState({ job: builtIn, done: Boolean(builtIn) });
  useEffect(() => {
    let alive = true;
    fetch('/api/jobs').then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!alive) return;
      const live = d?.ok && Array.isArray(d.jobs) ? d.jobs.find((j) => j.slug === slug) : null;
      setState({ job: live || builtIn, done: true });
    }).catch(() => { if (alive) setState({ job: builtIn, done: true }); });
    return () => { alive = false; };
  }, [slug, builtIn]);
  return state;
}

export function Job() {
  const { slug } = useParams();
  const { job, done } = useJob(slug);
  if (!job) return done ? <NotFound /> : <div className="e cm-careers" style={{ minHeight: '80vh' }} aria-busy="true" />;
  return <JobView job={job} />;
}

function JobView({ job }) {
  useEditorial();
  const facts = [
    ['Crew', job.team], ['Location', job.location], ['Type', job.type], ['Experience', job.experience],
    ['Qualification', job.degree], ['Openings', job.openings], ['Hours', job.hours], ['Work week', job.days],
  ].filter(([, v]) => v);

  return (
    <div className="e cm-careers">
      <PageMeta
        path={`/careers/${job.slug}`}
        title={`${job.title}, ${job.location} | Careers at Crewmate`}
        description={`${job.tagline} ${job.type}, ${job.experience}, ${job.location}. Apply online with your CV.`}
        socialTitle={`${job.title} | Careers at Crewmate`}
      />
      <section className="esec cm-jobhead" aria-labelledby="cm-job-title">
        <div className="ewrap">
          <nav className="cm-crumbs" aria-label="Breadcrumb"><Link to="/careers">Careers</Link><span>/</span><span>{job.team} crew</span></nav>
          <h1 className="cm-job__title" id="cm-job-title">{job.title}</h1>
          <p className="elede">{job.tagline}</p>
          <dl className="cm-job__facts">
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="esec cm-jobbody" aria-label="About the role and application">
        <div className="ewrap cm-jobgrid">
          <div className="cm-job__text">
            <h2>What you will do</h2>
            <ul>{(job.duties || []).map((d) => <li key={d}>{d}</li>)}</ul>
            <h2>Skills we look for</h2>
            {job.skills?.length > 0 && <ul className="cm-job__skills">{job.skills.map((d) => <li key={d}>{d}</li>)}</ul>}
            {job.benefits?.length > 0 && (<><h2>What you get</h2><ul>{job.benefits.map((d) => <li key={d}>{d}</li>)}</ul></>)}
            <p className="cm-job__back"><Link to="/careers" className="elink">All open roles <Arrow /></Link></p>
          </div>
          <aside className="cm-apply" id="apply" aria-labelledby="cm-apply-title">
            <p className="cm-apply__eyebrow">Apply for this role</p>
            <h2 id="cm-apply-title">{job.title}</h2>
            <ApplyForm role={job.title} />
          </aside>
        </div>
      </section>
    </div>
  );
}

const YEARS = (() => { const y = new Date().getFullYear(); return Array.from({ length: 30 }, (_, i) => String(y - i)); })();

function F({ label, error, optional, children, wide }) {
  return (
    <label className={`xf${error ? ' has-error' : ''}${wide ? ' xf--wide' : ''}`}>
      <span className="xf__label">{label}{optional && <em>Optional</em>}</span>
      {children}
      {error && <span className="xf__error" role="alert">{error}</span>}
    </label>
  );
}

/** Application form: posts multipart to /api/apply (functions/api/apply.js). */
export function ApplyForm({ role }) {
  const empty = { name: '', email: '', phone: '', city: '', degree: '', yearPassed: '', experience: '', notice: '', currentSalary: '', expectedSalary: '', portfolio: '', note: '' };
  const [v, setV] = useState(empty);
  const [file, setFile] = useState(null);
  const [hp, setHp] = useState('');
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ s: 'idle' });
  const fileRef = useRef(null);
  const set = (k) => (e) => { setV((x) => ({ ...x, [k]: e.target.value })); setErrors((x) => ({ ...x, [k]: undefined })); };

  const submit = async (e) => {
    e.preventDefault();
    const checked = validateApplication({ ...v, role }, []);
    const errs = { ...checked.errors };
    const fe = checkResume(file);
    if (fe) errs.resume = fe;
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setState({ s: 'sending' });
    const body = new FormData();
    Object.entries({ ...checked.values, role }).forEach(([k, val]) => body.append(k, val));
    body.append('resume', file);
    body.append('hp_notes', hp);
    try {
      const res = await fetch('/api/apply', { method: 'POST', body });
      const d = await res.json().catch(() => ({}));
      if (res.ok && d.ok) { setState({ s: 'sent', id: d.applicationId }); setV(empty); setFile(null); if (fileRef.current) fileRef.current.value = ''; return; }
      if (d.errors) setErrors(d.errors);
      setState({ s: 'error', code: d.code || res.status });
    } catch {
      setState({ s: 'error', code: 'network' });
    }
  };

  if (state.s === 'sent') {
    return (
      <div className="cm-apply__done" role="status">
        <p className="cm-apply__eyebrow">Application received</p>
        <p className="cm-apply__ref">{state.id}</p>
        <p>Thank you. A confirmation is on its way to your inbox. If your profile fits, our hiring team will contact you about the next step.</p>
      </div>
    );
  }

  const fresher = v.experience === 'Fresher';
  return (
    <form className="xform cm-applyform" onSubmit={submit} noValidate>
      <div className="xform__row">
        <F label="Full name" error={errors.name}><input type="text" autoComplete="name" value={v.name} onChange={set('name')} required /></F>
        <F label="Email" error={errors.email}><input type="email" autoComplete="email" value={v.email} onChange={set('email')} required /></F>
      </div>
      <div className="xform__row">
        <F label="Mobile number" error={errors.phone}><input type="tel" inputMode="numeric" autoComplete="tel" placeholder="98765 43210" value={v.phone} onChange={set('phone')} required /></F>
        <F label="Current city" error={errors.city}><input type="text" autoComplete="address-level2" value={v.city} onChange={set('city')} required /></F>
      </div>
      <div className="xform__row">
        <F label="Highest qualification" error={errors.degree}><input type="text" placeholder="B.E. Computer Science" value={v.degree} onChange={set('degree')} required /></F>
        <F label="Year of passing" error={errors.yearPassed}>
          <select value={v.yearPassed} onChange={set('yearPassed')} required><option value="" disabled>Choose year</option>{YEARS.map((y) => <option key={y}>{y}</option>)}</select>
        </F>
      </div>
      <div className="xform__row">
        <F label="Experience" error={errors.experience}>
          <select value={v.experience} onChange={set('experience')} required><option value="" disabled>Choose one</option>{EXPERIENCE.map((x) => <option key={x}>{x}</option>)}</select>
        </F>
        {!fresher && (
          <F label="Notice period" optional error={errors.notice}>
            <select value={v.notice} onChange={set('notice')}><option value="">Choose one</option>{NOTICE.map((x) => <option key={x}>{x}</option>)}</select>
          </F>
        )}
      </div>
      <div className="xform__row">
        {!fresher && <F label="Current salary (per year)" optional><input type="text" placeholder="₹" value={v.currentSalary} onChange={set('currentSalary')} /></F>}
        <F label="Expected salary (per year)" error={errors.expectedSalary}><input type="text" placeholder="₹" value={v.expectedSalary} onChange={set('expectedSalary')} required /></F>
      </div>
      <F label="Portfolio, GitHub or LinkedIn" optional><input type="url" inputMode="url" placeholder="https://" value={v.portfolio} onChange={set('portfolio')} /></F>
      <F label="CV (PDF or Word, under 5 MB)" error={errors.resume}>
        <span className={`cm-drop${file ? ' has-file' : ''}`}>
          <input ref={fileRef} className="cm-file" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(e) => { setFile(e.target.files?.[0] || null); setErrors((x) => ({ ...x, resume: undefined })); }} required />
          <span className="cm-drop__ic" aria-hidden="true">{file ? '✓' : '↑'}</span>
          <span className="cm-drop__t"><b>{file ? file.name : 'Upload your CV'}</b><small>{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB · click to change` : 'Click or drop a file here'}</small></span>
        </span>
      </F>
      <F label="Anything you want us to know" optional><textarea rows="3" value={v.note} onChange={set('note')} /></F>
      <div className="xf__hp" aria-hidden="true"><label>Leave this empty<input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label></div>
      <button className="xform__submit" type="submit" disabled={state.s === 'sending'} data-cursor="hover">
        {state.s === 'sending' ? 'Sending your application…' : 'Submit application'}
      </button>
      {state.s === 'error' && (
        <p className="xf__error" role="alert">
          {state.code === 'invalid'
            ? 'Please check the highlighted fields.'
            : contact.email
              ? <>We could not send it just now. Please try again, or email your CV to <a href={`mailto:${contact.email}?subject=${encodeURIComponent(`Application: ${role}`)}`}>{contact.email}</a>.</>
              : <>We could not send it just now. Please try again, or <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">send it over WhatsApp</a>.</>}
        </p>
      )}
      <p className="xform__fine">We use your details only to consider you for roles at Crewmate.</p>
    </form>
  );
}
