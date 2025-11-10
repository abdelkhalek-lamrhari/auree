"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-background to-secondary">
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury-sunglasses-advertisement-professional-model.jpg"
          alt="Hero - Luxury Sunglasses"
          className={`w-full h-full object-cover transition-transform duration-1000 ${
            isLoaded ? "scale-100" : "scale-110"
          }`}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <div className={`transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
          <p className="text-sm tracking-[0.2em] mb-4 font-light">TIMELESS ELEGANCE</p>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter mb-6 leading-tight">
            See the World
            <br />
            <span className="text-accent">Through Glass</span>
          </h1>
          <p className="text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-8 text-gray-200">
            Handcrafted luxury eyewear that combines Italian design with Japanese precision
          </p>
          <button className="px-12 py-4 bg-accent text-accent-foreground text-sm tracking-widest hover:bg-accent/90 transition-all duration-300 transform hover:scale-105">
            EXPLORE COLLECTION
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
