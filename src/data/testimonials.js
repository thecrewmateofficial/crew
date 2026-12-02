/**
 * Client testimonials, shown on the home page and the Our Work page.
 *
 * These are the two quotes the studio holds from clients. They are word for
 * word except for one change made at the owner's request: the studio's old
 * name in each quote now reads "Crewmate". Nothing else is written or edited
 * by us. Add a quote only when the client has given it.
 *
 * `approved` records whether the client's written approval for these exact
 * words is on file. The two entries below carried `approved: false` in the
 * studio's previous site and are shown here at the owner's request. Record
 * where the approval is kept in `approvalNote` once you have it.
 */
export const testimonials = [
  {
    client: 'sarancastle',
    name: 'Saranya Durairajan',
    role: 'Founder, Saran Castle',
    image: '/people/saranya.webp',
    highlight: 'From offline to online.',
    context: 'on her store and course website',
    quote: 'Crewmate took us from offline to shine online with an amazing website for e-commerce and course selling.',
    approved: false,
    approvalNote: '',
  },
  {
    client: 'errormakesclever',
    name: 'Yosuva',
    role: 'Error Makes Clever',
    image: null,
    highlight: 'From concept to launch.',
    context: 'on their website project',
    quote: 'From concept to launch, Crewmate handled our e-commerce website project with professionalism and expertise.',
    approved: false,
    approvalNote: '',
  },
];
