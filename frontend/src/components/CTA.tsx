import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-effect rounded-3xl p-12 md:p-16 shadow-card animate-scale-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Projenize Bugün <span className="gradient-text">Başlayın</span>
            </h2>
            <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
              Uzman ekibimizle tanışın ve hayalinizdeki web projesini gerçeğe dönüştürün. 
              İlk danışmanlık görüşmesi ücretsiz!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary text-primary-foreground shadow-glow hover:shadow-xl transition-all duration-300 group"
              >
                <Mail className="mr-2 h-5 w-5" />
                İletişime Geçin
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 hover:bg-accent/10"
              >
                Portfolyoyu İncele
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-foreground/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>Ücretsiz Danışmanlık</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
                <span>7/24 Destek</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
