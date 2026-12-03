import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, Menu, X, Globe } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../lib/store'
import { t } from '../lib/i18n'

export default function Layout({ children }) {
  const { cartCount, lang, setLang, search, setSearch } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = useNavigate()

  const nav = [
    { to: '/', label: t(lang, 'home') },
    { to: '/shop', label: t(lang, 'shop') },
    { to: '/about', label: t(lang, 'about') },
  ]

  const onSearch = (e) => {
    e.preventDefault()
    navigate('/shop')
    setSearchOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="bg-brand-600 text-white text-center text-xs sm:text-sm py-2 px-4">
        {t(lang, 'freeDelivery')} · La Zenia, Alicante
      </div>

      <header className="sticky top-0 z-40 bg-cream-100/95 backdrop-blur border-b border-ink-900/5">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src="/logo.png" alt="Beds & Sofas" className="h-10 w-auto rounded-lg" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 ml-8">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? 'text-brand-600' : 'text-ink-700 hover:text-ink-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex-1" />

          <button
            className="p-2 text-ink-700 hover:text-ink-900"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            className="p-2 text-ink-700 hover:text-ink-900 text-xs font-semibold uppercase tracking-wide"
            onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
          >
            <Globe className="w-5 h-5 sm:hidden" />
            <span className="hidden sm:inline">{lang === 'en' ? 'ES' : 'EN'}</span>
          </button>

          <Link to="/cart" className="relative p-2 text-ink-700 hover:text-ink-900">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center px-1">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile search */}
        {searchOpen && (
          <div className="border-t border-ink-900/5 px-4 py-3 bg-white">
            <form onSubmit={onSearch} className="flex gap-2">
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t(lang, 'searchPlaceholder')}
                className="input-field flex-1"
              />
              <button type="submit" className="btn-primary !py-3">
                <Search className="w-4 h-4" />
              </button>
              <button type="button" className="btn-secondary !py-3" onClick={() => setSearchOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-900/40" onClick={() => setMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-white shadow-xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <img src="/logo.png" alt="Beds & Sofas" className="h-9 rounded-lg" />
              <button onClick={() => setMenuOpen(false)} className="p-2">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium ${
                      isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      <footer className="border-t border-ink-900/5 bg-white mt-16">
        <div className="max-w-6xl mx-auto px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <div>
            <img src="/logo.png" alt="Beds & Sofas" className="h-10 rounded-lg mb-4" />
            <p className="text-sm text-ink-500 leading-relaxed">
              {t(lang, 'aboutIntro')}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">{t(lang, 'visitStore')}</h4>
            <p className="text-sm text-ink-500 leading-relaxed">
              C. Maestro Torralba, Local 3 & 9<br />
              Centro Comercial Zeniamar<br />
              03189 La Zenia, Alicante
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">{t(lang, 'whatsappUs')}</h4>
            <a
              href="https://wa.me/34693477440"
              className="text-sm text-brand-600 font-medium hover:underline"
            >
              +34 693 47 74 40
            </a>
            <p className="text-sm text-ink-500 mt-2">bedsysofas@gmail.com</p>
          </div>
        </div>
        <div className="border-t border-ink-900/5 py-4 text-center text-xs text-ink-300">
          © {new Date().getFullYear()} Beds & Sofas Spain
        </div>
      </footer>
    </div>
  )
}
