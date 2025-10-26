import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Diamond, Car, Award, Sparkles } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section with Video Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-30">
            <source src="/luxury-jewelry-diamonds-and-sports-cars-close-up-d.jpg" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="max-w-5xl mx-auto text-center">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-light text-primary">20+ Yıllık Güven ve Tecrübe</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold mb-6 text-balance leading-tight">
              Zarafetin ve Gücün
              <span className="block text-primary mt-2 text-glow">Buluştuğu Nokta</span>
            </h1>

            <p className="text-lg md:text-xl font-light text-muted-foreground mb-12 text-pretty leading-relaxed max-w-3xl mx-auto">
              Arslan Group – Otomotiv & Mücevher sektöründe 20 yıllık güven.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="text-base font-light bg-primary hover:bg-primary/90 text-primary-foreground gold-glow-strong transition-all duration-300"
              >
                <Link href="/hizmetler">
                  Hizmetlerimizi Keşfedin
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-base font-light border-primary/30 hover:bg-primary/10 hover:border-primary transition-all duration-300 bg-transparent"
              >
                <Link href="/iletisim">İletişime Geçin</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-4 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Hizmetlerimiz</h2>
            <p className="text-muted-foreground font-light max-w-2xl mx-auto">
              Lüks otomobil ve mücevher dünyasında size özel çözümler sunuyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="flex flex-col items-center text-center">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:gold-glow transition-all duration-500">
                    <Diamond className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-medium mb-3">Mücevher & Elmas</h3>
                  <p className="text-muted-foreground font-light text-sm leading-relaxed">
                    En kaliteli elmas, pırlanta ve değerli taşlarla özel tasarım mücevherler
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="flex flex-col items-center text-center">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:gold-glow transition-all duration-500">
                    <Car className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-medium mb-3">Lüks Otomobil</h3>
                  <p className="text-muted-foreground font-light text-sm leading-relaxed">
                    Prestijli markaların en seçkin modellerinde güvenilir ticaret
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="flex flex-col items-center text-center">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:gold-glow transition-all duration-500">
                    <Award className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-2xl font-medium mb-3">Kişiye Özel Tasarım</h3>
                  <p className="text-muted-foreground font-light text-sm leading-relaxed">
                    Hayalinizdeki mücevheri gerçeğe dönüştüren özel tasarım hizmeti
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-32 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-semibold mb-6">2005'ten Bugüne</h2>
            <p className="text-lg font-light text-muted-foreground leading-relaxed mb-8">
              Kapalıçarşı'nın tarihi dokusunda, iki neslin deneyimi ve vizyonuyla lüks otomobil ve mücevher ticaretinde
              güvenin adresi olduk. Nezir Arslan'ın kurduğu şirket, bugün oğlu Hakan Arslan'ın yönetiminde modern bir
              anlayışla hizmet vermeye devam ediyor.
            </p>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-primary/30 hover:bg-primary/10 hover:border-primary transition-all duration-300 bg-transparent"
            >
              <Link href="/hakkimizda">
                Hikayemizi Keşfedin
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-semibold mb-6">Bizimle İletişime Geçin</h2>
            <p className="text-lg font-light text-muted-foreground mb-10 leading-relaxed">
              Lüks otomobil ve mücevher ihtiyaçlarınız için size özel çözümler sunuyoruz. Kapalıçarşı'daki mağazamızı
              ziyaret edin veya bize ulaşın.
            </p>
            <Button
              asChild
              size="lg"
              className="text-base font-light bg-primary hover:bg-primary/90 text-primary-foreground gold-glow-strong transition-all duration-300"
            >
              <Link href="/iletisim">
                İletişim Bilgileri
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
