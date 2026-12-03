import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../lib/store'
import { formatPrice } from '../lib/products'
import { t } from '../lib/i18n'
import ProductCard from '../components/ProductCard'

export default function Product() {
  const { id } = useParams()
  const { products, lang, addToCart } = useStore()
  const product = products.find((p) => p.id === id)
  const [activeImg, setActiveImg] = useState(0)
  const [color, setColor] = useState(product?.colors?.[0] || null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-ink-500">Product not found</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">
          {t(lang, 'shopAll')}
        </Link>
      </div>
    )
  }

  const name = lang === 'es' && product.nameEs ? product.nameEs : product.name
  const desc =
    lang === 'es' && product.descriptionEs
      ? product.descriptionEs
      : product.description
  const images = product.images?.length ? product.images : []

  const handleAdd = () => {
    addToCart(product, qty, color)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Gallery */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-cream-200 mb-3">
            {images[activeImg] ? (
              <img
                src={images[activeImg]}
                alt={name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-ink-300">
                No image
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                    activeImg === i
                      ? 'border-brand-600'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            {name}
          </h1>
          <p className="mt-3 text-2xl font-semibold text-ink-900">
            {formatPrice(product.price)}
          </p>

          {product.colors?.length > 0 && (
            <div className="mt-8">
              <p className="text-sm font-medium mb-2">{t(lang, 'colors')}</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`rounded-full px-4 py-2 text-sm border transition ${
                      color === c
                        ? 'border-brand-600 bg-brand-50 text-brand-700'
                        : 'border-ink-900/10 hover:border-ink-900/30'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center border border-ink-900/10 rounded-xl overflow-hidden">
              <button
                className="px-4 py-3 text-lg hover:bg-cream-200"
                onClick={() => setQty(Math.max(1, qty - 1))}
              >
                −
              </button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button
                className="px-4 py-3 text-lg hover:bg-cream-200"
                onClick={() => setQty(qty + 1)}
              >
                +
              </button>
            </div>
            <button onClick={handleAdd} className="btn-primary flex-1">
              {added ? '✓' : t(lang, 'addToCart')}
            </button>
          </div>

          {desc && (
            <div className="mt-10">
              <h2 className="font-semibold mb-2">{t(lang, 'description')}</h2>
              <p className="text-ink-500 leading-relaxed">{desc}</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold mb-6">
            {t(lang, 'related')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
