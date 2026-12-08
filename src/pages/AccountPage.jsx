import { useState } from 'react'
import { products } from '../data/products'

const orders = [
  { id: 'VY-2026-0418', date: '18 September 2026', item: 'Dack’s Cap-toe Oxford', size: 'US 9.5 / EU 42.5', price: 3900 },
  { id: 'VY-2026-0264', date: '06 July 2026', item: 'Cole Haan Penny Loafer', size: 'US 8 / EU 41', price: 4600 },
]

export default function AccountPage({ wishlist, onToggleWish, onAdd, onQuickView, onNavigate }) {
  const [subscribed, setSubscribed] = useState(true)
  const saved = products.filter((p) => wishlist.includes(p.id))

  return (
    <>
      <section className="px-6 py-12 md:px-12 md:py-16 lg:px-20">
        <small>Your account / The collector’s cabinet</small>
        <h1 className="mb-2.5 mt-[18px] text-[40px] md:text-[56px]">Welcome back, Max.</h1>
        <p className="text-muted">The pieces you’re considering. The stories you’ve made your own.</p>
      </section>

      <div className="grid gap-12 px-6 pb-20 md:grid-cols-[236px_1fr] md:px-12 lg:px-20">
        <aside className="flex flex-col items-start gap-3.5">
          <span className="grid h-[60px] w-[60px] place-items-center rounded-full bg-sand font-display text-2xl">
            ML
          </span>
          <h3 className="text-2xl">Max A. Lopez</h3>
          <p className="text-[11px] text-muted">
            MaxAL32@email.com<br />Collector since April 2026
          </p>
          <a href="#wishlist" className="text-xs hover:text-copper">Wishlist ({wishlist.length})</a>
          <a href="#orders" className="text-xs hover:text-copper">Order history</a>
          <a href="#details" className="text-xs hover:text-copper">Account details</a>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer text-xs hover:text-copper"
          >
            Sign out
          </button>
          <p className="text-[11px] text-muted">
            Your cabinet, carefully kept. Wishlist pairs are not reserved until checkout is complete.
          </p>
        </aside>

        <div className="flex flex-col gap-16">
          <section id="wishlist" className="scroll-mt-40">
            <small>Saved for a second look</small>
            <h2 className="my-3 text-[34px] md:text-[38px]">Your wishlist</h2>
            {saved.length === 0 ? (
              <div className="border border-line p-12 text-center text-muted">
                Nothing saved yet. Tap the ♡ on any pair to keep it here.
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('browse')}
                    className="cursor-pointer border-b border-ink pb-0.5 text-[11px] text-ink"
                  >
                    Browse Shoes →
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="mb-8 text-muted">
                  {saved.length} singular {saved.length === 1 ? 'find' : 'finds'}. When the time is
                  right, make them yours.
                </p>
                <div className="grid gap-x-7 gap-y-11 md:grid-cols-2 xl:grid-cols-3">
                  {saved.map((p) => (
                    <ProductCardLite
                      key={p.id}
                      product={p}
                      onQuickView={onQuickView}
                      onAdd={onAdd}
                      onToggleWish={onToggleWish}
                    />
                  ))}
                </div>
              </>
            )}
          </section>

          <section id="orders" className="scroll-mt-40">
            <small>Already part of your story</small>
            <h2 className="my-3 text-[34px] md:text-[38px]">Order history</h2>
            {orders.map(({ id, date, item, size, price }) => (
              <article key={id} className="mt-[18px] flex flex-col gap-5 border border-line p-7">
                <header className="flex justify-between text-[11px]">
                  <span>{id} / {date}</span>
                  <span>✓ Delivered</span>
                </header>
                <div>
                  <h3 className="text-[22px]">{item}</h3>
                  <p className="text-[11px]">{size} · ₱{price.toLocaleString()}</p>
                  <p className="text-[11px] text-muted">Delivered · Authentication record enclosed</p>
                </div>
                <a
                  href={`mailto:hello@vyatt.ph?subject=Authentication%20record%20${id}`}
                  className="w-max border-b border-ink pb-0.5 text-[11px] hover:text-oxblood"
                >
                  Request authentication record ↓
                </a>
              </article>
            ))}
          </section>

          <section id="details" className="grid scroll-mt-40 gap-12 bg-sand p-7 md:grid-cols-2">
            <div>
              <small>Default delivery address</small>
              <p className="mt-3 text-xs">
                Max Lopez<br />
                Unit 4B, 24 Mahogany Street<br />
                San Lorenzo Village, Makati City 1223<br />
                Metro Manila, Philippines
              </p>
            </div>
            <div>
              <small>Collector preferences</small>
              <p className="mt-3 text-xs">
                Preferred size: EU 41–43<br />
                New arrivals newsletter: {subscribed ? 'Subscribed' : 'Not subscribed'}
              </p>
              <button
                type="button"
                onClick={() => setSubscribed(!subscribed)}
                className="mt-3 cursor-pointer border-b border-ink pb-0.5 text-[11px] hover:text-oxblood"
              >
                {subscribed ? 'Unsubscribe' : 'Subscribe'}
              </button>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

// Wishlist cards: same look as ProductCard, but the heart removes the pair
// and the action button reads "Move to cart".
function ProductCardLite({ product, onQuickView, onAdd, onToggleWish }) {
  const { id, name, origin, era, size, price, condition, bg, image } = product
  return (
    <article className="relative min-w-0">
      <button
        type="button"
        onClick={() => onToggleWish(id)}
        aria-label={`Remove ${name} from wishlist`}
        className="absolute right-2.5 top-2.5 z-10 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-cream/90 text-base text-oxblood"
      >
        ♥
      </button>
      <button
        type="button"
        onClick={() => onQuickView(product)}
        className="block h-[262px] w-full cursor-pointer overflow-hidden"
        style={{ background: bg }}
        aria-label={`Quick view ${name}`}
      >
        <img src={image} alt={name} className="h-full w-full object-contain" />
      </button>
      <div className="flex flex-col gap-2 pt-4 text-xs">
        <strong className="font-display text-[22px] font-normal">{name}</strong>
        <span className="text-muted">{origin} · circa {era}</span>
        <span>{size}</span>
        <span className="flex justify-between">
          <b className="text-[15px] font-normal">₱{price.toLocaleString()}</b>
          <small className="normal-case">Condition {condition}</small>
        </span>
      </div>
      <button
        type="button"
        onClick={() => {
          onAdd(product)
          onToggleWish(id)
        }}
        className="mt-3.5 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-sm border border-ink text-xs transition hover:bg-ink hover:text-cream"
      >
        Move to cart
      </button>
    </article>
  )
}