import { useState } from 'react'
import { products } from './data/products'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PromiseStrip from './components/PromiseStrip'
import ProductCard from './components/ProductCard'
import QuickViewModal from './components/QuickViewModal'
import Footer from './components/Footer'
import BrowsePage from './pages/BrowsePage'

export default function App() {
  const [page, setPage] = useState('home')
  const [cart, setCart] = useState([])
  const [quickView, setQuickView] = useState(null)

  const navigate = (id) => {
    setPage(id)
    window.scrollTo({ top: 0 })
  }

  // every pair is one of a kind, so it can only be in the cart once
  const addToCart = (product) => {
    setCart((current) =>
      current.some((item) => item.id === product.id) ? current : [...current, product]
    )
  }

  return (
    <div className="min-h-screen bg-parchment">
      <Navbar page={page} onNavigate={navigate} cartCount={cart.length} />

      <main>
        {page === 'home' && (
          <>
            <Hero onShop={() => navigate('browse')} onAbout={() => navigate('about')} />
            <PromiseStrip />
            <section className="px-6 py-20 md:px-12 lg:px-20">
              <small>Fresh from the archive</small>
              <h2 className="mb-12 mt-3 text-[34px] md:text-[42px]">Chosen for their character.</h2>
              <div className="grid gap-x-7 gap-y-11 md:grid-cols-2 lg:grid-cols-4">
                {products.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickView} onAdd={addToCart} />
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'browse' && <BrowsePage onQuickView={setQuickView} onAdd={addToCart} />}

        {(page === 'account' || page === 'about' || page === 'cart') && (
          <section className="px-6 py-20 md:px-12 lg:px-20">
            <h1 className="text-[40px] capitalize md:text-6xl">{page}</h1>
            <p className="mt-4 text-muted">This page is coming next.</p>
          </section>
        )}
      </main>

      <Footer onNavigate={navigate} />
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} onAdd={addToCart} />
    </div>
  )
}