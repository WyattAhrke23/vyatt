import { useState } from 'react'

const DELIVERY_FEE = 180

const emptyForm = {
  email: '',
  firstName: '',
  lastName: '',
  mobile: '',
  street: '',
  apartment: '',
  city: '',
  postal: '',
  region: '',
  country: 'Philippines',
  payment: 'gcash',
  note: '',
}

function validate(form) {
  const errors = {}
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email address.'
  if (!form.firstName.trim()) errors.firstName = 'First name is required.'
  if (!form.lastName.trim()) errors.lastName = 'Last name is required.'
  if (!/^[+\d][\d\s-]{6,}$/.test(form.mobile)) errors.mobile = 'Enter a valid mobile number.'
  if (!form.street.trim()) errors.street = 'Street address is required.'
  if (!form.city.trim()) errors.city = 'City is required.'
  if (!/^\d{4}$/.test(form.postal)) errors.postal = 'Postal code must be 4 digits.'
  if (!form.region.trim()) errors.region = 'Province / region is required.'
  return errors
}

function Field({ label, name, form, errors, onChange, type = 'text' }) {
  return (
    <label className="flex flex-col gap-2 text-[11px]">
      <span>{label}</span>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={onChange}
        className={`min-h-[46px] border bg-cream px-3 text-xs ${
          errors[name] ? 'border-oxblood' : 'border-line'
        }`}
      />
      {errors[name] && <span className="text-oxblood">{errors[name]}</span>}
    </label>
  )
}

