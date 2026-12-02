import { Link } from 'react-router-dom';
import { guides, posts } from '../../data/blog';
import { PostCard } from '../blog/Blog';
import { Label, Display, Arrow, FinalCta } from '../x/Blocks';
import PageMeta from '../seo/PageMeta';
import { useEditorial } from '../../lib/editorial';

/** /blog: the crew's guides, plus the latest case studies. */
export default function Insights() {
  useEditorial();
  return (
    <div className="e">
      <PageMeta
        path="/blog"
        title="Insights | Guides from the Crewmate crew"
        description="Straight answers on websites, online stores, SEO, landing pages and running the technology behind a business, from the team that builds and runs it."
        socialTitle="Insights | Crewmate"
      />
      <section className="epage" data-chapter="Insights" aria-labelledby="cm-insights-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-insights-title" boot className="edisplay--page" lines={['Notes from', { t: 'the crew.', i: true }]} />
          <p className="elede epage__lede" data-split>
            What we have learned building and running websites, stores, campaigns and automation for businesses across India.
            Written to answer the question you were about to ask.
          </p>
        </div>
      </section>

      <section className="esec" data-chapter="Guides" aria-labelledby="cm-guides-title">
        <div className="ewrap">
          <header className="ehead ehead--split">
            <div>
              <Label n="01">Guides</Label>
              <h2 className="etitle etitle--xl" id="cm-guides-title" data-split>Plain answers, <em>no jargon.</em></h2>
            </div>
          </header>
          <div className="v7grid cm-postgrid">
            {guides.map((p, i) => <PostCard p={p} key={p.slug} i={i} big={i === 0} />)}
          </div>
        </div>
      </section>

      <section className="esec esec--paper2" data-chapter="Case studies" aria-labelledby="cm-cases-title">
        <div className="ewrap">
          <header className="ehead ehead--split">
            <div>
              <Label n="02">Case studies</Label>
              <h2 className="etitle etitle--xl" id="cm-cases-title" data-split>The work, <em>explained.</em></h2>
            </div>
            <Link to="/work" className="elink" data-cursor="hover" data-rise>All work <Arrow /></Link>
          </header>
          <div className="v7grid cm-postgrid">
            {posts.slice(0, 6).map((p, i) => <PostCard p={p} key={p.slug} i={i} />)}
          </div>
        </div>
      </section>

      <FinalCta source="Insights page" />
    </div>
  );
}
