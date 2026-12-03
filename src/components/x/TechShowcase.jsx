/**
 * The Technology page's visual sections: a wall of the kind of products the
 * crew builds, a bento of capabilities with a live-looking screen in each,
 * and the stack. All screens are drawn in code with sample data.
 */
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiPython, SiOpenjdk, SiPostgresql, SiMysql,
  SiTypescript, SiTailwindcss, SiVite, SiFramer, SiFlutter, SiAndroid, SiApple, SiExpress, SiNestjs, SiDjango, SiFastapi, SiLaravel, SiGraphql,
  SiMongodb, SiRedis, SiFirebase, SiSupabase, SiPrisma, SiAmazonwebservices, SiGooglecloud, SiVercel, SiCloudflare, SiDocker, SiGithubactions,
  SiWoocommerce, SiWordpress, SiWebflow, SiStrapi, SiSanity, SiStripe, SiOpenai, SiAnthropic, SiLangchain, SiMake,
  SiRazorpay, SiWhatsapp, SiGmail, SiGooglesheets, SiGooglecalendar, SiZoho, SiHubspot, SiShopify, SiSlack,
} from 'react-icons/si';
import { Window, DashMock, SaasMock, AppMock, CodeMock, InvoiceMock, SiteMock, PipelineMock, ChatMock, LeadsMock, FlowMock, ContactMock } from './Mocks';
import { Mark } from '../layout/BrandMark';
import { Ico } from './icons';
import { Label } from './Blocks';

/* Which collage each service page opens with. */
const WALLS = {
  technology: {
    title: <>Dashboards, platforms, apps. <em>Built to run your business.</em></>,
    main: ['app.yourbusiness.com/overview', DashMock],
    back: ['app.yourbusiness.com/bookings', SaasMock],
    side: AppMock,
    a: CodeMock,
    b: InvoiceMock,
  },
  growth: {
    title: <>Pages, campaigns and numbers <em>that bring customers in.</em></>,
    main: ['yourbusiness.com', SiteMock],
    back: ['app.yourbusiness.com/overview', DashMock],
    side: ChatMock,
    a: LeadsMock,
    b: PipelineMock,
  },
  intelligence: {
    title: <>Agents and automations <em>doing the repeat work.</em></>,
    main: ['app.yourbusiness.com/automations', FlowMock],
    back: ['app.yourbusiness.com/contacts', ContactMock],
    side: ChatMock,
    a: LeadsMock,
    b: CodeMock,
  },
};

/** A collage of product screens that drift at different speeds. */
export function ProductWall({ kind }) {
  const w = WALLS[kind];
  if (!w) return null;
  const [mainUrl, Main] = w.main;
  const [backUrl, Back] = w.back;
  const Side = w.side;
  const A = w.a;
  const B = w.b;
  return (
    <section className="esec xwall" data-chapter="What it looks like" aria-labelledby="xwall-title">
      <div className="ewrap ewrap--narrow ecenter">
        <Label>What we build looks like this</Label>
        <h2 className="etitle etitle--xl" id="xwall-title" data-split>{w.title}</h2>
        <p className="xwall__note" data-rise>Sample screens. Every system we build is designed around the business it runs.</p>
      </div>
      <div className={`xwall__stage xwall__stage--${kind}`} aria-hidden="true">
        <div className="xwall__back" data-depth="-0.6"><Window url={backUrl}><Back /></Window></div>
        <div className="xwall__main" data-depth="0.3"><Window url={mainUrl}><Main /></Window></div>
        <div className="xwall__side" data-depth="1.2"><Side /></div>
        <div className="xwall__a" data-depth="1.6"><A /></div>
        <div className="xwall__b" data-depth="-1"><B /></div>
      </div>
    </section>
  );
}

/** Integrations as tools wired around the business. */
function Wires() {
  const T = [[SiRazorpay, '#0C2451'], [SiWhatsapp, '#25D366'], [SiGmail, '#EA4335'], [SiGooglesheets, '#34A853'], [SiGooglecalendar, '#4285F4'], [SiZoho, '#E42527'], [SiHubspot, '#FF7A59'], [SiShopify, '#7AB55C'], [SiSlack, '#4A154B']];
  return (
    <div className="xwires">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {T.map((_, i) => {
          const a = ((i / T.length) * 360 - 90) * (Math.PI / 180);
          return <line key={i} x1="50" y1="50" x2={50 + 38 * Math.cos(a)} y2={50 + 38 * Math.sin(a)} style={{ '--i': i }} />;
        })}
      </svg>
      <span className="xwires__core"><Mark /></span>
      <span className="xwires__ring">
        {T.map(([I, c], i) => {
          const a = ((i / T.length) * 360 - 90) * (Math.PI / 180);
          return <span key={i} className="xwires__tool" style={{ left: `${50 + 38 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%`, '--c': c, '--i': i }}><I /></span>;
        })}
      </span>
    </div>
  );
}

