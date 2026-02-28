
export default function Leistungen() {
  return (
    <section className="section-padding bg-surface">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="mb-20">Unsere Kernleistungen</h2>

        <div className="grid md:grid-cols-3 gap-12">
          {["Unfallgutachten", "Kaskogutachten", "Wertgutachten"].map((item) => (
            <div
              key={item}
              className="p-10 bg-white rounded-2xl shadow-soft hover:shadow-xl transition"
            >
              <h3 className="mb-6">{item}</h3>
              <p>
                Gerichtsfeste Bewertung nach neuesten BGH-Urteilen und
                VDI-Richtlinie 5900.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
