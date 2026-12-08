import ConditionGuide from '../components/ConditionGuide'

const steps = [
  { n: '01', title: 'Sourced with intention', text: 'We seek vintage pairs from established collectors, estate wardrobes, and specialist dealers. We record the seller’s account, country of origin, and any available purchase or repair history.' },
  { n: '02', title: 'Examined by hand', text: 'Maker’s stamps, serial markings, lasts, stitching, soles, and leather are checked against brand and period references. Any conflicting detail is investigated; unresolved pairs are not listed.' },
  { n: '03', title: 'Conditioned with restraint', text: 'We inspect structure and wear, then clean, nourish, and polish only where appropriate. Repairs and replacement parts are disclosed. Honest patina stays; concealed damage does not.' },
  { n: '04', title: 'Documented for you', text: 'Every approved pair receives an A–D condition grade and a signed authentication record. Era estimates, measurements, known provenance, and restoration notes travel with the shoes.' },
]

const faqs = [
  { q: 'What does vintage mean here?', a: 'Our edit primarily spans the 1970s–1990s. Dates are estimated from period references and maker details unless documentary evidence confirms them.' },
  { q: 'Are the shoes ready to wear?', a: 'Yes. We assess structure and prepare every pair for use. Wear, repairs, and any limitations are disclosed in the condition notes before you buy.' },
  { q: 'What if a pair is not as described?', a: 'Contact hello@vyatt.ph within 7 days of delivery. We will review the record with you and arrange a return if the pair does not match its description.' },
]

export default function AboutPage({ onNavigate }) {
  return (
    <>
      <section className="grid gap-10 px-6 py-14 md:grid-cols-2 md:gap-12 md:px-12 md:py-20 lg:gap-24 lg:px-20">
        <div>
          <small>About VYATT / In praise of the enduring</small>
          <h1 className="my-6 text-[50px] leading-[1.16] lg:text-[68px]">
            Good craft<br />never grows old.
          </h1>
          <em className="text-[34px]">We simply help it find its next home.</em>
        </div>
        <div className="md:pt-9">
          <p className="text-lg">
            VYATT is a Manila-based marketplace for authenticated vintage leather shoes. We believe
            that the most interesting things in a wardrobe are often the ones that have lived a little.
          </p>
          <p className="text-muted">
            Our collection brings together enduring shoemaking traditions, from English welted
            Oxfords to Swiss leather loafers. Each pair is chosen for its construction, character,
            and capacity to be worn for years to come.
          </p>
          <p className="text-muted">
            This is not nostalgia for its own sake. It is a quieter way to shop: fewer things, better
            made, with their stories intact.
          </p>
        </div>
      </section>

      <section className="bg-olive px-6 py-14 text-parchment md:px-12 lg:px-20">
        <small className="text-sand">Our promise</small>
        <h2 className="my-3 text-[34px] md:text-[44px]">
          “Authenticity is in the details.<br />Trust is in how we share them.”
        </h2>
        <p className="text-sm">
          Our authentication is a documented, independent assessment. We make no claim of
          affiliation with the original makers. What we know, what we estimate, and what remains
          unknown are clearly distinguished.
        </p>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <small>From discovery to your doorstep</small>
        <h2 className="mb-8 mt-[18px] text-[34px] md:text-5xl">The care behind every pair.</h2>
        {steps.map(({ n, title, text }) => (
          <article
            key={n}
            className="grid grid-cols-[50px_1fr] gap-x-[18px] gap-y-2 border-t border-line py-8 md:grid-cols-[60px_340px_1fr] md:gap-12"
          >
            <em className="text-4xl">{n}</em>
            <h3 className="text-[26px] md:text-3xl">{title}</h3>
            <p className="col-start-2 text-sm text-muted md:col-start-3">{text}</p>
          </article>
        ))}
        <ConditionGuide />
      </section>

      <section className="grid gap-10 bg-sand px-6 py-16 md:grid-cols-[1fr_45%] md:px-12 lg:grid-cols-[1fr_550px] lg:gap-24 lg:px-20">
        <div>
          <small>A history you can hold</small>
          <h2 className="my-3 text-[34px] md:text-[44px]">Not just a pair.<br />A provenance.</h2>
          <p className="text-sm">
            Your authentication record is a small archive of its own. It preserves our findings so
            the next owner, whether that is you or someone years from now, knows exactly what they
            are inheriting.
          </p>
          <p className="text-sm text-muted">
            Where a complete ownership history is unavailable, we say so. An approximate era is
            never presented as a confirmed production date.
          </p>
        </div>
        <article className="border border-copper bg-cream p-6 text-xs md:p-10">
          <h3 className="text-2xl">VYATT</h3>
          <small>Authentication &amp; provenance record</small>
          <hr className="my-4 border-line" />
          <h3 className="text-2xl">Church’s Consul Oxford</h3>
          <p>
            Archive reference: VT-082<br />
            Origin: Northampton, England<br />
            Estimated era: 1980s<br />
            Material: Full-grain calfskin<br />
            Construction: Goodyear welted<br />
            Size: UK 8 / EU 42 · Condition A
          </p>
          <hr className="my-4 border-line" />
          <p className="text-muted">
            Provenance: Acquired from a private UK collection. Earlier ownership unverified.<br />
            Care: Surface cleaned and leather conditioned. Original soles retained.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <span className="flex items-center gap-1.5 bg-oxblood px-2 py-1 text-[9px] text-cream">
              <img src="/icons/c7148.svg" alt="" className="h-3 w-3" />
              Authenticated
            </span>
            <em className="text-xl">VYATT authentication desk</em>
          </div>
        </article>
      </section>

      <section className="px-6 py-20 md:px-12 lg:px-20">
        <h2 className="mb-8 text-[34px] md:text-[42px]">A few things worth knowing.</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {faqs.map(({ q, a }) => (
            <article key={q}>
              <h3 className="mb-3 text-2xl">{q}</h3>
              <p className="text-[13px] text-muted">{a}</p>
            </article>
          ))}
        </div>
        <aside className="mt-8 flex flex-col items-start gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <em className="text-4xl">Find something that will stay with you.</em>
          <button
            type="button"
            onClick={() => onNavigate('browse')}
            className="min-h-12 cursor-pointer rounded-sm border border-ink bg-ink px-[22px] text-xs text-cream transition hover:border-oxblood hover:bg-oxblood"
          >
            Browse Shoes →
          </button>
        </aside>
      </section>
    </>
  )
}
