import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Calculator, MapPin, Clock, Settings } from "lucide-react";
import { 
  serviceLevels, 
  serviceTypes, 
  responseTimeOptions, 
  pricingData, 
  regions, 
  getCountriesByRegion 
} from "../data/pricing-data";
import PricingResult from "./PricingResult";
import type { PricingConfiguration, PricingResult as PricingResultType, PricingBreakdown } from "../types/pricing";

const PricingCalculator = () => {
  const [configuration, setConfiguration] = useState<PricingConfiguration>({
    region: "",
    country: "",
    serviceLevel: "",
    serviceType: "",
    includeBackfill: false,
    workingHours: 'business',
    travelDistance: 0,
    includeCancellationProtection: false,
    includeTransitionCosts: false,
    includeTaxes: true,
  });

  const [pricingResult, setPricingResult] = useState<PricingResultType | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const availableCountries = configuration.region 
    ? getCountriesByRegion(configuration.region) 
    : [];

  const calculatePrice = () => {
    if (!configuration.region || !configuration.country || !configuration.serviceLevel || !configuration.serviceType) {
      return;
    }

    setIsCalculating(true);

    // Simulate calculation delay for UX
    setTimeout(() => {
      const countryData = pricingData.find(
        entry => entry.region === configuration.region && entry.country === configuration.country
      );

      if (!countryData) {
        setIsCalculating(false);
        return;
      }

      let basePrice = 0;
      const serviceType = serviceTypes.find(st => st.id === configuration.serviceType);
      const serviceLevel = configuration.serviceLevel.toLowerCase() as keyof typeof countryData.rates.yearly;

      // Calculate base price based on service type
      if (configuration.serviceType.includes("yearly")) {
        const yearlyRates = countryData.rates.yearly[serviceLevel];
        basePrice = configuration.includeBackfill ? yearlyRates.withBackfill : yearlyRates.withoutBackfill;
      } else if (configuration.serviceType === "full-day") {
        basePrice = countryData.rates.daily.fullDay;
      } else if (configuration.serviceType === "half-day") {
        basePrice = countryData.rates.daily.halfDay;
      } else if (configuration.serviceType.includes("dispatch")) {
        basePrice = countryData.rates.dispatch.incidents["9x5x4"]; // Default response time
      } else if (configuration.serviceType.includes("project")) {
        const projectRates = configuration.serviceType.includes("short") 
          ? countryData.rates.projects.shortTerm 
          : countryData.rates.projects.longTerm;
        basePrice = projectRates[serviceLevel];
      }

      // Apply T&C calculations
      const serviceManagementFee = basePrice * 0.05; // 5% service management fee
      
      // Travel charges: $0.40 per km for distances > 50km
      const travelCharges = (configuration.travelDistance && configuration.travelDistance > 50) 
        ? (configuration.travelDistance - 50) * 2 * 0.40 // round trip
        : 0;

      // Out of hours multipliers
      let outOfHoursMultiplier = 0;
      if (configuration.workingHours === 'out-of-hours') {
        outOfHoursMultiplier = basePrice * 0.5; // 1.5x total = base + 0.5x
      } else if (configuration.workingHours === 'weekends-holidays') {
        outOfHoursMultiplier = basePrice * 1.0; // 2x total = base + 1x
      }

      // Cancellation protection (50% of base rate)
      const cancellationProtection = configuration.includeCancellationProtection 
        ? basePrice * 0.5 
        : 0;

      // Transition costs (estimated at 20% of base for T&M)
      const transitionCosts = configuration.includeTransitionCosts 
        ? basePrice * 0.2 
        : 0;

      const subtotal = basePrice + serviceManagementFee + travelCharges + outOfHoursMultiplier + cancellationProtection + transitionCosts;
      
      // Taxes (assuming 10% as example - would be country-specific)
      const taxes = configuration.includeTaxes ? subtotal * 0.10 : 0;
      const totalPrice = subtotal + taxes;

      const breakdown: PricingBreakdown = {
        basePrice,
        serviceManagementFee,
        travelCharges,
        outOfHoursMultiplier,
        cancellationProtection,
        transitionCosts,
        subtotal,
        taxes,
        totalPrice
      };

      const termsAndConditions = [
        "All prices are exclusive of taxes (unless taxes included option selected)",
        "5% Service Management fee is charged additionally from the overall monthly billing",
        "Travel charges included for distances up to 50km. Additional $0.40 per km for longer distances",
        "Prices applicable only for Business Hours on Working days",
        "Out of hours support: charges are 1.5x of the above estimate",
        "Weekend/Holiday support: charges are 2x of the above estimate",
        "Site access denied charges: full day rate will be charged",
        "Cancellation within 24 hours: 50% cancellation charges apply",
        "Transition costs additional at T&M rates for site knowledge acquisition",
        "Prices based on standard L1-L5 infrastructure support scope"
      ];

      const result: PricingResultType = {
        basePrice: totalPrice,
        currency: countryData.currency,
        serviceLevel: configuration.serviceLevel,
        serviceType: serviceType?.name || "",
        configuration,
        breakdown,
        termsAndConditions
      };

      setPricingResult(result);
      setIsCalculating(false);
    }, 1000);
  };

  const resetCalculator = () => {
    setConfiguration({
      region: "",
      country: "",
      serviceLevel: "",
      serviceType: "",
      includeBackfill: false,
      workingHours: 'business',
      travelDistance: 0,
      includeCancellationProtection: false,
      includeTransitionCosts: false,
      includeTaxes: true,
    });
    setPricingResult(null);
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Configuration Panel */}
        <Card className="shadow-elevated">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-primary" />
              <span>Service Configuration</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Region Selection */}
            <div className="space-y-2">
              <Label className="text-base font-medium flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Region</span>
              </Label>
              <Select 
                value={configuration.region} 
                onValueChange={(value) => setConfiguration(prev => ({ 
                  ...prev, 
                  region: value, 
                  country: "" 
                }))}
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map(region => (
                    <SelectItem key={region} value={region}>
                      {region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Country Selection */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Country</Label>
              <Select 
                value={configuration.country} 
                onValueChange={(value) => setConfiguration(prev => ({ ...prev, country: value }))}
                disabled={!configuration.region}
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {availableCountries.map(country => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Service Level Selection */}
            <div className="space-y-2">
              <Label className="text-base font-medium flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Service Level</span>
              </Label>
              <Select 
                value={configuration.serviceLevel} 
                onValueChange={(value) => setConfiguration(prev => ({ ...prev, serviceLevel: value }))}
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select service level" />
                </SelectTrigger>
                <SelectContent>
                  {serviceLevels.map(level => (
                    <SelectItem key={level.level} value={level.level}>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{level.level}</Badge>
                        <span>{level.title}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {configuration.serviceLevel && (
                <div className="bg-accent/50 p-3 rounded-lg mt-2">
                  <p className="text-sm text-accent-foreground">
                    {serviceLevels.find(l => l.level === configuration.serviceLevel)?.description}
                  </p>
                </div>
              )}
            </div>

            {/* Service Type Selection */}
            <div className="space-y-2">
              <Label className="text-base font-medium flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>Service Type</span>
              </Label>
              <Select 
                value={configuration.serviceType} 
                onValueChange={(value) => setConfiguration(prev => ({ ...prev, serviceType: value }))}
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select service type" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map(type => (
                    <SelectItem key={type.id} value={type.id}>
                      <div>
                        <div className="font-medium">{type.name}</div>
                        <div className="text-xs text-muted-foreground">{type.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Backfill Option for Yearly Services */}
            {configuration.serviceType?.includes("yearly") && (
              <div className="flex items-center justify-between space-x-2 p-4 bg-accent/30 rounded-lg">
                <div>
                  <Label className="text-base font-medium">Include Backfill Coverage</Label>
                  <p className="text-sm text-muted-foreground">
                    Backup resource coverage during absences
                  </p>
                </div>
                <Switch
                  checked={configuration.includeBackfill}
                  onCheckedChange={(checked) => 
                    setConfiguration(prev => ({ ...prev, includeBackfill: checked }))
                  }
                />
              </div>
            )}

            {/* Working Hours Selection */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Working Hours</Label>
              <Select 
                value={configuration.workingHours} 
                onValueChange={(value: 'business' | 'out-of-hours' | 'weekends-holidays') => 
                  setConfiguration(prev => ({ ...prev, workingHours: value }))
                }
              >
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select working hours" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="business">Business Hours (Standard Rate)</SelectItem>
                  <SelectItem value="out-of-hours">Out of Hours (1.5x Rate)</SelectItem>
                  <SelectItem value="weekends-holidays">Weekends/Holidays (2x Rate)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Travel Distance */}
            <div className="space-y-2">
              <Label className="text-base font-medium">Travel Distance (km)</Label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="0"
                  value={configuration.travelDistance || 0}
                  onChange={(e) => setConfiguration(prev => ({ 
                    ...prev, 
                    travelDistance: parseInt(e.target.value) || 0 
                  }))}
                  className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Enter travel distance"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Travel up to 50km included. Additional $0.40/km for longer distances (round trip)
              </p>
            </div>

            {/* Additional Options */}
            <div className="space-y-4 p-4 bg-accent/20 rounded-lg">
              <h4 className="font-medium text-base">Additional Options</h4>
              
              <div className="flex items-center justify-between space-x-2">
                <div>
                  <Label className="text-sm font-medium">Cancellation Protection</Label>
                  <p className="text-xs text-muted-foreground">
                    Protection against 24hr cancellation charges (50% of base rate)
                  </p>
                </div>
                <Switch
                  checked={configuration.includeCancellationProtection}
                  onCheckedChange={(checked) => 
                    setConfiguration(prev => ({ ...prev, includeCancellationProtection: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between space-x-2">
                <div>
                  <Label className="text-sm font-medium">Transition Costs</Label>
                  <p className="text-xs text-muted-foreground">
                    Include T&M costs for site knowledge acquisition
                  </p>
                </div>
                <Switch
                  checked={configuration.includeTransitionCosts}
                  onCheckedChange={(checked) => 
                    setConfiguration(prev => ({ ...prev, includeTransitionCosts: checked }))
                  }
                />
              </div>

              <div className="flex items-center justify-between space-x-2">
                <div>
                  <Label className="text-sm font-medium">Include Taxes</Label>
                  <p className="text-xs text-muted-foreground">
                    Add estimated taxes to final price
                  </p>
                </div>
                <Switch
                  checked={configuration.includeTaxes}
                  onCheckedChange={(checked) => 
                    setConfiguration(prev => ({ ...prev, includeTaxes: checked }))
                  }
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <Button 
                onClick={calculatePrice}
                disabled={!configuration.region || !configuration.country || !configuration.serviceLevel || !configuration.serviceType || isCalculating}
                className="flex-1 h-12 bg-gradient-primary hover:bg-gradient-primary/90"
              >
                {isCalculating ? "Calculating..." : "Calculate Price"}
              </Button>
              <Button 
                variant="outline" 
                onClick={resetCalculator}
                className="h-12 px-6"
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pricing Result */}
        <div>
          {pricingResult ? (
            <PricingResult result={pricingResult} onNewCalculation={resetCalculator} />
          ) : (
            <Card className="shadow-card h-full flex items-center justify-center">
              <CardContent className="text-center py-16">
                <Calculator className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                  Ready to Calculate
                </h3>
                <p className="text-muted-foreground">
                  Configure your service requirements and click calculate to see pricing
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;