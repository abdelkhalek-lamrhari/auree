"use client"

export default function CTA() {
  return (
    <section className="py-32 bg-gradient-to-r from-primary via-primary/95 to-primary relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
        <p className="text-sm tracking-[0.2em] text-primary-foreground/70 mb-6 font-light">LIMITED TIME</p>
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-primary-foreground mb-6">
          Join the Aurée Circle
        </h2>
        <p className="text-lg font-light tracking-wide text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          Get exclusive access to new collections, member-only pricing, and personalized styling consultations
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 bg-accent text-accent-foreground text-sm tracking-widest hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 font-light">
            SUBSCRIBE NOW
          </button>
          <button className="px-10 py-4 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300 text-sm tracking-widest font-light">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  )
}
