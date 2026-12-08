const categories = [
  { id: 'oxfords', count: 24, title: 'Oxfords & Derbies', text: 'The foundation of a fine wardrobe.' },
  { id: 'loafers', count: 18, title: 'Loafers', text: 'An unhurried kind of elegance.' },
  { id: 'brogues', count: 16, title: 'Brogues & Boots', text: 'Character in every considered detail.' },
]

export default function CategoryLinks({ onPick }) {
  return (
    <div className="mt-14">
      <small>Find your everyday classic</small>
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {categories.map(({ id, count, title, text }) => (
          <button
            key={id}
            type="button"
            onClick={() => onPick(id)}
            className="flex cursor-pointer flex-col items-start gap-3.5 border-t border-copper py-6 text-left transition hover:-translate-y-0.5 hover:border-oxblood"
          >
            <small>{count} pairs / The collection</small>
            <strong className="font-display text-[30px] font-normal">{title} ↗</strong>
            <span className="text-xs text-muted">{text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}