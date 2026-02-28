
import Image from 'next/image'

export default function Home() {
  return (
    <section className="relative bg-[#0B1F3B] text-white overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50 -z-10" />

      <div className="max-w-6xl mx-auto px-6 py-28 md:py-40 text-center">

        <div className="flex justify-center mb-4 -mt-32">
          <Image
            src="/branding/Download (1).png"
            alt="KFZ Wesermarsch Siegel"
            width={240}
            height={240}
            priority
          />
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Technische Präzision.
          <span className="block text-accent mt-3">
            Juristisch belastbar dokumentiert.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto mt-8 text-base md:text-lg text-gray-600">
          Industrielle Fahrzeugkompetenz trifft rechtssichere Beweissicherung.
          Für maximale Durchsetzbarkeit – regional verwurzelt.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/kontakt"
            className="bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition shadow-lg"
          >
            Termin vereinbaren
          </a>

          <a
            href="tel:015120062889"
            className="border border-gray-300 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            📞 Soforthilfe
          </a>
        </div>

      </div>
    </section>
  )
}
