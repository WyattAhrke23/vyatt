import { useState } from 'react'
import { products } from '../data/products'
import FilterPanel from '../components/FilterPanel'
import ProductCard from '../components/ProductCard'
import ConditionGuide from '../components/ConditionGuide'

export default function BrowsePage({ initialCategory = 'all', onQuickView, onAdd, wishlist, onToggleWish }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(initialCategory)
  const [selectedEras, setSelectedEras] = useState([])
  const [selectedConditions, setSelectedConditions] = useState([])
  const [sort, setSort] = useState('featured')

  const toggle = (list, setList, value) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  const clearAll = () => {
    setSearch('')
    setCategory('all')
    setSelectedEras([])
    setSelectedConditions([])
    setSort('featured')
  }

  const term = search.trim().toLowerCase()

  const visible = products
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => selectedEras.length === 0 || selectedEras.includes(p.era))
    .filter((p) => selectedConditions.length === 0 || selectedConditions.includes(p.condition))
    .filter(
      (p) =>
        term === '' ||
        p.name.toLowerCase().includes(term) ||
        p.origin.toLowerCase().includes(term)
    )
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      return a.id - b.id
    })

  return (
    <>
      <section className="px-6 py-12 md:px-12 md:py-16 lg:px-20">
        <small>The collection / Browse shoes</small>
        <h1 className="mb-2.5 mt-[18px] text-[40px] leading-[1.16] md:text-[56px]">
          Find your next pair.
        </h1>
        <p className="text-muted">Every pair is one of a kind. Search, filter, and take your time.</p>
      </section>

      <div className="grid gap-12 px-6 pb-20 md:grid-cols-[190px_1fr] md:px-12 lg:grid-cols-[216px_1fr] lg:px-20">
        <FilterPanel
          category={category}
          selectedEras={selectedEras}
          selectedConditions={selectedConditions}
          onCategory={setCategory}
          onToggleEra={(era) => toggle(selectedEras, setSelectedEras, era)}
          onToggleCondition={(c) => toggle(selectedConditions, setSelectedConditions, c)}
          onClear={clearAll}
        />

        <div>
          <div className="mb-8 flex flex-col gap-4 border-b border-line pb-5 text-[11px] text-muted md:flex-row md:items-center md:justify-between">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or country"
              className="min-h-[46px] w-full border border-line bg-cream px-3 text-xs text-ink md:max-w-xs"
            />
            <div className="flex items-center gap-4">
              <span>
                {visible.length} {visible.length === 1 ? 'pair' : 'pairs'}
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="cursor-pointer border border-line bg-parchment p-2.5 text-ink"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="border border-line p-12 text-center text-muted">
              No pairs match your search. Try clearing a filter.
            </div>
          ) : (
            <div className="grid gap-x-7 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => (
               <ProductCard key={p.id} product={p} onQuickView={onQuickView} onAdd={onAdd} wished={wishlist.includes(p.id)} onToggleWish={onToggleWish}
/>
              ))}
            </div>
          )}

          <ConditionGuide />
        </div>
      </div>
    </>
  )
}