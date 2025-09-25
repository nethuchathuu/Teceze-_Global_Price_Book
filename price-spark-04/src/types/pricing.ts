export interface PriceBookEntry {
  region: string;
  country: string;
  supplier: string;
  currency: string;
  paymentTerms: string;
  rates: {
    yearly: {
      l1: { withBackfill: number; withoutBackfill: number };
      l2: { withBackfill: number; withoutBackfill: number };
      l3: { withBackfill: number; withoutBackfill: number };
      l4: { withBackfill: number; withoutBackfill: number };
      l5: { withBackfill: number; withoutBackfill: number };
    };
    daily: {
      l1: number;
      l2: number;
      l3: number;
      fullDay: number;
      halfDay: number;
    };
    dispatch: {
      incidents: {
        "9x5x4": number;
        "24x7x4": number;
        sbd: number;
        nbd: number;
        "2bd": number;
        "3bd": number;
      };
      imac: {
        hourlyRate: number;
        "2bd": number;
        "3bd": number;
        "4bd": number;
      };
    };
    projects: {
      shortTerm: {
        l1: number;
        l2: number;
        l3: number;
        l4: number;
        l5: number;
      };
      longTerm: {
        l1: number;
        l2: number;
        l3: number;
        l4: number;
        l5: number;
      };
    };
  };
}

export interface ServiceLevel {
  level: "L1" | "L2" | "L3" | "L4" | "L5";
  title: string;
  description: string;
  experience: string;
}

export interface ServiceType {
  id: string;
  name: string;
  description: string;
  category: "yearly" | "daily" | "dispatch" | "projects";
}

export interface PricingConfiguration {
  region: string;
  country: string;
  serviceLevel: string;
  serviceType: string;
  projectDuration?: number;
  responseTime?: string;
  includeBackfill?: boolean;
  // New T&C fields
  workingHours: 'business' | 'out-of-hours' | 'weekends-holidays';
  travelDistance?: number;
  includeCancellationProtection?: boolean;
  includeTransitionCosts?: boolean;
  includeTaxes: boolean;
}

export interface PricingBreakdown {
  basePrice: number;
  serviceManagementFee: number;
  travelCharges: number;
  outOfHoursMultiplier: number;
  cancellationProtection: number;
  transitionCosts: number;
  subtotal: number;
  taxes: number;
  totalPrice: number;
}

export interface PricingResult {
  basePrice: number;
  currency: string;
  serviceLevel: string;
  serviceType: string;
  configuration: PricingConfiguration;
  breakdown: PricingBreakdown;
  termsAndConditions: string[];
}