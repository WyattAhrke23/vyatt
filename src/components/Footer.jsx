const collectionLinks = [
  { id: 'browse', label: 'Browse Shoes' },
  { id: 'account', label: 'Account' },
  { id: 'about', label: 'About' },
  { id: 'cart', label: 'Shipping & returns' },
]

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-ink px-6 py-14 text-sand md:px-12 lg:px-20">
      <div className="grid gap-9 md:grid-cols-[1fr_180px_220px] md:gap-20">
        <div className="flex flex-col items-start gap-2.5">
          <strong className="font-display text-[38px] font-normal text-parchment">VYATT</strong>
          <em className="text-2xl text-sand">A second life. A lasting impression.</em>
          <p className="text-xs">
            Authenticated vintage leather shoes, thoughtfully sourced for the next chapter.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2.5">
          <small className="text-copper">The collection</small>
          {collectionLinks.map(({ id, label }) => (
            <button
              key={label}
              type="button"
              onClick={() => onNavigate(id)}
              className="cursor-pointer text-xs text-parchment hover:text-copper"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-start gap-2.5 text-xs">
          <small className="text-copper">At your service</small>
          <a href="mailto:hello@vyatt.ph" className="text-parchment">hello@vyatt.ph</a>
          <p>Manila, Philippines</p>
          <p>Monday–Friday · 9am–6pm PHT</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-[#715a43] pt-7 text-[10px] md:flex-row md:justify-between">
        <span>© 2026 VYATT. Made for a longer life.</span>
        <span className="flex gap-4">
          <a href="mailto:hello@vyatt.ph?subject=Privacy%20policy">Privacy policy</a>
          <a href="mailto:hello@vyatt.ph?subject=Terms%20of%20service">Terms of service</a>
        </span>
      </div>
    </footer>
  )
}