"use client"

const products = [
  {
    id: 1,
    name: "METROPOLIS",
    price: "$485",
    image: "/luxury-modern-black-sunglasses-premium-quality-pro.jpg",
  },
  {
    id: 2,
    name: "VINTAGE SOUL",
    price: "$520",
    image: "/retro-vintage-sunglasses-brown-gold-metal-frame-el.jpg",
  },
  {
    id: 3,
    name: "AZURE",
    price: "$445",
    image: "/blue-gradient-sunglasses-luxurious-female-fashion-.jpg",
  },
  {
    id: 4,
    name: "NOCTURNE",
    price: "$510",
    image: "/dark-premium-sunglasses-sleek-masculine-design-lux.jpg",
  },
  {
    id: 5,
    name: "ETHEREAL",
    price: "$495",
    image: "/transparent-frame-sunglasses-minimalist-elegant-so.jpg",
  },
  {
    id: 6,
    name: "SOLAR",
    price: "$505",
    image: "/gradient-lens-sunglasses-sunset-reflection-luxury-.jpg",
  },
]

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-sm tracking-[0.2em] text-muted-foreground mb-4">CURATED SELECTION</p>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight">The Aurée Collection</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer bg-background rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-all duration-500"
            >
              <div className="relative overflow-hidden h-72 bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-light tracking-wide mb-2">{product.name}</h3>
                <p className="text-accent font-light tracking-widest mb-4">{product.price}</p>
                <button className="w-full py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-sm tracking-widest font-light">
                  VIEW DETAILS
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
