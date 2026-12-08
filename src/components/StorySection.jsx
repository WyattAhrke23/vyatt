export default function StorySection({ onAbout }) {
  return (
    <section className="grid gap-10 px-6 py-16 md:grid-cols-2 md:gap-24 md:px-12 md:py-[88px] lg:px-20">
      <div>
        <small>The VYATT philosophy</small>
        <h2 className="my-5 text-[34px] md:text-5xl">Not new.<br />Not ordinary.</h2>
        <em className="text-[28px]">Some things only get better.</em>
      </div>
      <div>
        <p>
          A well-made shoe carries more than its owner. It carries the skill of its maker, the
          traditions of its time, and the quiet beauty of being worn.
        </p>
        <p className="text-muted">
          From Northampton workshops to Swiss ateliers, we seek out enduring leather
          craftsmanship. We clean and condition with restraint, preserve honest patina, and
          document the history we can verify.
        </p>
        <button
          type="button"
          onClick={onAbout}
          className="mt-2 flex min-h-12 cursor-pointer items-center rounded-sm border border-ink px-[22px] text-xs transition hover:bg-ink hover:text-cream"
        >
          About VYATT →
        </button>
      </div>
    </section>
  )
}