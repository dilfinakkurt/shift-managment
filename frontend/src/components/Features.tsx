import { Card, CardContent } from "@/components/ui/card";
import { Zap, Shield, Rocket, Globe, Code, Smartphone } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Yüksek Performans",
    description: "Optimize edilmiş kod yapısı ile ışık hızında yüklenen web siteleri.",
  },
  {
    icon: Shield,
    title: "Güvenlik Odaklı",
    description: "En son güvenlik standartları ile korunan, güvenilir altyapı.",
  },
  {
    icon: Rocket,
    title: "Hızlı Geliştirme",
    description: "Modern araçlar ve metodolojiler ile kısa sürede proje teslimatı.",
  },
  {
    icon: Globe,
    title: "Global Erişim",
    description: "Dünyanın her yerinden erişilebilen, ölçeklenebilir çözümler.",
  },
  {
    icon: Code,
    title: "Temiz Kod",
    description: "Sürdürülebilir, okunabilir ve bakımı kolay kod standartları.",
  },
  {
    icon: Smartphone,
    title: "Responsive Tasarım",
    description: "Tüm cihazlarda mükemmel görünen, kullanıcı dostu arayüzler.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Özellikler
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Neden <span className="gradient-text">Bizi Seçmelisiniz?</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Modern teknolojiler ve en iyi uygulamalarla projelerinizi hayata geçiriyoruz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="hover-lift glass-effect shadow-card border-border/40 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-glow">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
