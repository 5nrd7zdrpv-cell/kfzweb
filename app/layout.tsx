
import './globals.css'
import Image from 'next/image'
import { ReactNode } from 'react'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body className="bg-[#0B1F3B] text-gray-900">

        <header className="sticky top-0 z-50 bg-[#0B1F3B] text-white bg-[#0B1F3B]/95 backdrop-blur border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">

            <div className="flex items-center gap-4">
              <Image
                src="/branding/Download.png"
                alt="KFZ Sachverständigenbüro Wesermarsch"
                width={300}
                height={90}
                priority
              />
            </div>

            <nav className="hidden md:flex gap-10 text-sm font-medium">
              <a href="/" className="hover:text-accent transition">Start</a>
              <a href="/leistungen" className="hover:text-accent transition">Leistungen</a>
              <a href="/kontakt" className="hover:text-accent transition">Kontakt</a>
            </nav>

            <a href="tel:015120062889"
               className="md:hidden text-sm font-semibold text-accent">
              📞 Anrufen
            </a>

          </div>
        </header>

        <main>{children}</main>

        <footer className="bg-gray-50 border-t mt-32">
          <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10 items-center">

            <div>
              <Image
                src="/branding/Download (1).png"
                alt="KFZ Wesermarsch Rundlogo"
                width={110}
                height={110}
              />
            </div>

            <div className="text-sm text-gray-600">
              <p>Gerichtsfeste Gutachten • Unfallanalyse • Fahrzeugbewertung</p>
              <p className="mt-2">Wesermarsch & Umgebung</p>
            </div>

            <div className="text-sm text-gray-600 md:text-right">
              © {new Date().getFullYear()} KFZ Sachverständigenbüro Wesermarsch
            </div>

          </div>
        </footer>

      </body>
    </html>
  )
}