export default function CartPage({ cart, onRemove, onNavigate, onOrderPlaced }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [confirmed, setConfirmed] = useState(null)

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0)
  const total = subtotal + (cart.length > 0 ? DELIVERY_FEE : 0)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setConfirmed({
      number: `VY-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      email: form.email,
      name: form.firstName,
    })
    onOrderPlaced()
    setForm(emptyForm)
    window.scrollTo({ top: 0 })
  }

  if (confirmed) {
    return (
      <section className="px-6 py-16 md:px-12 lg:px-20">
        <small>Your collection / Cart &amp; Checkout</small>
        <h1 className="mb-2.5 mt-[18px] text-[40px] md:text-[56px]">Thank you, {confirmed.name}.</h1>
        <p className="mb-10 text-muted">Your order has been placed. Its next chapter starts now.</p>
        <div className="bg-sand p-8 text-center md:p-16">
          <small>Order confirmed / {confirmed.number}</small>
          <h2 className="mx-auto my-[18px] max-w-[700px] text-[34px] md:text-[42px]">
            We’ll take exceptional care of the rest.
          </h2>
          <p className="mb-6 text-muted">
            A confirmation and authentication records have been sent to {confirmed.email}.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('browse')}
            className="min-h-12 cursor-pointer rounded-sm border border-ink bg-ink px-[22px] text-xs text-cream hover:border-oxblood hover:bg-oxblood"
          >
            Continue browsing →
          </button>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="px-6 py-12 md:px-12 md:py-16 lg:px-20">
        <small>Your collection / Cart &amp; Checkout</small>
        <h1 className="mb-2.5 mt-[18px] text-[40px] md:text-[56px]">A fine choice.</h1>
        <p className="text-muted">
          {cart.length} {cart.length === 1 ? 'pair' : 'pairs'} with a past. A new chapter with you.
        </p>
      </section>

      <section className="grid gap-8 px-6 pb-20 md:grid-cols-[1fr_330px] md:px-12 lg:grid-cols-[1fr_396px] lg:gap-16 lg:px-20">
        <div className="flex flex-col gap-6">
          <small>Your bag / {cart.length} unique {cart.length === 1 ? 'pair' : 'pairs'}</small>

          {cart.length === 0 ? (
            <div className="border border-line p-12 text-center text-muted">
              Your bag is empty.
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => onNavigate('browse')}
                  className="cursor-pointer border-b border-ink pb-0.5 text-[11px] text-ink"
                >
                  Browse the collection →
                </button>
              </div>
            </div>
          ) : (
            cart.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-[100px_1fr] gap-4 border-y border-line py-6 md:grid-cols-[150px_1fr_auto] md:gap-7"
              >
                <div className="h-[172px]" style={{ background: item.bg }}>
                  <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                </div>
                <div className="text-[11px]">
                  <h3 className="mb-2 text-2xl">{item.name}</h3>
                  <p className="text-muted">{item.origin} · circa {item.era}</p>
                  <p className="text-muted">{item.size} · Condition {item.condition}</p>
                  <p className="my-2 text-muted">Qty 1 · One of a kind</p>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="cursor-pointer border-b border-ink pb-0.5 hover:text-oxblood"
                  >
                    Remove
                  </button>
                </div>
                <b className="col-start-2 font-normal md:col-start-auto">
                  ₱{item.price.toLocaleString()}
                </b>
              </article>
            ))
          )}

          <button
            type="button"
            onClick={() => onNavigate('browse')}
            className="w-max cursor-pointer border-b border-ink pb-0.5 text-[11px] hover:text-oxblood"
          >
            ← Continue browsing the collection
          </button>
        </div>

        <aside className="flex flex-col gap-[18px] self-start border border-line bg-cream p-7 text-[11px] md:sticky md:top-36">
          <h3 className="text-[26px]">Cart summary</h3>
          <div className="flex justify-between">
            <span>Subtotal · {cart.length} {cart.length === 1 ? 'pair' : 'pairs'}</span>
            <span>₱{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Standard delivery</span>
            <span>₱{cart.length > 0 ? DELIVERY_FEE : 0}</span>
          </div>
          <hr className="border-line" />
          <div className="flex justify-between text-lg">
            <span>Total</span>
            <span>₱{total.toLocaleString()}</span>
          </div>
          <p className="text-muted">All amounts in Philippine pesos. No additional taxes at checkout.</p>
        </aside>
      </section>

      {cart.length > 0 && (
        <section className="bg-sand px-6 py-16 md:px-12 lg:px-20">
          <small>Secure checkout</small>
          <h2 className="mb-10 mt-3 text-[34px] md:text-[42px]">The next chapter starts here.</h2>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-10 md:grid-cols-[1fr_330px] lg:grid-cols-[1fr_396px] lg:gap-16"
          >
            <div className="flex flex-col gap-[18px]">
              <h3 className="text-[26px]">Contact</h3>
              <Field label="Email address" name="email" type="email" form={form} errors={errors} onChange={handleChange} />

              <h3 className="mt-4 text-[26px]">Delivery address</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="First name" name="firstName" form={form} errors={errors} onChange={handleChange} />
                <Field label="Last name" name="lastName" form={form} errors={errors} onChange={handleChange} />
              </div>
              <Field label="Mobile number" name="mobile" form={form} errors={errors} onChange={handleChange} />
              <Field label="Street address" name="street" form={form} errors={errors} onChange={handleChange} />
              <Field label="Apartment, suite, etc. (optional)" name="apartment" form={form} errors={errors} onChange={handleChange} />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="City" name="city" form={form} errors={errors} onChange={handleChange} />
                <Field label="Postal code" name="postal" form={form} errors={errors} onChange={handleChange} />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Province / Region" name="region" form={form} errors={errors} onChange={handleChange} />
                <Field label="Country" name="country" form={form} errors={errors} onChange={handleChange} />
              </div>

              <h3 className="mt-4 text-[26px]">Payment</h3>
              {[
                { id: 'gcash', label: 'GCash', hint: 'Continue to GCash to authorize your payment securely.' },
                { id: 'card', label: 'Credit or debit card' },
                { id: 'bank', label: 'Bank transfer' },
              ].map(({ id, label, hint }) => (
                <label
                  key={id}
                  className={`flex cursor-pointer items-start gap-2.5 border bg-parchment p-[18px] text-xs ${
                    form.payment === id ? 'border-olive' : 'border-line'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={id}
                    checked={form.payment === id}
                    onChange={handleChange}
                  />
                  <span className="flex flex-col gap-2">
                    <b className="font-normal">{label}</b>
                    {hint && <small className="normal-case text-muted">{hint}</small>}
                  </span>
                </label>
              ))}

              <Field label="Order note (optional)" name="note" form={form} errors={errors} onChange={handleChange} />
            </div>

            <aside className="flex flex-col gap-[18px] self-start border border-line bg-cream p-7 text-[11px]">
              <h3 className="text-[26px]">Your order</h3>
              {cart.map((item) => (
                <p key={item.id}>{item.name} × 1 · ₱{item.price.toLocaleString()}</p>
              ))}
              <hr className="border-line" />
              <div className="flex justify-between text-lg">
                <span>Total</span>
                <span>₱{total.toLocaleString()}</span>
              </div>
              {Object.keys(errors).length > 0 && (
                <p className="text-oxblood">Please fix the highlighted fields above.</p>
              )}
              <button
                type="submit"
                className="min-h-12 cursor-pointer rounded-sm border border-ink bg-ink text-xs text-cream transition hover:border-oxblood hover:bg-oxblood"
              >
                Place order · ₱{total.toLocaleString()}
              </button>
              <p>Authenticated pairs. Secure payments. Carefully packed with their provenance record.</p>
            </aside>
          </form>
        </section>
      )}
    </>
  )
}