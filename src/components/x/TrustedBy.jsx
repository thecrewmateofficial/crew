import { Link } from 'react-router-dom';
import { projects } from '../../data/portfolio';
import { featuredWork, logoWall } from '../../data/brand';
import { Label, StartButton } from './Blocks';

const LOGOS = Object.fromEntries(logoWall.map((l) => [l.id, l]));
const initials = (name) => name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

/**
 * Trusted by: every client brand with the founder or team behind it.
 * Names, roles and photos come from src/data/portfolio.js.
 */
export default function TrustedBy() {
  const list = featuredWork.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  return (
    <section className="esec xtrust" data-chapter="Trusted by" aria-labelledby="xtrust-title">
      <div className="ewrap">
        <header className="ehead xtrust__head">
          <Label>Trusted by</Label>
          <h2 className="etitle etitle--xl" id="xtrust-title" data-split>Founders and brands <em>who build with us.</em></h2>
        </header>
        <ul className="xtrust__grid">
          {list.map((p, i) => {
            const logo = LOGOS[p.id];
            const f = p.founder || {};
            const person = f.image && f.name !== p.name;
            return (
              <li key={p.id} className="xtrust__card" style={{ '--i': i }} data-rise>
                <Link to="/work" className="xtrust__link" data-cursor="hover" aria-label={`${p.name}, ${p.category}`}>
                  <span className={`xtrust__brand${logo?.dark ? ' is-dark' : ''}${!logo && f.image ? ' is-photo' : ''}`}>
                    {logo && <img src={`/logos/${p.id}.webp`} alt="" loading="lazy" decoding="async" />}
                    {!logo && f.image && <img src={f.image} alt="" loading="lazy" decoding="async" />}
                    {!logo && !f.image && <b>{p.name}</b>}
                  </span>
                  <span className="xtrust__who">
                    <span className="xtrust__av">
                      {f.image ? <img src={f.image} alt="" width="40" height="40" loading="lazy" decoding="async" /> : <i>{initials(p.name)}</i>}
                    </span>
                    <span className="xtrust__t">
                      <b>{person ? f.name : p.name}</b>
                      <small>{person ? p.name : f.role || p.category}</small>
                    </span>
                  </span>
                  <span className="xtrust__cat">{p.category}</span>
                </Link>
              </li>
            );
          })}
          <li className="xtrust__card xtrust__card--you" data-rise>
            <span className="xtrust__you">
              <b>Your brand, <em>next.</em></b>
              <StartButton source="Trusted by" requirement="Not sure yet, need guidance">Let’s talk</StartButton>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
