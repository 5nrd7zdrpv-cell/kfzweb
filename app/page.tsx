import Image from 'next/image'

const quickLinks = [
  { href: '/leistungen', title: 'Leistungen', copy: 'Gutachten, Bewertungen und forensische Dokumentation.' },
  { href: '/kontakt', title: 'Kontakt', copy: 'Direkter Draht für Soforthilfe und Terminbuchung.' },
  { href: '/admin/blog', title: 'Ratgeber', copy: 'Aktuelle Beiträge rund um Schadenfälle und Nachweise.' },
  { href: '/login', title: 'Mandantenbereich', copy: 'Sicherer Zugriff auf Ihre Vorgänge und Updates.' },
]

export default function Home() {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3B] text-white">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-gray-100 to-gray-50" />

      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-8 rounded-3xl border border-white/20 bg-[#0B1F3B]/85 p-6 shadow-2xl md:grid-cols-[220px_1fr] md:items-center md:p-10">
          <div className="mx-auto w-fit md:mx-0">
            <Image
              src="/branding/Download.png"
              alt="KFZ Wesermarsch Logo"
              width={180}
              height={180}
              priority
              className="rounded-full"
            />
          </div>

          <div>
            <Image
              src="/branding/Download.png"
              alt="Seitentrennlogo"
              width={108}
              height={108}
              className="mb-4 rounded-full"
            />
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Technische Präzision.
              <span className="mt-3 block text-accent">Juristisch belastbar dokumentiert.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-gray-200 md:text-lg">
              Industrielle Fahrzeugkompetenz trifft rechtssichere Beweissicherung. Für maximale
              Durchsetzbarkeit – regional verwurzelt.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="/kontakt" className="rounded-xl bg-black px-8 py-4 text-center font-semibold text-white shadow-lg transition hover:bg-gray-800">
                Termin vereinbaren
              </a>
              <a href="tel:015120062889" className="rounded-xl border border-gray-300 px-8 py-4 text-center font-semibold transition hover:bg-white/10">
                📞 Soforthilfe
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-white md:text-2xl">Startseite erweitert um weitere Reiter</h2>
          <div className="no-scrollbar mt-4 flex items-stretch gap-4 overflow-x-auto pb-3">
            {quickLinks.map((link) => (
              <div key={link.href} className="flex min-w-[360px] flex-1 gap-4">
                <div className="flex w-[96px] shrink-0 items-center justify-center">
                  <Image
                    src="/branding/Download.png"
                    alt="Trennlogo"
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                </div>
                <a
                  href={link.href}
                  className="flex-1 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur transition hover:border-accent hover:bg-white/15"
                >
                  <p className="text-lg font-semibold text-white">{link.title}</p>
                  <p className="mt-2 text-sm text-gray-200">{link.copy}</p>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
