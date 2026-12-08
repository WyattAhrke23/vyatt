import { useState } from 'react'
import { products } from './data/products'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PromiseStrip from './components/PromiseStrip'
import ProductCard from './components/ProductCard'
import QuickViewModal from './components/QuickViewModal'
import Footer from './components/Footer'
import BrowsePage from './pages/BrowsePage'
import CartPage from './pages/CartPage'
import AccountPage from './pages/AccountPage'
import AboutPage from './pages/AboutPage'
import ConditionGuide from './components/ConditionGuide'
import CategoryLinks from './components/CategoryLinks'
import TrustSection from './components/TrustSection'
import StorySection from './components/StorySection'

export default function App() {
  const [page, setPage] = useState('home')
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([3, 4, 6])
  const [quickView, setQuickView] = useState(null)
  const [browseCategory, setBrowseCategory] = useState('all')

  const navigate = (id) => {
  if (id === 'browse') setBrowseCategory('all')
  setPage(id)
  window.scrollTo({ top: 0 })
}

  const openCategory = (id) => {
    navigate('browse')
    setBrowseCategory(id)
}

  // every pair is one of a kind, so it can only be in the cart once
  const addToCart = (product) => {
    setCart((current) =>
      current.some((item) => item.id === product.id) ? current : [...current, product]
    )
  }

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  const clearCart = () => setCart([])

  const toggleWish = (id) => {
    setWishlist((current) =>
      current.includes(id) ? current.filter((w) => w !== id) : [...current, id]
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
          <ProductCard
            key={p.id}
            product={p}
            onQuickView={setQuickView}
            onAdd={addToCart}
            wished={wishlist.includes(p.id)}
            onToggleWish={toggleWish}
          />
        ))}
      </div>
      <ConditionGuide />
      <CategoryLinks onPick={openCategory} />
    </section>
    <TrustSection onAbout={() => navigate('about')} />
    <StorySection onAbout={() => navigate('about')} />
  </>
)}

        {page === 'browse' && (
  <BrowsePage
    key={browseCategory}
    initialCategory={browseCategory}
    onQuickView={setQuickView}
    onAdd={addToCart}
    wishlist={wishlist}
    onToggleWish={toggleWish}
  />
)}

        {page === 'cart' && (
          <CartPage
            cart={cart}
            onRemove={removeFromCart}
            onNavigate={navigate}
            onOrderPlaced={clearCart}
          />
        )}

        {page === 'account' && (
          <AccountPage
            wishlist={wishlist}
            onToggleWish={toggleWish}
            onAdd={addToCart}
            onQuickView={setQuickView}
            onNavigate={navigate}
          />
        )}

        {page === 'about' && <AboutPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} onAdd={addToCart} />
    </div>
  )
}