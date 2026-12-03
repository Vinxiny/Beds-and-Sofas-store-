import { useMemo } from 'react'
import { useStore } from '../lib/store'
import { CATEGORIES } from '../lib/products'
import { t } from '../lib/i18n'
import ProductCard from '../components/ProductCard'
import { Search } from 'lucide-react'

export default function Shop() {
  const { products, lang, search, setSearch, category, setCategory } = useStore()

  const filtered = useMemo(() => {
    let list = products
    if (category !== 'all') {
      list = list.filter((p) => p.category === category)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.nameEs && p.nameEs.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q))
      )
    }
    return list
  }, [products, category, search])

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-6">
        {t(lang, 'shop')}
      </h1>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-300" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t(lang, 'searchPlaceholder')}
          className="input-field !pl-11"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              category === c.id
                ? 'bg-brand-600 text-white'
                : 'bg-white text-ink-700 border border-ink-900/10 hover:border-brand-300'
            }`}
          >
            {lang === 'es' ? c.labelEs : c.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-ink-500 text-center py-20">{t(lang, 'noResults')}</p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
