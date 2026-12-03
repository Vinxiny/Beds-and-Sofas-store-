import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useStore } from '../lib/store'
import { formatPrice } from '../lib/products'
import { t } from '../lib/i18n'
import { Trash2 } from 'lucide-react'

export default function Cart() {
  const {
    cart,
    updateQty,
    removeFromCart,
    cartTotal,
    lang,
    buildWhatsAppUrl,
  } = useStore()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  if (cart.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <p className="text-ink-500 text-lg mb-6">{t(lang, 'emptyCart')}</p>
        <Link to="/shop" className="btn-primary">
          {t(lang, 'continueShopping')}
        </Link>
      </div>
    )
  }

  const checkout = () => {
    const url = buildWhatsAppUrl(name, phone)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-semibold mb-8">{t(lang, 'cart')}</h1>

      <div className="space-y-4 mb-10">
        {cart.map((item) => {
          const label =
            lang === 'es' && item.nameEs ? item.nameEs : item.name
          return (
            <div
              key={item.key}
              className="card p-4 flex gap-4 items-center"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-cream-200 shrink-0">
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{label}</p>
                {item.color && (
                  <p className="text-xs text-ink-500">{item.color}</p>
                )}
                <p className="text-sm font-semibold mt-0.5">
                  {formatPrice(item.price)}
                </p>
              </div>
              <div className="flex items-center border border-ink-900/10 rounded-lg overflow-hidden">
                <button
                  className="px-3 py-1.5 hover:bg-cream-200"
                  onClick={() => updateQty(item.key, item.qty - 1)}
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-medium">
                  {item.qty}
                </span>
                <button
                  className="px-3 py-1.5 hover:bg-cream-200"
                  onClick={() => updateQty(item.key, item.qty + 1)}
                >
                  +
                </button>
              </div>
              <p className="font-semibold w-20 text-right hidden sm:block">
                {formatPrice(item.price * item.qty)}
              </p>
              <button
                onClick={() => removeFromCart(item.key)}
                className="p-2 text-ink-300 hover:text-red-500"
                aria-label={t(lang, 'remove')}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )
        })}
      </div>

      <div className="card p-6 space-y-4">
        <div className="flex justify-between text-lg font-semibold">
          <span>{t(lang, 'total')}</span>
          <span>{formatPrice(cartTotal)}</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 pt-2">
          <input
            className="input-field"
            placeholder={lang === 'es' ? 'Tu nombre' : 'Your name'}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="input-field"
            placeholder={lang === 'es' ? 'Teléfono' : 'Phone'}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <button onClick={checkout} className="btn-primary w-full !py-4 text-base">
          {t(lang, 'checkoutWhatsApp')}
        </button>
        <p className="text-xs text-ink-300 text-center">
          {lang === 'es'
            ? 'Se abrirá WhatsApp con tu pedido listo para enviar'
            : 'Opens WhatsApp with your order ready to send'}
        </p>
      </div>
    </div>
  )
}
