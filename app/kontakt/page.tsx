
'use client'

import AnimatedSection from '../components/AnimatedSection'

export default function Kontakt() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <AnimatedSection>
          <h2 className="mb-6">Jetzt Anspruch sichern.</h2>
          <p className="max-w-2xl mx-auto mb-12">
            Nach einem Unfall zählt Geschwindigkeit und Präzision. 
            Vereinbaren Sie jetzt einen Termin – kostenfrei im Haftpflichtfall.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="bg-white p-12 rounded-3xl shadow-premium space-y-6">

            <div className="text-2xl font-semibold text-accent">
              📞 0151 20062889
            </div>

            <p className="text-muted">
              Vor-Ort-Termine in der gesamten Wesermarsch innerhalb von 24 Stunden.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
              <a
                href="tel:015120062889"
                className="bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-secondary transition"
              >
                Direkt anrufen
              </a>

              <a
                href="mailto:info@gutachter-wesermarsch.de"
                className="border border-gray-300 px-8 py-4 rounded-xl font-semibold hover:bg-surface transition"
              >
                E-Mail senden
              </a>
            </div>

          </div>
        </AnimatedSection>

      </div>
    </section>
  )
}
