"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag, Search } from "lucide-react"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed w-full top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-light tracking-[0.15em] text-primary">
              AURÉE
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-sm tracking-widest hover:text-accent transition-colors">
              EYEGLASSES
            </Link>
            <Link href="#" className="text-sm tracking-widest hover:text-accent transition-colors">
              SUNGLASSES
            </Link>
            <Link href="#" className="text-sm tracking-widest hover:text-accent transition-colors">
              COLLECTIONS
            </Link>
            <Link href="#" className="text-sm tracking-widest hover:text-accent transition-colors">
              ABOUT
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:text-accent transition-colors">
              <Search size={20} />
            </button>
            <button className="p-2 hover:text-accent transition-colors">
              <ShoppingBag size={20} />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:text-accent transition-colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            <Link href="#" className="block py-3 text-sm tracking-widest hover:text-accent transition-colors">
              EYEGLASSES
            </Link>
            <Link href="#" className="block py-3 text-sm tracking-widest hover:text-accent transition-colors">
              SUNGLASSES
            </Link>
            <Link href="#" className="block py-3 text-sm tracking-widest hover:text-accent transition-colors">
              COLLECTIONS
            </Link>
            <Link href="#" className="block py-3 text-sm tracking-widest hover:text-accent transition-colors">
              ABOUT
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
