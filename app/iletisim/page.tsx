import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 text-balance">İletişim</h1>
          <p className="text-lg md:text-xl font-light text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Sorularınız ve talepleriniz için bizimle iletişime geçin
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium mb-3">Telefon</h3>
                    <a
                      href="tel:+905397393247"
                      className="text-muted-foreground font-light hover:text-primary transition-colors text-lg block mb-2"
                    >
                      +90 539 739 32 47
                    </a>
                    <a
                      href="tel:+905522997534"
                      className="text-muted-foreground font-light hover:text-primary transition-colors text-lg block"
                    >
                      +90 552 299 75 34
                    </a>
                    <p className="text-sm font-light text-muted-foreground mt-3">
                      Pazartesi - Cumartesi: 09:00 - 19:00
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium mb-3">E-posta</h3>
                    <a
                      href="mailto:hakanarslan@arslangroup.com"
                      className="text-muted-foreground font-light hover:text-primary transition-colors break-all"
                    >
                      hakanarslan@arslangroup.com
                    </a>
                    <p className="text-sm font-light text-muted-foreground mt-3">24 saat içinde yanıt veriyoruz</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 md:col-span-2">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium mb-3">Adres</h3>
                    <p className="font-light text-lg mb-2 text-primary">ARSLAN GROUP OTOMOTİV & JEWELRY</p>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      KALPAKÇILAR CAD. NO:10 KAPALIÇARŞI
                      <br />
                      BEYAZIT / FATİH / İSTANBUL
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Business Hours */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="pt-8 pb-8">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-7 w-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-medium mb-6">Çalışma Saatleri</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex justify-between items-center py-3 border-b border-border/50">
                      <span className="text-muted-foreground font-light">Pazartesi - Cuma</span>
                      <span className="font-light">09:00 - 19:00</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border/50">
                      <span className="text-muted-foreground font-light">Cumartesi</span>
                      <span className="font-light">09:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border/50">
                      <span className="text-muted-foreground font-light">Pazar</span>
                      <span className="font-light">Kapalı</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border/50">
                      <span className="text-muted-foreground font-light">Resmi Tatiller</span>
                      <span className="font-light">Kapalı</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Bizi Ziyaret Edin</h2>
            <p className="text-muted-foreground font-light text-lg">
              Kapalıçarşı'nın kalbinde, Kalpakçılar Caddesi'nde sizi bekliyoruz
            </p>
          </div>
          <div className="aspect-video w-full rounded-lg overflow-hidden border border-border/50">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.5847847847847!2d28.9684!3d41.0108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9bd6570f4e1%3A0x8b8b8b8b8b8b8b8b!2sKalpak%C3%A7%C4%B1lar%20Cd.%20No%3A10%2C%2034126%20Fatih%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Arslan Group Konum"
            />
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">Randevu Alın</h2>
          <p className="text-muted-foreground font-light text-lg leading-relaxed mb-10">
            Özel ilgi ve danışmanlık hizmeti almak için önceden randevu almanızı öneririz. Lüks otomobil veya mücevher
            ihtiyaçlarınız için size özel zaman ayırmaktan mutluluk duyarız.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+905397393247"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-md font-light hover:bg-primary/90 transition-all duration-300 gold-glow-strong text-lg"
            >
              Hemen Arayın
            </a>
            <a
              href="mailto:hakanarslan@arslangroup.com"
              className="inline-flex items-center justify-center px-8 py-4 border border-primary/30 rounded-md font-light hover:bg-primary/10 hover:border-primary transition-all duration-300 text-lg"
            >
              E-posta Gönderin
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
