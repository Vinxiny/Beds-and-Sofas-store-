import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { CATEGORIES, formatPrice } from '../lib/products'
import { t } from '../lib/i18n'
import { Plus, Pencil, Trash2, LogOut, ArrowLeft } from 'lucide-react'

const ADMIN_KEY = 'beds_sofas_admin_session'

export default function Admin() {
  const { products, updateProducts, lang } = useStore()
  const [authed, setAuthed] = useState(() => !!sessionStorage.getItem(ADMIN_KEY))
  const [email, setEmail] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm())

  useEffect(() => {
    // Simple session gate – replace with real Google Auth later
    if (authed) sessionStorage.setItem(ADMIN_KEY, '1')
  }, [authed])

  function emptyForm() {
    return {
      id: '',
      name: '',
      nameEs: '',
      price: '',
      category: 'furniture',
      colors: '',
      description: '',
      descriptionEs: '',
      images: '',
      featured: false,
    }
  }

  const login = (e) => {
    e.preventDefault()
    // Demo: accept any Gmail-like email. User will replace with real Google Auth.
    if (email.includes('@')) {
      setAuthed(true)
    } else {
      alert('Enter a valid email (Gmail recommended for testing)')
    }
  }

  const logout = () => {
    sessionStorage.removeItem(ADMIN_KEY)
    setAuthed(false)
  }

  const startEdit = (p) => {
    setEditing(p.id)
    setForm({
      id: p.id,
      name: p.name,
      nameEs: p.nameEs || '',
      price: String(p.price),
      category: p.category,
      colors: (p.colors || []).join(', '),
      description: p.description || '',
      descriptionEs: p.descriptionEs || '',
      images: (p.images || []).join('\n'),
      featured: !!p.featured,
    })
  }

  const startNew = () => {
    setEditing('new')
    setForm(emptyForm())
  }

  const save = (e) => {
    e.preventDefault()
    const id =
      form.id ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString(36)

    const product = {
      id,
      name: form.name.trim(),
      nameEs: form.nameEs.trim(),
      price: Number(form.price) || 0,
      category: form.category,
      colors: form.colors
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      description: form.description.trim(),
      descriptionEs: form.descriptionEs.trim(),
      images: form.images
        .split('\n')
        .map((u) => u.trim())
        .filter(Boolean),
      featured: form.featured,
    }

    if (editing === 'new') {
      updateProducts([product, ...products])
    } else {
      updateProducts(products.map((p) => (p.id === editing ? product : p)))
    }
    setEditing(null)
    setForm(emptyForm())
  }

  const remove = (id) => {
    if (confirm('Delete this product?')) {
      updateProducts(products.filter((p) => p.id !== id))
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-cream-100 flex items-center justify-center px-4">
        <div className="card p-8 w-full max-w-sm">
          <img src="/logo.png" alt="" className="h-12 mx-auto mb-6 rounded-xl" />
          <h1 className="text-xl font-semibold text-center mb-1">
            {t(lang, 'admin')}
          </h1>
          <p className="text-sm text-ink-500 text-center mb-6">
            {t(lang, 'welcomeBack')}
          </p>
          <form onSubmit={login} className="space-y-3">
            <input
              type="email"
              className="input-field"
              placeholder="you@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary w-full">
              {t(lang, 'loginGoogle')}
            </button>
          </form>
          <p className="text-xs text-ink-300 text-center mt-4">
            Demo login — replace with real Google Auth before handover
          </p>
          <Link
            to="/"
            className="flex items-center justify-center gap-1 text-sm text-ink-500 mt-6 hover:text-ink-900"
          >
            <ArrowLeft className="w-4 h-4" /> Store
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream-100">
      <header className="bg-white border-b border-ink-900/5 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-4">
          <img src="/logo.png" alt="" className="h-8 rounded-lg" />
          <span className="font-semibold text-sm">{t(lang, 'admin')}</span>
          <div className="flex-1" />
          <Link to="/" className="text-sm text-ink-500 hover:text-ink-900">
            Store →
          </Link>
          <button onClick={logout} className="p-2 text-ink-500 hover:text-ink-900">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold">
            Products ({products.length})
          </h1>
          <button onClick={startNew} className="btn-primary !py-2.5 text-sm">
            <Plus className="w-4 h-4" />
            {t(lang, 'addProduct')}
          </button>
        </div>

        {editing && (
          <form onSubmit={save} className="card p-6 mb-8 space-y-4">
            <h2 className="font-semibold">
              {editing === 'new' ? t(lang, 'addProduct') : t(lang, 'editProduct')}
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                className="input-field"
                placeholder={t(lang, 'productName') + ' (EN)'}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                className="input-field"
                placeholder="Nombre (ES)"
                value={form.nameEs}
                onChange={(e) => setForm({ ...form, nameEs: e.target.value })}
              />
              <input
                className="input-field"
                type="number"
                placeholder={t(lang, 'price')}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
              <select
                className="input-field"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                className="input-field sm:col-span-2"
                placeholder="Colours (comma separated)"
                value={form.colors}
                onChange={(e) => setForm({ ...form, colors: e.target.value })}
              />
              <textarea
                className="input-field sm:col-span-2 min-h-[80px]"
                placeholder="Description (EN)"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
              <textarea
                className="input-field sm:col-span-2 min-h-[80px]"
                placeholder="Descripción (ES)"
                value={form.descriptionEs}
                onChange={(e) =>
                  setForm({ ...form, descriptionEs: e.target.value })
                }
              />
              <textarea
                className="input-field sm:col-span-2 min-h-[100px] font-mono text-xs"
                placeholder={t(lang, 'images')}
                value={form.images}
                onChange={(e) => setForm({ ...form, images: e.target.value })}
              />
              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                Featured on homepage
              </label>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                {t(lang, 'save')}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="space-y-2">
          {products.map((p) => (
            <div
              key={p.id}
              className="card p-4 flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-lg overflow-hidden bg-cream-200 shrink-0">
                {p.images?.[0] && (
                  <img
                    src={p.images[0]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{p.name}</p>
                <p className="text-sm text-ink-500">
                  {formatPrice(p.price)} · {p.category}
                  {p.featured ? ' · Featured' : ''}
                </p>
              </div>
              <button
                onClick={() => startEdit(p)}
                className="p-2 text-ink-400 hover:text-brand-600"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => remove(p.id)}
                className="p-2 text-ink-400 hover:text-red-500"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
