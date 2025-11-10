"use client"

const collections = [
  {
    id: 1,
    name: "URBAN EDGE",
    description: "Bold geometric frames for the modern urbanite",
    image: "/premium-black-rectangular-sunglasses-modern-minima.jpg",
    tag: "SUNGLASSES",
  },
  {
    id: 2,
    name: "CLASSIC LUXURY",
    description: "Timeless elegance in handcrafted acetate",
    image: "/luxury-vintage-style-cat-eye-sunglasses-tortoisesh.jpg",
    tag: "EYEGLASSES",
  },
  {
    id: 3,
    name: "MINIMALIST",
    description: "Refined simplicity meets perfect functionality",
    image: "/minimalist-thin-metal-frame-sunglasses-rose-gold-e.jpg",
    tag: "SUNGLASSES",
  },
]

export default function FeaturedCollections() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-sm tracking-[0.2em] text-muted-foreground mb-4">OUR COLLECTIONS</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Discover Our Signature Lines</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground font-light tracking-wide">
            Each collection represents years of craftsmanship and attention to detail
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, idx) => (
            <div
              key={collection.id}
              className={`group cursor-pointer transition-all duration-500 animate-fade-in-up`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="relative overflow-hidden mb-6 h-96 bg-muted">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 text-xs tracking-widest font-light">
                  {collection.tag}
                </span>
              </div>
              <h3 className="text-2xl font-light tracking-tight mb-2">{collection.name}</h3>
              <p className="text-muted-foreground font-light tracking-wide mb-4">{collection.description}</p>
              <button className="text-accent hover:text-accent/80 text-sm tracking-widest font-light transition-colors">
                EXPLORE →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
