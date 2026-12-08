import { useState } from 'react'

const links = [
  { id: 'browse', label: 'Browse Shoes', icon: '/icons/9cfb1.svg' },
  { id: 'account', label: 'Account', icon: '/icons/82b0c.svg' },
  { id: 'about', label: 'About', icon: '/icons/4ee4d.svg' },
  { id: 'cart', label: 'Cart', icon: '/icons/4def8.svg' },
]

export default function Navbar({ page, onNavigate, cartCount }) {
  const [open, setOpen] = useState(false)

  const go = (id) => {
    onNavigate(id)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-30 bg-parchment/95 shadow-[0_8px_24px_rgba(58,42,30,.06)]">
      <div className="grid h-[30px] place-items-center bg-ink text-[8px] text-parchment md:text-[10px]">
        AUTHENTICATED VINTAGE · DELIVERED ACROSS THE PHILIPPINES
      </div>

      <div className="relative flex h-[72px] items-center justify-between border-b border-line px-6 md:h-[91px] md:px-12 lg:px-20">
        <button
          type="button"
          onClick={() => go('home')}
          className="flex cursor-pointer items-center gap-3 font-display text-2xl md:text-3xl"
          aria-label="VYATT home"
        >
          <span className="grid h-8 w-7 place-items-center border border-copper text-xl md:h-[38px] md:w-[33px] md:text-2xl">
            V
          </span>
          VYATT
        </button>

        <nav
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col border-b border-line bg-cream px-6 py-5 md:static md:flex md:flex-row md:items-center md:gap-9 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map(({ id, label, icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => go(id)}
              className={`flex cursor-pointer items-center gap-2 border-b py-3.5 text-left text-xs transition-colors hover:border-copper hover:text-copper md:py-2 ${
                page === id ? 'border-copper text-copper' : 'border-transparent'
              }`}
            >
              <img src={icon} alt="" className="h-4 w-4" />
              {id === 'cart' ? `Cart (${cartCount})` : label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="cursor-pointer text-xs md:hidden"
          aria-expanded={open}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}