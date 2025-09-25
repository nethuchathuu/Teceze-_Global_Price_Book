import PriceBookHeader from "@/components/PriceBookHeader";
import PricingCalculator from "@/components/PricingCalculator";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <PriceBookHeader />
      <PricingCalculator />
    </div>
  );
};

export default Index;