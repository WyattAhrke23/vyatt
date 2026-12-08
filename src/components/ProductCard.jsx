export default function ProductCard({ product, onQuickView, onAdd }) {
  const { name, origin, era, size, price, condition, bg, image } = product

  return (
    <article className="min-w-0">
      <button
        type="button"
        onClick={() => onQuickView(product)}
        className="group relative block h-[262px] w-full cursor-pointer overflow-hidden"
        style={{ background: bg }}
        aria-label={`Quick view ${name}`}
      >
        <img
          src={image}
          alt={name}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.035]"
        />
        <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 bg-oxblood px-2 py-1 text-[9px] text-cream">
          <img src="/icons/c7148.svg" alt="" className="h-3 w-3" />
          Authenticated
        </span>
        <span className="absolute bottom-3 right-3 translate-y-1.5 bg-ink/90 px-2.5 py-1.5 text-[10px] text-cream opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View details
        </span>
      </button>

      <div className="flex flex-col gap-2 pt-4 text-xs">
        <strong className="font-display text-[22px] font-normal">{name}</strong>
        <span className="text-muted">{origin} · circa {era}</span>
        <span>{size}</span>
        <span className="flex items-start justify-between">
          <b className="text-[15px] font-normal">₱{price.toLocaleString()}</b>
          <small className="normal-case">Condition {condition}</small>
        </span>
      </div>

      <button
        type="button"
        onClick={() => onAdd(product)}
        className="mt-3.5 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-sm border border-ink text-xs transition hover:bg-ink hover:text-cream"
      >
        Add to cart
      </button>
    </article>
  )
}