const BENTO = {
  'Custom software': { span: 2, el: () => <Window url="app.yourbusiness.com/bookings"><SaasMock /></Window> },
  'Websites and web apps': { span: 1, el: () => <Window url="yourbusiness.com"><SiteMock /></Window> },
  'Business platforms': { span: 1, el: () => <Window url="app.yourbusiness.com"><DashMock compact /></Window> },
  'CRM and ERP': { span: 2, el: () => <Window url="app.yourbusiness.com/pipeline"><PipelineMock /></Window> },
  Integrations: { span: 1, el: Wires },
  'Digital infrastructure': { span: 2, el: CodeMock },
};

/** Capabilities as a bento grid, each with the screen it produces. */
export function TechBento({ capabilities }) {
  return (
    <div className="ewrap xbento">
      {capabilities.map((c, i) => {
        const b = BENTO[c.name] || { span: 1, el: null };
        const El = b.el;
        return (
          <article key={c.name} className={`xbento__card xbento__card--${b.span}`} data-rise>
            <div className="xbento__txt">
              <span className="ecap__top"><Ico name={c.name} /><span className="ecap__n">{String(i + 1).padStart(2, '0')}</span></span>
              <h3>{c.name}</h3>
              <p>{c.body}</p>
            </div>
            {El && <div className="xbento__vis" aria-hidden="true"><El /></div>}
          </article>
        );
      })}
    </div>
  );
}

/* The stack, grouped the way a project is planned. Brand colours on each logo. */
const STACK = [
  ['Frontend', [[SiReact, 'React', '#61DAFB'], [SiNextdotjs, 'Next.js', '#000'], [SiTypescript, 'TypeScript', '#3178C6'], [SiTailwindcss, 'Tailwind', '#38BDF8'], [SiVite, 'Vite', '#646CFF'], [SiFramer, 'Framer', '#0055FF']]],
  ['Mobile', [[SiFlutter, 'Flutter', '#02569B'], [SiReact, 'React Native', '#61DAFB'], [SiAndroid, 'Android', '#3DDC84'], [SiApple, 'iOS', '#000']]],
  ['Backend', [[SiNodedotjs, 'Node.js', '#5FA04E'], [SiExpress, 'Express', '#000'], [SiNestjs, 'NestJS', '#E0234E'], [SiPython, 'Python', '#3776AB'], [SiDjango, 'Django', '#092E20'], [SiFastapi, 'FastAPI', '#009688'], [SiOpenjdk, 'Java', '#E76F00'], [SiLaravel, 'Laravel', '#FF2D20'], [SiGraphql, 'GraphQL', '#E10098']]],
  ['Data', [[SiPostgresql, 'PostgreSQL', '#4169E1'], [SiMysql, 'MySQL', '#4479A1'], [SiMongodb, 'MongoDB', '#47A248'], [SiRedis, 'Redis', '#DC382D'], [SiFirebase, 'Firebase', '#FFCA28'], [SiSupabase, 'Supabase', '#3FCF8E'], [SiPrisma, 'Prisma', '#2D3748']]],
  ['Cloud', [[SiAmazonwebservices, 'AWS', '#232F3E'], [SiGooglecloud, 'Google Cloud', '#4285F4'], [SiVercel, 'Vercel', '#000'], [SiCloudflare, 'Cloudflare', '#F38020'], [SiDocker, 'Docker', '#2496ED'], [SiGithubactions, 'GitHub Actions', '#2088FF']]],
  ['Commerce and CMS', [[SiShopify, 'Shopify', '#7AB55C'], [SiWoocommerce, 'WooCommerce', '#96588A'], [SiWordpress, 'WordPress', '#21759B'], [SiWebflow, 'Webflow', '#146EF5'], [SiStrapi, 'Strapi', '#4945FF'], [SiSanity, 'Sanity', '#F03E2F']]],
  ['Payments and CRM', [[SiRazorpay, 'Razorpay', '#0C2451'], [SiStripe, 'Stripe', '#635BFF'], [SiZoho, 'Zoho', '#E42527'], [SiHubspot, 'HubSpot', '#FF7A59']]],
  ['AI', [[SiOpenai, 'OpenAI', '#000'], [SiAnthropic, 'Claude', '#D97757'], [SiLangchain, 'LangChain', '#1C3C3C'], [SiMake, 'Make', '#6D00CC']]],
];

/** The stack, chosen per project. */
export function Stack() {
  return (
    <div className="ewrap xstack2" data-rise>
      <header className="xstack2__head">
        <p className="xstack__k">Built with</p>
        <p className="xstack2__note">Chosen per project, never forced. These are the tools our crew ships with.</p>
      </header>
      <div className="xstack2__groups">
        {STACK.map(([group, items]) => (
          <div className="xstack2__group" key={group}>
            <p className="xstack2__g">{group}</p>
            <ul>
              {items.map(([I, t, c]) => <li key={t}><span className="xstack2__ic" style={{ color: c }}><I aria-hidden="true" /></span>{t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
