import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Users,
  Target,
  Heart,
  Gem,
  Eye,
  Rocket,
} from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 text-balance">
            Hakkımızda
          </h1>
          <p className="text-lg md:text-xl font-light text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Kapalıçarşı'nın tarihi dokusunda, aile şirketi geleneğimizle lüks
            otomobil ve mücevher ticaretinde öncü konumdayız
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-semibold mb-8">
              2005'ten Bugüne Hikayemiz
            </h2>
            <p className="text-lg font-light text-muted-foreground leading-relaxed">
              Arslan Group Otomotiv & Jewelry, 2005 yılında Nezir Arslan
              tarafından İstanbul'un kalbi Kapalıçarşı'da kuruldu. 20 yılı aşkın
              süredir, lüks otomobil ve değerli mücevher ticaretinde güvenilir
              bir isim olarak faaliyet gösteriyoruz.
            </p>
            <p className="text-lg font-light text-muted-foreground leading-relaxed">
              Kurucumuz Nezir Arslan'ın vizyonu ve deneyimi ile başlayan
              yolculuğumuz, bugün ikinci nesil yönetici Hakan Arslan'ın modern
              bakış açısı ve uluslararası ticaret bilgisiyle güçlenerek devam
              ediyor.
            </p>
            <p className="text-lg font-light text-muted-foreground leading-relaxed">
              Kalpakçılar Caddesi'ndeki merkez ofisimizden, müşterilerimize en
              kaliteli hizmeti sunmak için çalışıyoruz. Altın, gümüş, elmas,
              pırlanta gibi değerli taşların yanı sıra, prestijli otomobil
              markalarının ticaretini yaparak, lüks yaşam tarzına değer katan
              ürünler sunuyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">
              Yönetim Ekibimiz
            </h2>
            <p className="text-muted-foreground font-light text-lg">
              İki neslin deneyimi ve vizyonuyla geleceğe ilerliyor
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 mx-auto mb-6 flex items-center justify-center">
                    <span className="text-5xl font-semibold text-primary">
                      NA
                    </span>
                  </div>
                  <h3 className="text-3xl font-semibold mb-2">Nezir Arslan</h3>
                  <p className="text-primary font-medium mb-4">
                    Kurucu & Yönetici
                  </p>
                  <div className="space-y-2 text-sm font-light text-muted-foreground">
                    <p>9 Mayıs 1976 doğumlu</p>
                    <p className="leading-relaxed">
                      2005 yılında şirketi kurarak Kapalıçarşı'da 20 yılı aşkın
                      süredir faaliyet gösteriyor.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="relative h-32 w-32 rounded-full mx-auto mb-6 overflow-hidden ring-2 ring-primary/20">
                    <Image
                      src="/hakan.jpeg"
                      alt="Hakan Arslan"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-3xl font-semibold mb-2">Hakan Arslan</h3>
                  <p className="text-primary font-medium mb-4">Yönetici</p>
                  <div className="space-y-2 text-sm font-light text-muted-foreground">
                    <p>12 Eylül 2002 Batman doğumlu</p>
                    <p className="leading-relaxed">
                      Nişantaşı Üniversitesi Uluslararası Ticaret ve Lojistik
                      mezunu (2020–2024). İstanbul Beşiktaş'ta yaşıyor.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Section about Hakan */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="/hakan.jpeg"
                alt="Hakan Arslan - Arslan Group Yönetici"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-semibold">
                Hakan Arslan
              </h2>
              <p className="text-xl text-primary font-medium">
                İş İnsanı & Arslan Group Yöneticisi
              </p>
              <div className="space-y-4 text-muted-foreground font-light leading-relaxed">
                <p>
                  12 Eylül 2002 tarihinde Batman'da doğan Hakan Arslan, Arslan
                  Group Otomotiv & Jewelry şirketinin ikinci nesil temsilcisi
                  olarak ailenin lüks otomobil ve mücevher sektöründeki mirasını
                  modern bir vizyonla sürdürmektedir.
                </p>
                <p>
                  Nişantaşı Üniversitesi Uluslararası Ticaret ve Lojistik bölümü
                  mezunu olan Hakan, eğitimini tamamladıktan sonra Arslan
                  Group’un uluslararası iş geliştirme, tedarikçi ilişkileri ve
                  satış operasyonlarını yönetmeye başlamıştır.
                </p>
                <p>
                  Kapalıçarşı’da bulunan Arslan Group merkezinde görev yapan
                  Hakan, yenilikçi iş modelleri, dijital dönüşüm stratejileri ve
                  sürdürülebilir lüks ürün anlayışıyla şirketin global
                  pazarlardaki büyümesine öncülük etmektedir.
                </p>
                <p>
                  İngilizce ve Türkçe bilen Hakan Arslan, bugüne kadar Almanya,
                  İtalya, Macaristan, Hırvatistan, Yunanistan ve Birleşik Arap
                  Emirlikleri gibi ülkelerde ticari temaslarda bulunmuş, sektör
                  fuarlarına aktif olarak katılmıştır.
                </p>
                <p>
                  İstanbul Beşiktaş'ta yaşayan Hakan, genç yaşına rağmen
                  sektördeki modern vizyonu, liderlik anlayışı ve uluslararası
                  ticaret bilgisiyle Arslan Group’un geleceğini şekillendiren
                  önemli isimlerden biridir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Mission Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">
              Vizyon & Misyon
            </h2>
            <p className="text-muted-foreground font-light text-lg">
              Geleceğe dair hedeflerimiz ve iş anlayışımız
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-10 pb-10">
                <div className="flex flex-col items-center text-center">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:gold-glow transition-all duration-500">
                    <Eye className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-3xl font-semibold mb-6">Vizyonumuz</h3>
                  <p className="text-muted-foreground font-light leading-relaxed text-lg">
                    Türkiye'nin en prestijli lüks otomobil ve mücevher ticaret
                    şirketi olarak, uluslararası pazarda tanınan, güvenilir ve
                    yenilikçi bir marka olmak. Geleneksel değerlerimizi modern
                    teknoloji ile birleştirerek, müşterilerimize benzersiz bir
                    lüks deneyimi sunmak.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-10 pb-10">
                <div className="flex flex-col items-center text-center">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:gold-glow transition-all duration-500">
                    <Rocket className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-3xl font-semibold mb-6">Misyonumuz</h3>
                  <p className="text-muted-foreground font-light leading-relaxed text-lg">
                    En kaliteli lüks otomobiller ve değerli mücevherleri, şeffaf
                    ve güvenilir bir hizmet anlayışıyla müşterilerimize sunmak.
                    Kapalıçarşı'nın tarihi mirasını koruyarak, modern ticaret
                    standartlarını benimsemek ve her müşterimize özel, unutulmaz
                    bir deneyim yaşatmak.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Jewelry Sector Expertise Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-6">
              <Gem className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold mb-6">
              Kuyumculuk Sektöründeki Uzmanlığımız
            </h2>
            <p className="text-muted-foreground font-light text-lg max-w-3xl mx-auto leading-relaxed">
              Kapalıçarşı'nın yüzyıllık kuyumculuk geleneğini modern
              standartlarla buluşturuyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-semibold mb-4 text-center">
                  Değerli Taşlar
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed text-center">
                  Elmas, pırlanta, zümrüt, safir ve yakut gibi değerli taşların
                  ticaretinde uzman kadromuzla, her taşın sertifikasyonu ve
                  kalite garantisi ile hizmet veriyoruz.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-semibold mb-4 text-center">
                  Altın & Gümüş
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed text-center">
                  Yüksek ayarlı altın ve gümüş ürünlerin alım-satımında, güncel
                  piyasa değerleri ve şeffaf fiyatlandırma ile müşterilerimize
                  güvenilir hizmet sunuyoruz.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500">
              <CardContent className="pt-8 pb-8">
                <h3 className="text-2xl font-semibold mb-4 text-center">
                  Özel Tasarım
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed text-center">
                  Müşterilerimizin özel isteklerine göre, usta kuyumcularımızla
                  birlikte benzersiz mücevher tasarımları ve özel koleksiyonlar
                  oluşturuyoruz.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-card/50 backdrop-blur-sm p-10 rounded-2xl border border-primary/20">
            <h3 className="text-3xl font-semibold mb-6 text-center">
              20 Yıllık Deneyim
            </h3>
            <div className="space-y-4 text-muted-foreground font-light leading-relaxed max-w-4xl mx-auto">
              <p>
                2005 yılından bu yana Kapalıçarşı'nın kalbinde, Kalpakçılar
                Caddesi'nde faaliyet gösteren Arslan Group, kuyumculuk
                sektöründe güvenilir ve köklü bir isim olarak bilinmektedir.
              </p>
              <p>
                Kurucumuz Nezir Arslan'ın sektördeki derin bilgisi ve deneyimi,
                ikinci nesil yönetici Hakan Arslan'ın modern yaklaşımı ile
                birleşerek, müşterilerimize hem geleneksel hem de çağdaş
                kuyumculuk hizmetleri sunmamızı sağlamaktadır.
              </p>
              <p>
                Altın, gümüş, elmas ve değerli taşların ticaretinde
                uzmanlığımız, sertifikalı ürünlerimiz ve şeffaf fiyatlandırma
                politikamız ile sektörde fark yaratıyoruz. Her müşterimize özel
                danışmanlık hizmeti sunarak, en doğru yatırım kararlarını
                almalarına yardımcı oluyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">
              Değerlerimiz
            </h2>
            <p className="text-muted-foreground font-light text-lg max-w-2xl mx-auto">
              İş anlayışımızın temelini oluşturan prensipler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:gold-glow transition-all duration-500">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">Köklü Geçmiş</h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    20 yılı aşkın tecrübemizle sektörde güvenilir bir isim
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:gold-glow transition-all duration-500">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">Aile Şirketi</h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    İki neslin deneyimi ve vizyonuyla geleceğe bakış
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:gold-glow transition-all duration-500">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">Kalite Odaklı</h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    En kaliteli ürünler ve hizmet standartları
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group">
              <CardContent className="pt-8 pb-8">
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:gold-glow transition-all duration-500">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">
                    Müşteri Memnuniyeti
                  </h3>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    Her müşterimize özel ilgi ve profesyonel hizmet
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6">Konumumuz</h2>
          <p className="text-muted-foreground font-light text-lg mb-10 leading-relaxed">
            İstanbul'un tarihi ticaret merkezi Kapalıçarşı'da, Kalpakçılar
            Caddesi'nde hizmet veriyoruz. Yüzyıllardır ticaretin kalbi olan bu
            özel lokasyonda, geleneksel değerleri modern hizmet anlayışıyla
            birleştiriyoruz.
          </p>
          <div className="bg-card/80 backdrop-blur-sm p-8 rounded-lg border border-primary/20">
            <p className="font-medium text-xl mb-3 text-primary">
              ARSLAN GROUP OTOMOTİV & JEWELRY
            </p>
            <p className="text-muted-foreground font-light leading-relaxed">
              Kalpakçılar Cad. No:10, Kapalıçarşı
              <br />
              Beyazıt / Fatih / İstanbul
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
