"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { useState } from "react"

export default function GalleryPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const electricCars = [
    {
      title: "Tesla Model S Plaid",
      category: "Elektrikli Otomobil",
      image: "/tesla-model-s-plaid-black.jpg",
    },
    {
      title: "Porsche Taycan Turbo S",
      category: "Elektrikli Otomobil",
      image: "/porsche-taycan-turbo-s-white.jpg",
    },
    {
      title: "Mercedes EQS",
      category: "Elektrikli Otomobil",
      image: "/mercedes-eqs-silver.jpg",
    },
    {
      title: "BMW iX M60",
      category: "Elektrikli Otomobil",
      image: "/bmw-ix-m60-blue.jpg",
    },
    {
      title: "Audi e-tron GT",
      category: "Elektrikli Otomobil",
      image: "/audi-etron-gt-red.jpg",
    },
    {
      title: "Lucid Air Dream Edition",
      category: "Elektrikli Otomobil",
      image: "/lucid-air-dream-edition.jpg",
    },
  ]

  const jewelry = [
    {
      title: "Elmas Yüzük",
      category: "Mücevher",
      image: "/luxury-diamond-ring-on-black-velvet.jpg",
    },
    {
      title: "Altın Kolye",
      category: "Mücevher",
      image: "/gold-necklace-with-diamonds.jpg",
    },
    {
      title: "Pırlanta Küpe",
      category: "Mücevher",
      image: "/diamond-earrings-luxury-jewelry.jpg",
    },
    {
      title: "Değerli Taş Bileklik",
      category: "Mücevher",
      image: "/precious-stone-bracelet-gold.jpg",
    },
    {
      title: "Özel Tasarım Yüzük",
      category: "Mücevher",
      image: "/custom-designed-luxury-ring.jpg",
    },
    {
      title: "Zümrüt Kolye",
      category: "Mücevher",
      image: "/emerald-necklace-luxury.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 text-balance">Galeri</h1>
          <p className="text-lg md:text-xl font-light text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Lüks elektrikli otomobil ve mücevher koleksiyonumuzdan seçkin örnekler
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Elektrikli Otomobiller</h2>
            <p className="text-muted-foreground font-light text-lg">
              Geleceğin teknolojisi ile buluşan lüks ve performans
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {electricCars.map((item, index) => (
              <div
                key={index}
                className="group relative aspect-square overflow-hidden rounded-lg bg-card/50 cursor-pointer border border-border/50 hover:border-primary/30 transition-all duration-500"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent transition-opacity duration-500 ${hoveredIndex === index ? "opacity-100" : "opacity-0"}`}
                >
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-light text-primary mb-1">{item.category}</p>
                    <h3 className="text-xl font-medium text-foreground">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Mücevherler</h2>
            <p className="text-muted-foreground font-light text-lg">Zarafet ve değerin mükemmel uyumu</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jewelry.map((item, index) => (
              <div
                key={`jewelry-${index}`}
                className="group relative aspect-square overflow-hidden rounded-lg bg-card/50 cursor-pointer border border-border/50 hover:border-primary/30 transition-all duration-500"
                onMouseEnter={() => setHoveredIndex(100 + index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent transition-opacity duration-500 ${hoveredIndex === 100 + index ? "opacity-100" : "opacity-0"}`}
                >
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs font-light text-primary mb-1">{item.category}</p>
                    <h3 className="text-xl font-medium text-foreground">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">Daha Fazlasını Keşfedin</h2>
          <p className="text-muted-foreground font-light text-lg mb-10 leading-relaxed">
            Galerimizde gördüğünüz ürünler hakkında detaylı bilgi almak veya benzer ürünlerimizi incelemek için bizimle
            iletişime geçebilirsiniz. Her müşterimize özel çözümler sunuyoruz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+905397393247"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-md font-light hover:bg-primary/90 transition-all duration-300 gold-glow-strong"
            >
              +90 539 739 32 47
            </a>
            <a
              href="mailto:hakanarslan@arslangroup.com"
              className="inline-flex items-center justify-center px-8 py-4 border border-primary/30 rounded-md font-light hover:bg-primary/10 hover:border-primary transition-all duration-300"
            >
              hakanarslan@arslangroup.com
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
