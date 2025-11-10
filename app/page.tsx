import Header from "@/components/header"
import Hero from "@/components/hero"
import FeaturedCollections from "@/components/featured-collections"
import ProductShowcase from "@/components/product-showcase"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeaturedCollections />
      <ProductShowcase />
      <CTA />
      <Footer />
    </main>
  )
}
