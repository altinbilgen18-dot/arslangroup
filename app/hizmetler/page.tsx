import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Diamond, Gem, Car, Shield, Award, Sparkles } from "lucide-react"

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 text-balance">Hizmetlerimiz</h1>
          <p className="text-lg md:text-xl font-light text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Lüks otomobil ve mücevher ticaretinde geniş ürün yelpazesi ve profesyonel hizmet anlayışımızla yanınızdayız
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20 max-w-6xl mx-auto">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardHeader>
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 hover:gold-glow transition-all duration-500">
                  <Diamond className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-3xl font-semibold">Mücevher & Elmas Ticareti</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-light leading-relaxed mb-6">
                  En kaliteli elmas, pırlanta ve değerli taşlarla özel tasarım mücevherler sunuyoruz. Kapalıçarşı'nın
                  köklü geleneğinde, güvenilir ve sertifikalı ürünlerle hizmetinizdeyiz.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Sertifikalı elmas ve pırlanta</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Altın ve gümüş mücevher</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Özel tasarım ve sipariş üretim</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Değerli taş danışmanlığı</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardHeader>
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 hover:gold-glow transition-all duration-500">
                  <Car className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-3xl font-semibold">Lüks Otomobil Ticareti</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground font-light leading-relaxed mb-6">
                  Prestijli otomobil markalarının en seçkin modellerinde güvenilir alım-satım hizmeti sunuyoruz. Lüks
                  araç ticaretinde uzman kadromuzla, hayalinizdeki otomobile kavuşmanızı sağlıyoruz.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Prestijli marka otomobiller</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Güvenilir alım-satım işlemleri</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Araç değerlendirme ve danışmanlık</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm font-light">Özel sipariş ve ithalat hizmetleri</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Additional Services */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Ek Hizmetlerimiz</h2>
            <p className="text-muted-foreground font-light text-lg max-w-2xl mx-auto">
              Müşterilerimize sunduğumuz katma değerli hizmetler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:gold-glow transition-all duration-500">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">Güvenilir İşlemler</h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    Tüm alım-satım işlemlerimizde tam güvenlik ve şeffaflık garantisi
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:gold-glow transition-all duration-500">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">Uzman Danışmanlık</h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    20 yılı aşkın tecrübemizle profesyonel danışmanlık hizmeti
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:gold-glow transition-all duration-500">
                    <Gem className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">Özel Koleksiyonlar</h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    Seçkin müşterilerimiz için özel ve sınırlı sayıda ürünler
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">Size Nasıl Yardımcı Olabiliriz?</h2>
          <p className="text-muted-foreground font-light text-lg mb-10 leading-relaxed">
            Lüks otomobil veya mücevher ihtiyaçlarınız için bizimle iletişime geçin. Uzman ekibimiz size en uygun
            çözümleri sunmak için hazır.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+905522997534"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-md font-light hover:bg-primary/90 transition-all duration-300 gold-glow-strong"
            >
              Hemen Arayın
            </a>
            <a
              href="mailto:hakanarslan@arslangroup.com"
              className="inline-flex items-center justify-center px-8 py-4 border border-primary/30 rounded-md font-light hover:bg-primary/10 hover:border-primary transition-all duration-300"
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
