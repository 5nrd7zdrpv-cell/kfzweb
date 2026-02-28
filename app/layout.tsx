import './globals.css'
import Image from 'next/image'
import { ReactNode } from 'react'

const navItems = [
  { href: '/', label: 'Start' },
  { href: '/leistungen', label: 'Leistungen' },
  { href: '/kontakt', label: 'Kontakt' },
  { href: '/admin', label: 'Admin' },
  { href: '/login', label: 'Login' },
  { href: '/admin/blog', label: 'Blog' },
]

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-[#0B1F3B] text-gray-900">
        <header className="sticky top-0 z-50 border-b border-white/20 bg-[#0B1F3B]/95 text-white backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
            <a
              href="/"
              className="shrink-0 rounded-full border border-white/20 bg-white/10 p-1 transition hover:bg-white/15"
              aria-label="Zur Startseite"
            >
              <Image
                src="/branding/Download (1).png"
                alt="KFZ Wesermarsch Rundlogo"
                width={72}
                height={72}
                priority
                className="rounded-full"
              />
            </a>

            <nav className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto whitespace-nowrap text-sm font-medium md:justify-end md:gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-white/20 px-4 py-2 transition hover:border-accent hover:text-accent"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a href="tel:015120062889" className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black md:inline-flex">
              📞 Soforthilfe
            </a>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-32 border-t bg-gray-50">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-3">
            <div>
              <Image src="/branding/Download (1).png" alt="KFZ Wesermarsch Rundlogo" width={110} height={110} />
            </div>

            <div className="text-sm text-gray-600">
              <p>Gerichtsfeste Gutachten • Unfallanalyse • Fahrzeugbewertung</p>
              <p className="mt-2">Wesermarsch & Umgebung</p>
            </div>

            <div className="text-sm text-gray-600 md:text-right">© {new Date().getFullYear()} KFZ Sachverständigenbüro Wesermarsch</div>
          </div>
        </footer>
      </body>
    </html>
  )
}
