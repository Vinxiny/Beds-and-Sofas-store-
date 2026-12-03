import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { t } from '../lib/i18n'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const { products, lang } = useStore()
  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream-200">
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-brand-600 font-semibold text-sm tracking-wide mb-3">
              La Zenia · Alicante
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-ink-900 leading-[1.1]">
              {lang === 'es' ? 'Descanso de verdad' : 'Rest that feels right'}
            </h1>
            <p className="mt-5 text-ink-500 text-lg max-w-md leading-relaxed">
              {lang === 'es'
                ? 'Camas, colchones y sofás de calidad. Entrega local gratuita y atención personal.'
                : 'Quality beds, mattresses and sofas. Free local delivery and personal service.'}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary">
                {t(lang, 'shopAll')}
              </Link>
              <Link to="/about" className="btn-secondary">
                {t(lang, 'about')}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft bg-cream-300">
            <img
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80"
              alt="Premium bedroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl font-semibold">{t(lang, 'featured')}</h2>
          <Link to="/shop" className="text-sm font-semibold text-brand-600 hover:underline">
            {t(lang, 'shopAll')} →
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-white border-y border-ink-900/5">
        <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="font-semibold text-ink-900">4.8 ★ Google</p>
            <p className="text-sm text-ink-500 mt-1">
              {lang === 'es' ? 'Valoraciones reales' : 'Real customer reviews'}
            </p>
          </div>
          <div>
            <p className="font-semibold text-ink-900">{t(lang, 'freeDelivery')}</p>
            <p className="text-sm text-ink-500 mt-1">Costa Blanca area</p>
          </div>
          <div>
            <p className="font-semibold text-ink-900">
              {lang === 'es' ? 'Tienda física' : 'Showroom in La Zenia'}
            </p>
            <p className="text-sm text-ink-500 mt-1">Centro Comercial Zeniamar</p>
          </div>
        </div>
      </section>
    </div>
  )
}
