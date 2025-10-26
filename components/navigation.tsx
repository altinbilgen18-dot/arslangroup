"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/50" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-semibold tracking-tight text-primary">ARSLAN GROUP</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-light hover:text-primary transition-all duration-300 hover:gold-glow"
            >
              Ana Sayfa
            </Link>
            <Link
              href="/hakkimizda"
              className="text-sm font-light hover:text-primary transition-all duration-300 hover:gold-glow"
            >
              Hakkımızda
            </Link>
            <Link
              href="/hizmetler"
              className="text-sm font-light hover:text-primary transition-all duration-300 hover:gold-glow"
            >
              Hizmetler
            </Link>
            <Link
              href="/galeri"
              className="text-sm font-light hover:text-primary transition-all duration-300 hover:gold-glow"
            >
              Galeri
            </Link>
            <Link
              href="/iletisim"
              className="text-sm font-light hover:text-primary transition-all duration-300 hover:gold-glow"
            >
              İletişim
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 backdrop-blur-xl">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-sm font-light hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Ana Sayfa
              </Link>
              <Link
                href="/hakkimizda"
                className="text-sm font-light hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Hakkımızda
              </Link>
              <Link
                href="/hizmetler"
                className="text-sm font-light hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Hizmetler
              </Link>
              <Link
                href="/galeri"
                className="text-sm font-light hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Galeri
              </Link>
              <Link
                href="/iletisim"
                className="text-sm font-light hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                İletişim
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
