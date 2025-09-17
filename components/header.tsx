"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-white">
            Code <span className="text-teal-400">Infinx</span>
          </Link>

          <nav className="hidden md:flex items-center">
            <div className="flex items-center px-8 py-3 rounded-full border border-white/20 bg-black/40 backdrop-blur-sm">
              <Link href="/work" className="text-white hover:text-teal-400 transition-colors font-medium px-4">
                Work
              </Link>
              <Link href="/services" className="text-white hover:text-teal-400 transition-colors font-medium px-4">
                Services
              </Link>
              <Link href="/culture" className="text-white hover:text-teal-400 transition-colors font-medium px-4">
                Culture
              </Link>
              <Link href="/blog" className="text-white hover:text-teal-400 transition-colors font-medium px-4">
                Blog
              </Link>
              <Link href="/contact" className="text-white hover:text-teal-400 transition-colors font-medium px-4">
                Contact Us
              </Link>
            </div>
          </nav>

          <div className="hidden md:block">
            <Button className="bg-teal-500 text-black hover:bg-teal-600 border border-teal-500/20 group rounded-full px-6 font-medium">
              Start a project
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-800/50 pt-4">
            <div className="flex flex-col space-y-4">
              <Link href="/work" className="text-gray-300 hover:text-teal-400 transition-colors font-medium">
                Work
              </Link>
              <Link href="/services" className="text-gray-300 hover:text-teal-400 transition-colors font-medium">
                Services
              </Link>
              <Link href="/culture" className="text-gray-300 hover:text-teal-400 transition-colors font-medium">
                Culture
              </Link>
              <Link href="/blog" className="text-gray-300 hover:text-teal-400 transition-colors font-medium">
                Blog
              </Link>
              <Link href="/contact" className="text-gray-300 hover:text-teal-400 transition-colors font-medium">
                Contact Us
              </Link>
              <Button className="bg-teal-500 text-black hover:bg-teal-600 w-full group font-medium">
                Start a project
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
