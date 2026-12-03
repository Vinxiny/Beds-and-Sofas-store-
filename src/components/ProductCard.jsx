import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { formatPrice } from '../lib/products'
import { t } from '../lib/i18n'

export default function ProductCard({ product }) {
  const { lang } = useStore()
  const name = lang === 'es' && product.nameEs ? product.nameEs : product.name
  const img = product.images?.[0]

  return (
    <Link
      to={`/product/${product.id}`}
      className="group card overflow-hidden transition hover:shadow-soft"
    >
      <div className="aspect-[4/3] bg-cream-200 overflow-hidden">
        {img ? (
          <img
            src={img}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-300 text-sm">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-ink-900 line-clamp-2 group-hover:text-brand-600 transition">
          {name}
        </h3>
        <p className="mt-1.5 font-semibold text-ink-900">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}
