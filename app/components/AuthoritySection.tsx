
import AnimatedSection from './AnimatedSection'

export default function AuthoritySection() {
  return (
    <section className="py-32 bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <AnimatedSection>
          <h2 className="text-4xl font-bold mb-8">
            Fachlich geprüft. Gerichtsfest anerkannt.
          </h2>
        </AnimatedSection>

        <AnimatedSection>
          <div className="grid md:grid-cols-3 gap-10 text-sm md:text-base">
            <div>
              <div className="text-accent font-semibold mb-3">
                VDI 5900 Blatt 2
              </div>
              <p>
                Konforme Begutachtung nach aktueller Richtlinie (Stand 2025).
              </p>
            </div>

            <div>
              <div className="text-accent font-semibold mb-3">
                SBW geprüft
              </div>
              <p>
                Qualifikationsstufe 6 (EQR) – höchste fachliche Standards.
              </p>
            </div>

            <div>
              <div className="text-accent font-semibold mb-3">
                BGH 2025
              </div>
              <p>
                Berücksichtigung aktueller Rechtsprechung zur fiktiven Abrechnung.
              </p>
            </div>
          </div>
        </AnimatedSection>

      </div>
    </section>
  )
}
