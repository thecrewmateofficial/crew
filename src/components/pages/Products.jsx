import { products, productLessons } from '../../data/products';
import { Label, Display, FinalCta } from '../x/Blocks';
import { ProductRow, BuildFreeMock, BfInbox, QrCard, LqPhone, LqDash } from '../x/Products';
import { Window } from '../x/Mocks';
import PageMeta from '../seo/PageMeta';
import { useEditorial } from '../../lib/editorial';

/* What each product looks like inside, drawn in code with sample data. */
const INSIDE = {
  logicqr: () => (
    <div className="xinside xinside--logicqr" aria-hidden="true">
      <div className="xinside__a" data-depth="0.3"><Window url="logicqr.com/dashboard"><LqDash /></Window></div>
      <div className="xinside__b" data-depth="1.1"><LqPhone /></div>
      <div className="xinside__c" data-depth="-0.6"><QrCard /></div>
    </div>
  ),
  buildfree: () => (
    <div className="xinside xinside--buildfree" aria-hidden="true">
      <div className="xinside__a" data-depth="0.3"><Window url="app.buildfree.dev/my-shop"><BuildFreeMock /></Window></div>
      <div className="xinside__c" data-depth="-0.8"><BfInbox /></div>
    </div>
  ),
};

/** Crewmate's own products, LogicQR and buildfree. */
export default function Products() {
  useEditorial();
  return (
    <div className="e cm-products">
      <PageMeta
        path="/products"
        title="Our Products – LogicQR & buildfree | Crewmate"
        description="Crewmate builds and runs its own products: LogicQR, QR-based customer feedback for restaurants, hotels and shops, and buildfree, a ready-made back office for websites, apps and AI-built sites."
      />

      <section className="epage" data-chapter="Our products" aria-labelledby="cm-products-title">
        <div className="ewrap ecenter epage__in">
          <Display as="h1" id="cm-products-title" boot className="edisplay--page" lines={['We build for clients.', { t: 'And for ourselves.', i: true }]} />
          <p className="elede epage__lede" data-split>The same crew that builds and grows your business designs, ships and markets its own products. Here are two of them.</p>
        </div>
      </section>

      {products.map((p, i) => {
        const Inside = INSIDE[p.key];
        return (
          <section key={p.key} className={`esec xprodp${i % 2 ? ' esec--paper2' : ''}`} data-chapter={p.name} aria-label={p.name}>
            <div className="ewrap xprod__list">
              <ProductRow p={p} i={i} />
            </div>

            <div className="ewrap xprodp__how">
              <div>
                <Label n={String(i + 1).padStart(2, '0')}>How it works</Label>
                <h2 className="etitle" data-split>{p.steps.length} steps, <em>nothing to set up.</em></h2>
              </div>
              <ol className="xprodp__steps">
                {p.steps.map((s, k) => (
                  <li key={s.title} data-rise>
                    <span>{String(k + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="ewrap">
              <Inside />
              <p className="xwall__note ecenter">Drawn from the product with sample data.</p>
            </div>

            <div className="ewrap xprodp__for" data-rise>
              <p className="xstack__k">Made for</p>
              <ul>{p.forWho.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.worksWith && (
                <>
                  <p className="xstack__k">Works with</p>
                  <ul>{p.worksWith.map((t) => <li key={t}>{t}</li>)}</ul>
                </>
              )}
            </div>
          </section>
        );
      })}

      <section className="esec eprocess" data-chapter="Why it matters" aria-labelledby="cm-products-why">
        <div className="ewrap ewrap--narrow ecenter">
          <Label n="03">Why it matters to you</Label>
          <h2 className="etitle etitle--xl" id="cm-products-why" data-split>Building our own <em>makes us better at yours.</em></h2>
        </div>
        <div className="ewrap eprinciples xprodp__lessons">
          {productLessons.map((p) => (
            <div key={p.title} data-rise>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCta source="Products page" />
    </div>
  );
}
