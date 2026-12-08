export default function QuickViewModal({ product, onClose, onAdd }) {
  if (!product) return null

  const { name, origin, era, size, price, condition, bg, image } = product

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={name}
    >
      <div
        className="relative grid max-h-[calc(100dvh-32px)] w-full max-w-[900px] overflow-auto bg-parchment shadow-2xl md:grid-cols-[1.2fr_.8fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-[18px] top-[18px] z-10 cursor-pointer border-b border-ink text-[10px]"
        >
          Close
        </button>

        <div className="relative min-h-[42vh] md:min-h-[530px]" style={{ background: bg }}>
          <img src={image} alt={name} className="h-full w-full object-contain" />
          <span className="absolute left-2.5 top-2.5 flex items-center gap-1.5 bg-oxblood px-2 py-1 text-[9px] text-cream">
            <img src="/icons/c7148.svg" alt="" className="h-3 w-3" />
            Authenticated
          </span>
        </div>

        <div className="flex flex-col justify-center px-6 py-8 md:px-10 md:py-14">
          <small>Authenticated archive piece</small>
          <h2 className="my-3 text-[34px] leading-tight">{name}</h2>
          <p className="text-xs text-muted">{origin} · circa {era}</p>
          <p className="text-xs text-muted">{size}</p>
          <p className="my-4 flex justify-between border-t border-line py-4 text-base">
            ₱{price.toLocaleString()} <span className="text-xs text-muted">Condition {condition}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              onAdd(product)
              onClose()
            }}
            className="flex min-h-12 cursor-pointer items-center justify-center rounded-sm border border-ink bg-ink text-xs text-cream transition hover:border-oxblood hover:bg-oxblood"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  )
}