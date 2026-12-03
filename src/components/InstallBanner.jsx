import { useEffect, useState } from 'react'
import { Download, X } from 'lucide-react'
import { useStore } from '../lib/store'
import { t } from '../lib/i18n'

export default function InstallBanner() {
  const { lang } = useStore()
  const [deferred, setDeferred] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const dismissed = sessionStorage.getItem('pwa_dismissed')
    if (dismissed || window.matchMedia('(display-mode: standalone)').matches) {
      return
    }

    const handler = (e) => {
      e.preventDefault()
      setDeferred(e)
      setVisible(true)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const install = async () => {
    if (!deferred) return
    deferred.prompt()
    const { outcome } = await deferred.userChoice
    if (outcome === 'accepted') setVisible(false)
    setDeferred(null)
  }

  const dismiss = () => {
    setVisible(false)
    sessionStorage.setItem('pwa_dismissed', '1')
  }

  if (!visible) return null

  return (
    <div className="install-banner fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto">
      <div className="card p-4 flex items-center gap-3 shadow-soft border border-ink-900/5">
        <img src="/logo.png" alt="" className="w-12 h-12 rounded-xl shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm">{t(lang, 'installApp')}</p>
          <p className="text-xs text-ink-500">{t(lang, 'installAppDesc')}</p>
        </div>
        <button onClick={install} className="btn-primary !py-2 !px-3 text-xs shrink-0">
          <Download className="w-3.5 h-3.5" />
          {t(lang, 'install')}
        </button>
        <button onClick={dismiss} className="p-1.5 text-ink-300 hover:text-ink-500" aria-label="Dismiss">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
