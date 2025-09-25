import { Building2, Globe, Calculator } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const PriceBookHeader = () => {
  return (
    <header 
      className="bg-gradient-hero text-primary-foreground relative overflow-hidden"
      style={{ 
        backgroundImage: `linear-gradient(135deg, hsl(215 84% 35% / 0.95), hsl(220 84% 42% / 0.95), hsl(225 84% 49% / 0.95)), url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-6 py-16">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-primary-foreground/10 p-4 rounded-2xl backdrop-blur-sm">
              <Building2 className="w-12 h-12 text-primary-foreground" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold mb-4 tracking-tight">
            Teceze Global Price Book
          </h1>
          
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Professional IT services pricing calculator with global coverage and 
            comprehensive service level options
          </p>
          
          <div className="flex items-center justify-center space-x-8 text-primary-foreground/80">
            <div className="flex items-center space-x-2">
              <Globe className="w-5 h-5" />
              <span className="font-medium">Multi-Region Coverage</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calculator className="w-5 h-5" />
              <span className="font-medium">Instant Pricing</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default PriceBookHeader;