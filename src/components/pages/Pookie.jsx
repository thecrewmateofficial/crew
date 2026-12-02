import { Label, Display, Arrow, StartButton, FinalCta } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { useEditorial } from '../../lib/editorial';

/*
 * Campaign case study: the Valentine's Day campaign the crew ran for Error
 * Makes Clever, built around the Pookie Couple website. Facts come from the
 * campaign itself (the live site, the ₹14 workshop offer, influencer
 * marketing). No reach or sales figures are stated because none are
 * published; add them here only from real campaign data.
 */

const SITE = 'https://pookiecouple.com/';

const STEPS = [
  ['Story', 'You type your name and your partner’s. The quiz is now about the two of you.'],
  ['Questions', 'You write questions only your partner should know: where you met, the first film, the song.'],
  ['Reveal', 'You add a message that appears at the end, then share the link. Your partner plays, and the reveal lands.'],
];

const CREWS = [
  ['Growth crew', 'Your CMO', 'Found the angle, shaped the ₹14 offer and ran the influencer push.'],
  ['Technology crew', 'Your CTO', 'Designed, built and shipped the Pookie Couple site in time for the date.'],
  ['One crew', 'One plan', 'Strategy and product planned together, so the idea and the build never drifted apart.'],
];

export default function Pookie() {
  useEditorial();
  return (
    <div className="e cm-pookie">
      <PageMeta
        path="/campaigns/pookie-couple"
        title="Pookie Couple: a Valentine’s campaign that turned couples into buyers | Crewmate"
        description="How Crewmate turned Valentine’s Day into a demand campaign for Error Makes Clever: a shareable love-quiz website, a ₹14 workshop offer and influencer marketing, planned and built by one crew."
        socialTitle="Pookie Couple campaign | Crewmate"
      />

      <section className="epage cm-pookie__hero" data-chapter="Campaign" aria-labelledby="cm-pookie-title">
        <div className="cm-pookie__float" aria-hidden="true">
          <img className="cm-pookie__f cm-pookie__f--a" src="/campaigns/pookie/mobile.jpg" alt="" decoding="async" />
          <img className="cm-pookie__f cm-pookie__f--b" src="/campaigns/pookie/love-message.png" alt="" decoding="async" />
          <img className="cm-pookie__f cm-pookie__f--c" src="/shots/errormakesclever-card.webp" alt="" decoding="async" />
        </div>
        <div className="ewrap ecenter epage__in">
          <p className="cm-pookie__kicker" data-rise>Campaign · Error Makes Clever · Valentine’s Day</p>
          <Display as="h1" id="cm-pookie-title" boot className="edisplay--page" lines={['Turning', { t: 'couples', i: true }, 'into buyers.']} />
          <p className="elede epage__lede" data-split>
            Everyone was marketing to people already shopping. We marketed to people in love. A love-quiz website, a ₹14
            workshop and a wave of creators turned Valentine’s Day into a way in for an edtech brand.
          </p>
          <div className="ectas" data-rise>
            <a className="ebtn" href={SITE} target="_blank" rel="noopener noreferrer" data-cursor="hover"><span>Play Pookie Couple</span><i className="ebtn__dot" aria-hidden="true"><Arrow /></i></a>
          </div>
        </div>
      </section>

      <section className="esec cm-pookie__facts" aria-label="Campaign at a glance">
        <div className="ewrap">
          <dl className="cm-facts" data-rise>
            <div><dt>Client</dt><dd>Error Makes Clever, career tech education</dd></div>
            <div><dt>Moment</dt><dd>Valentine’s Day</dd></div>
            <div><dt>Ingredients</dt><dd>A web experience, a ₹14 offer, influencer marketing</dd></div>
            <div><dt>Crews</dt><dd>Growth and Technology</dd></div>
          </dl>
        </div>
      </section>

      <section className="esec" data-chapter="The challenge" aria-labelledby="cm-pk-1">
        <div className="ewrap cm-split">
          <div>
            <Label n="01">The challenge</Label>
            <h2 className="etitle etitle--xl" id="cm-pk-1" data-split>The crowded part of <em>the market.</em></h2>
          </div>
          <div className="cm-split__body" data-rise>
            <p>Error Makes Clever teaches career skills to students who want a job in tech. Most course marketing chases the same people: the ones already searching for a course.</p>
            <p>That audience is real, but it is also where every competitor spends. Bids go up, messages blur together, and a good brand becomes one more ad in a feed full of them.</p>
          </div>
        </div>
      </section>

      <section className="esec esec--night cm-pookie__quote" aria-labelledby="cm-pk-2">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="02" className="elabel--light">The insight</Label>
          <p className="estatement" id="cm-pk-2" data-split>Your next customer isn’t interested in your product. <em>Yet.</em></p>
          <p className="elede" data-rise>Big brands do not wait for demand; they create it. And far fewer brands compete for the attention of people who are not shopping, so that attention is easier to earn.</p>
        </div>
      </section>

      <section className="esec" data-chapter="The idea" aria-labelledby="cm-pk-3">
        <div className="ewrap cm-split cm-split--media">
          <div>
            <Label n="03">The idea</Label>
            <h2 className="etitle etitle--xl" id="cm-pk-3" data-split>A love quiz, <em>built to be shared.</em></h2>
            <p className="elede" data-rise>
              Pookie Couple lets anyone make a personalised love quiz for their partner in three steps. Every quiz is made to be
              sent, so every couple who plays brings the next one.
            </p>
            <ol className="cm-steps3">
              {STEPS.map(([t, b], i) => (
                <li key={t} data-rise><span>{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><p>{b}</p></div></li>
              ))}
            </ol>
            <a className="elink" href={SITE} target="_blank" rel="noopener noreferrer" data-cursor="hover" data-rise>Visit pookiecouple.com <Arrow /></a>
          </div>
          <figure className="cm-device" data-rise>
            <span className="cm-device__phone"><img src="/campaigns/pookie/mobile.jpg" alt="Pookie Couple on a phone: the first step of creating a love quiz, with fields for your name and your partner’s name" width="686" height="1484" loading="lazy" decoding="async" /></span>
            <figcaption>The live site, step one: Story.</figcaption>
          </figure>
        </div>
      </section>

      <section className="esec esec--paper2" data-chapter="The offer" aria-labelledby="cm-pk-4">
        <div className="ewrap cm-split">
          <div>
            <Label n="04">The offer and the push</Label>
            <h2 className="etitle etitle--xl" id="cm-pk-4" data-split>₹14, <em>for the fourteenth.</em></h2>
          </div>
          <div className="cm-split__body" data-rise>
            <p>Attention is only useful if it has somewhere to go. Alongside the quiz, Error Makes Clever ran a Valentine’s workshop for ₹14: a price low enough that saying yes takes no thought at all.</p>
            <p>Influencer marketing carried the quiz and the offer to young audiences, and a short window did the rest. FOMO turned curiosity into sign-ups, and every share kept the brand in front of new people.</p>
          </div>
        </div>
        <div className="ewrap cm-pookie__browser" data-rise>
          <div className="cm-reel__frame">
            <span className="cm-reel__chrome" aria-hidden="true"><em>pookiecouple.com</em></span>
            <img src="/campaigns/pookie/desktop.jpg" alt="Pookie Couple homepage on desktop: Pookie Love Quiz, create a personalised love quiz for your special someone" width="1440" height="900" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      <section className="esec" data-chapter="One crew" aria-labelledby="cm-pk-5">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="05">Why it worked</Label>
          <h2 className="etitle etitle--xl" id="cm-pk-5" data-split>Marketing and product, <em>one crew.</em></h2>
          <p className="elede" data-rise>A campaign like this needs a CMO’s idea and a CTO’s build on the same calendar. Split across two agencies, the date would have passed.</p>
        </div>
        <div className="ewrap cm-philo">
          {CREWS.map(([t, s, b], i) => (
            <div className="cm-philo__item" key={t} data-rise>
              <span>( {String(i + 1).padStart(2, '0')} ) {s}</span>
              <h3>{t}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
        <div className="ectas ecenter" data-rise>
          <StartButton source="Pookie Couple campaign page" requirement="Growth: marketing, SEO or lead generation" title={<>Plan a campaign <em>like this one.</em></>}>Plan my campaign</StartButton>
        </div>
      </section>

      <FinalCta source="Pookie Couple campaign page" />
    </div>
  );
}
