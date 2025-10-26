import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-primary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-semibold text-primary mb-4">ARSLAN GROUP</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              Lüks otomobil, elmas ve mücevher ticaretinde 20 yılı aşkın tecrübe ile hizmetinizdeyiz.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium mb-4">Hızlı Bağlantılar</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">
                Ana Sayfa
              </Link>
              <Link
                href="/hakkimizda"
                className="text-sm font-light text-muted-foreground hover:text-primary transition-colors"
              >
                Hakkımızda
              </Link>
              <Link
                href="/hizmetler"
                className="text-sm font-light text-muted-foreground hover:text-primary transition-colors"
              >
                Hizmetler
              </Link>
              <Link
                href="/galeri"
                className="text-sm font-light text-muted-foreground hover:text-primary transition-colors"
              >
                Galeri
              </Link>
              <Link
                href="/iletisim"
                className="text-sm font-light text-muted-foreground hover:text-primary transition-colors"
              >
                İletişim
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-medium mb-4">İletişim</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm font-light text-muted-foreground">
                  KALPAKÇILAR CAD. NO:10 KAPALIÇARŞI, BEYAZIT / FATİH
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm font-light text-muted-foreground">+90 539 739 32 47</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm font-light text-muted-foreground">hakanarslan@arslangroup.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary/30">
          <p className="text-xs text-center font-light text-muted-foreground">
            © 2025 Arslan Group Otomotiv & Jewelry — Kurucu: Nezir Arslan | Yönetici: Hakan Arslan
          </p>
        </div>
      </div>
    </footer>
  )
}
