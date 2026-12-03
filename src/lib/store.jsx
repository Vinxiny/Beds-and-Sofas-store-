import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadProducts, saveProducts } from './products'

const StoreContext = createContext(null)

const WHATSAPP = '34693477440' // +34 693 47 74 40 without + or spaces
const CART_KEY = 'beds_sofas_cart_v1'
const LANG_KEY = 'beds_sofas_lang'

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => loadProducts())
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]')
    } catch {
      return []
    }
  })
  const [lang, setLang] = useState(() => localStorage.getItem(LANG_KEY) || 'en')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang)
  }, [lang])

  const updateProducts = (next) => {
    setProducts(next)
    saveProducts(next)
  }

  const addToCart = (product, qty = 1, color = null) => {
    setCart((prev) => {
      const key = `${product.id}_${color || 'default'}`
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, qty: i.qty + qty } : i
        )
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          nameEs: product.nameEs,
          price: product.price,
          image: product.images?.[0],
          color,
          qty,
        },
      ]
    })
  }

  const updateQty = (key, qty) => {
    if (qty < 1) {
      setCart((prev) => prev.filter((i) => i.key !== key))
      return
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)))
  }

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((i) => i.key !== key))
  }

  const clearCart = () => setCart([])

  const cartTotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cart]
  )

  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart]
  )

  const buildWhatsAppUrl = (customerName = '', customerPhone = '') => {
    const lines = cart.map((i) => {
      const label = lang === 'es' && i.nameEs ? i.nameEs : i.name
      const colorBit = i.color ? ` (${i.color})` : ''
      return `• ${label}${colorBit} x${i.qty} — €${i.price * i.qty}`
    })
    const message = [
      lang === 'es' ? 'Hola, me gustaría pedir:' : 'Hello, I would like to order:',
      '',
      ...lines,
      '',
      `${lang === 'es' ? 'Total' : 'Total'}: €${cartTotal}`,
      customerName ? `${lang === 'es' ? 'Nombre' : 'Name'}: ${customerName}` : '',
      customerPhone ? `${lang === 'es' ? 'Teléfono' : 'Phone'}: ${customerPhone}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`
  }

  const value = {
    products,
    updateProducts,
    cart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount,
    lang,
    setLang,
    search,
    setSearch,
    category,
    setCategory,
    buildWhatsAppUrl,
    WHATSAPP,
  }

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
