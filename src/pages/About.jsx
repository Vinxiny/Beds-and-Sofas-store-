import { useStore } from '../lib/store'
import { t } from '../lib/i18n'

export default function About() {
  const { lang } = useStore()

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl font-semibold text-center mb-4">
        {t(lang, 'aboutTitle')}
      </h1>
      <p className="text-center text-ink-500 text-lg max-w-2xl mx-auto mb-14">
        {t(lang, 'aboutIntro')}
      </p>

      {/* Couple */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
        <div className="rounded-3xl overflow-hidden shadow-soft aspect-[4/5] bg-cream-200">
          <img
            src="/about-couple.jpg"
            alt="Beds & Sofas owners"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold mb-4">
            {lang === 'es' ? 'Una empresa familiar' : 'A family business'}
          </h2>
          <p className="text-ink-500 leading-relaxed mb-4">
            {lang === 'es'
              ? 'En Beds & Sofas nos dedicamos a ayudarte a encontrar el descanso y el confort que mereces. Desde nuestro showroom en La Zenia ofrecemos camas, colchones, sofás y muebles de calidad, con un servicio cercano y profesional.'
              : 'At Beds & Sofas we help you find the rest and comfort you deserve. From our showroom in La Zenia we offer quality beds, mattresses, sofas and furniture, with friendly, professional service.'}
          </p>
          <p className="text-ink-500 leading-relaxed">
            {lang === 'es'
              ? 'Entrega local gratuita, montaje y retirada de tu mobiliario antiguo. Ven a visitarnos o pide por WhatsApp.'
              : 'Free local delivery, assembly, and removal of your old furniture. Visit us or order via WhatsApp.'}
          </p>
        </div>
      </div>

      {/* Staff */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1">
          <h2 className="font-display text-2xl font-semibold mb-4">
            {lang === 'es' ? 'Atención personal' : 'Personal service'}
          </h2>
          <p className="text-ink-500 leading-relaxed mb-4">
            {lang === 'es'
              ? 'Nuestro equipo está aquí para asesorarte: medidas, firmezas, tejidos y presupuestos. Sin prisas y con honestidad.'
              : 'Our team is here to advise you on sizes, firmness, fabrics and quotes. No pressure, just honest help.'}
          </p>
          <a
            href="https://wa.me/34693477440"
            className="btn-primary inline-flex mt-2"
          >
            {t(lang, 'whatsappUs')} · +34 693 47 74 40
          </a>
        </div>
        <div className="order-1 md:order-2 rounded-3xl overflow-hidden shadow-soft aspect-[4/3] bg-cream-200">
          <img
            src="/about-staff.jpg"
            alt="Beds & Sofas team"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-16 card p-8 text-center">
        <h3 className="font-display text-xl font-semibold mb-2">
          {t(lang, 'visitStore')}
        </h3>
        <p className="text-ink-500">
          C. Maestro Torralba, Local 3 & 9<br />
          Centro Comercial Zeniamar, 03189 La Zenia, Alicante
        </p>
      </div>
    </div>
  )
}
