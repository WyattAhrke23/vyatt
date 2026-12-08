export default function Hero({ onShop, onAbout }) {
  return (
    <section className="relative flex min-h-[580px] items-center overflow-hidden px-6 py-16 text-cream md:min-h-[530px] md:px-12 lg:px-20">
      <img
        src="/images/a677a.png"
        alt="Vintage leather shoes and accessories arranged on a patterned textile"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/30" />

      <div className="relative z-10 max-w-[900px]">
        <small className="text-cream">The enduring collection / Est. Manila</small>
        <h1 className="mb-3.5 mt-6 text-[52px] leading-[1.16] lg:text-7xl">
          Good shoes.<br />Better stories.
        </h1>
        <em className="mb-4 block text-[32px] text-cream">For those who value what lasts.</em>
        <p className="max-w-[900px] leading-relaxed">
          Discover authenticated vintage leather shoes with a past worth preserving. Exceptional
          craft, honest patina, and a place in your everyday.
        </p>
        <div className="mt-6 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-[18px]">
          <button
            type="button"
            onClick={onShop}
            className="flex min-h-12 cursor-pointer items-center rounded-sm border border-ink bg-ink px-[22px] text-xs text-cream transition hover:border-oxblood hover:bg-oxblood"
          >
            Browse Shoes →
          </button>
          <button
            type="button"
            onClick={onAbout}
            className="cursor-pointer border-b border-cream py-1 text-[11px] transition hover:text-copper"
          >
            Our authentication promise
          </button>
        </div>
      </div>
    </section>
  )
}