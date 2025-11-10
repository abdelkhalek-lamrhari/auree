"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-light tracking-[0.15em] mb-4">AURÉE</h3>
            <p className="text-sm font-light tracking-wide text-primary-foreground/70 mb-6">
              Luxury eyewear crafted for the discerning eye
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition-colors p-2">
                <Facebook size={18} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors p-2">
                <Instagram size={18} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors p-2">
                <Twitter size={18} />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors p-2">
                <Linkedin size={18} />
              </Link>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm tracking-widest font-light mb-6">SHOP</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Eyeglasses
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Sunglasses
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm tracking-widest font-light mb-6">SUPPORT</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm tracking-widest font-light mb-6">COMPANY</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm font-light hover:text-accent transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <p className="text-center text-sm font-light text-primary-foreground/70">
            © 2025 Aurée. All rights reserved. Crafted with precision and passion.
          </p>
        </div>
      </div>
    </footer>
  )
}
