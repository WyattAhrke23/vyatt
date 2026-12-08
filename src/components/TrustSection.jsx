export default function TrustSection({ onAbout }) {
  return (
    <section className="flex flex-col items-start gap-8 bg-olive px-6 py-16 text-parchment md:flex-row md:items-center md:gap-20 md:px-12 lg:px-20">
      <div className="flex h-[130px] w-[130px] flex-none flex-col items-center justify-center rounded-full border border-sand font-display text-[50px] md:h-[180px] md:w-[180px]">
        V
        <small className="font-body text-[8px] text-sand">VERIFIED / VYATT</small>
      </div>
      <div>
        <small className="text-sand">Authenticity is not an assumption</small>
        <h2 className="my-3 text-[34px] md:text-[44px]">
          Every detail examined.<br />Every pair accounted for.
        </h2>
        <p>
          Maker’s marks, construction, leather, and provenance. Each pair passes a hands-on review
          before it earns our oxblood seal. You receive the findings, not just our word.
        </p>
        <button
          type="button"
          onClick={onAbout}
          className="mt-4 cursor-pointer border-b border-parchment py-1 text-[11px] hover:text-copper"
        >
          Explore our authentication process →
        </button>
      </div>
    </section>
  )
}