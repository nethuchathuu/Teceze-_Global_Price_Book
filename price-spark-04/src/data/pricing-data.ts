import { PriceBookEntry, ServiceLevel, ServiceType } from '../types/pricing';

export const serviceLevels: ServiceLevel[] = [
  {
    level: "L1",
    title: "Basic Support",
    description: "Basic troubleshooting, password resets, equipment installation",
    experience: "Minimum 6 months relevant experience"
  },
  {
    level: "L2",
    title: "Advanced Support", 
    description: "Advanced troubleshooting, system configuration, VLAN setup",
    experience: "Minimum 18 months relevant experience"
  },
  {
    level: "L3",
    title: "Expert Support",
    description: "Complex issue resolution, network design, optimization",
    experience: "Minimum 2 years relevant experience"
  },
  {
    level: "L4",
    title: "Infrastructure Management",
    description: "Performance monitoring, security management, vendor relations",
    experience: "3-5 years overall and relevant experience"
  },
  {
    level: "L5",
    title: "Architecture & Leadership",
    description: "Architecture design, complex project management, optimization",
    experience: "5+ years with leadership capabilities"
  }
];

export const serviceTypes: ServiceType[] = [
  {
    id: "yearly-with-backfill",
    name: "Yearly Rate (With Backfill)",
    description: "Annual contract with backup resource coverage",
    category: "yearly"
  },
  {
    id: "yearly-without-backfill",
    name: "Yearly Rate (Without Backfill)",
    description: "Annual contract without backup resource coverage",
    category: "yearly"
  },
  {
    id: "full-day",
    name: "Full Day Visit",
    description: "8-hour on-site visit (excluding travel time)",
    category: "daily"
  },
  {
    id: "half-day",
    name: "Half Day Visit",
    description: "4-hour on-site visit (excluding travel time)",
    category: "daily"
  },
  {
    id: "dispatch-incident",
    name: "Dispatch Ticket (Incident)",
    description: "Per hour incident response including service management",
    category: "dispatch"
  },
  {
    id: "dispatch-imac",
    name: "Dispatch Ticket (IMAC)",
    description: "Install, Move, Add, Change services including management fee",
    category: "dispatch"
  },
  {
    id: "short-term-project",
    name: "Short Term Project",
    description: "Project engagement up to 3 months",
    category: "projects"
  },
  {
    id: "long-term-project",
    name: "Long Term Project",
    description: "Project engagement more than 3 months",
    category: "projects"
  }
];

export const responseTimeOptions = [
  { value: "9x5x4", label: "9x5x4 Business Hours" },
  { value: "24x7x4", label: "24x7x4 Response" },
  { value: "sbd", label: "Same Business Day" },
  { value: "nbd", label: "Next Business Day" },
  { value: "2bd", label: "2 Business Days" },
  { value: "3bd", label: "3 Business Days" },
  { value: "4bd", label: "4 Business Days" }
];

// Complete pricing data from Teceze Global Price Book
export const pricingData: PriceBookEntry[] = [
  // APAC Region
  {
    region: "APAC",
    country: "Australia",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 48000, withoutBackfill: 52000 },
        l2: { withBackfill: 52000, withoutBackfill: 57000 },
        l3: { withBackfill: 58000, withoutBackfill: 66000 },
        l4: { withBackfill: 68000, withoutBackfill: 76000 },
        l5: { withBackfill: 78000, withoutBackfill: 84000 }
      },
      daily: {
        l1: 345, l2: 395, l3: 445, fullDay: 258.75, halfDay: 288.75
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 55.00, "2bd": 97.88, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 6400, l2: 6933.33, l3: 7733.33, l4: 8500, l5: 9750 },
        longTerm: { l1: 6000, l2: 6500, l3: 7250, l4: 8500, l5: 9750 }
      }
    }
  },
  {
    region: "APAC",
    country: "India",
    supplier: "Direct", 
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 5995, withoutBackfill: 6744.38 },
        l2: { withBackfill: 6594.50, withoutBackfill: 7418.81 },
        l3: { withBackfill: 7253.95, withoutBackfill: 8160.69 },
        l4: { withBackfill: 8160.69, withoutBackfill: 9180.78 },
        l5: { withBackfill: 9180.78, withoutBackfill: 10328.38 }
      },
      daily: {
        l1: 165, l2: 185, l3: 207.20, fullDay: 123.75, halfDay: 138.75
      },
      dispatch: {
        incidents: { "9x5x4": 103.50, "24x7x4": 138.00, sbd: 115.00, nbd: 86.25, "2bd": 77.63, "3bd": 76.07 },
        imac: { hourlyRate: 15.00, "2bd": 15.75, "3bd": 76.07, "4bd": 74.55 }
      },
      projects: {
        shortTerm: { l1: 799.33, l2: 879.27, l3: 967.19, l4: 1020.09, l5: 1147.60 },
        longTerm: { l1: 749.38, l2: 824.31, l3: 906.74, l4: 1020.09, l5: 1147.60 }
      }
    }
  },
  {
    region: "APAC",
    country: "Japan",
    supplier: "Direct",
    currency: "USD", 
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 65000, withoutBackfill: 73125 },
        l2: { withBackfill: 71500, withoutBackfill: 80437.50 },
        l3: { withBackfill: 78650, withoutBackfill: 88481.25 },
        l4: { withBackfill: 88481.25, withoutBackfill: 99541.41 },
        l5: { withBackfill: 99541.41, withoutBackfill: 111984.08 }
      },
      daily: {
        l1: 375, l2: 445, l3: 498.40, fullDay: 281.25, halfDay: 333.75
      },
      dispatch: {
        incidents: { "9x5x4": 175.50, "24x7x4": 234.00, sbd: 195.00, nbd: 146.25, "2bd": 131.63, "3bd": 128.99 },
        imac: { hourlyRate: 80.00, "2bd": 79.00, "3bd": 128.99, "4bd": 126.41 }
      },
      projects: {
        shortTerm: { l1: 8666.67, l2: 9533.33, l3: 10486.67, l4: 11060.16, l5: 12442.68 },
        longTerm: { l1: 8125, l2: 8937.50, l3: 9831.25, l4: 11060.16, l5: 12442.68 }
      }
    }
  },
  {
    region: "APAC",
    country: "Singapore",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 42000, withoutBackfill: 47250 },
        l2: { withBackfill: 46200, withoutBackfill: 51975 },
        l3: { withBackfill: 50820, withoutBackfill: 57172.50 },
        l4: { withBackfill: 57172.50, withoutBackfill: 64319.06 },
        l5: { withBackfill: 64319.06, withoutBackfill: 72358.95 }
      },
      daily: {
        l1: 245, l2: 295, l3: 330.40, fullDay: 183.75, halfDay: 221.25
      },
      dispatch: {
        incidents: { "9x5x4": 81.00, "24x7x4": 108.00, sbd: 90.00, nbd: 67.50, "2bd": 60.75, "3bd": 59.53 },
        imac: { hourlyRate: 50.00, "2bd": 51.30, "3bd": 59.53, "4bd": 58.34 }
      },
      projects: {
        shortTerm: { l1: 5600, l2: 6160, l3: 6776, l4: 7146.56, l5: 8039.88 },
        longTerm: { l1: 5250, l2: 5775, l3: 6352.50, l4: 7146.56, l5: 8039.88 }
      }
    }
  },
  {
    region: "APAC",
    country: "New Zealand",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 48000, withoutBackfill: 52000 },
        l2: { withBackfill: 52000, withoutBackfill: 57000 },
        l3: { withBackfill: 58000, withoutBackfill: 66000 },
        l4: { withBackfill: 68000, withoutBackfill: 76000 },
        l5: { withBackfill: 78000, withoutBackfill: 84000 }
      },
      daily: {
        l1: 385, l2: 425, l3: 476, fullDay: 258.75, halfDay: 288.75
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 6400, l2: 6933.33, l3: 7733.33, l4: 8500, l5: 9750 },
        longTerm: { l1: 6000, l2: 6500, l3: 7250, l4: 8500, l5: 9750 }
      }
    }
  },
  {
    region: "APAC",
    country: "Philippines",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 16000, withoutBackfill: 18000 },
        l2: { withBackfill: 17600, withoutBackfill: 19800 },
        l3: { withBackfill: 19360, withoutBackfill: 21780 },
        l4: { withBackfill: 21780, withoutBackfill: 24502.50 },
        l5: { withBackfill: 24502.50, withoutBackfill: 27565.31 }
      },
      daily: {
        l1: 225, l2: 245, l3: 274.40, fullDay: 168.75, halfDay: 183.75
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 35.00, "2bd": 36.00, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 2133.33, l2: 2346.67, l3: 2581.33, l4: 2722.50, l5: 3062.81 },
        longTerm: { l1: 2000, l2: 2200, l3: 2420, l4: 2722.50, l5: 3062.81 }
      }
    }
  },
  {
    region: "APAC",
    country: "South Korea",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 48000, withoutBackfill: 54000 },
        l2: { withBackfill: 52500, withoutBackfill: 59062.50 },
        l3: { withBackfill: 60375, withoutBackfill: 67921.87 },
        l4: { withBackfill: 67921.87, withoutBackfill: 78110.16 },
        l5: { withBackfill: 78110.16, withoutBackfill: 89826.68 }
      },
      daily: {
        l1: 375, l2: 395, l3: 442.40, fullDay: 281.25, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 175.50, "24x7x4": 234.00, sbd: 195.00, nbd: 146.25, "2bd": 131.63, "3bd": 128.99 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 128.99, "4bd": 126.41 }
      },
      projects: {
        shortTerm: { l1: 6400, l2: 7000, l3: 8050, l4: 8490.23, l5: 9763.77 },
        longTerm: { l1: 6000, l2: 6562.50, l3: 7546.87, l4: 8490.23, l5: 9763.77 }
      }
    }
  },
  {
    region: "APAC",
    country: "Sri Lanka",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 5995, withoutBackfill: 6744.38 },
        l2: { withBackfill: 6594.50, withoutBackfill: 7418.81 },
        l3: { withBackfill: 7253.95, withoutBackfill: 8160.69 },
        l4: { withBackfill: 8160.69, withoutBackfill: 9180.78 },
        l5: { withBackfill: 9180.78, withoutBackfill: 10328.38 }
      },
      daily: {
        l1: 165, l2: 185, l3: 207.20, fullDay: 123.75, halfDay: 138.75
      },
      dispatch: {
        incidents: { "9x5x4": 121.50, "24x7x4": 162.00, sbd: 135.00, nbd: 101.25, "2bd": 91.13, "3bd": 89.30 },
        imac: { hourlyRate: 15.00, "2bd": 17.10, "3bd": 89.30, "4bd": 87.52 }
      },
      projects: {
        shortTerm: { l1: 799.33, l2: 879.27, l3: 967.19, l4: 1020.09, l5: 1147.60 },
        longTerm: { l1: 749.38, l2: 824.31, l3: 906.74, l4: 1020.09, l5: 1147.60 }
      }
    }
  },
  {
    region: "APAC",
    country: "Taiwan",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 34000, withoutBackfill: 38250 },
        l2: { withBackfill: 37400, withoutBackfill: 42075 },
        l3: { withBackfill: 41140, withoutBackfill: 46282.50 },
        l4: { withBackfill: 46282.50, withoutBackfill: 52067.81 },
        l5: { withBackfill: 52067.81, withoutBackfill: 58576.29 }
      },
      daily: {
        l1: 275, l2: 325, l3: 364, fullDay: 206.25, halfDay: 243.75
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 45.00, "2bd": 47.25, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 4533.33, l2: 4986.67, l3: 5485.33, l4: 5785.31, l5: 6508.48 },
        longTerm: { l1: 4250, l2: 4675, l3: 5142.50, l4: 5785.31, l5: 6508.48 }
      }
    }
  },
  {
    region: "APAC",
    country: "China",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 26936, withoutBackfill: 29928 },
        l2: { withBackfill: 29919, withoutBackfill: 33243 },
        l3: { withBackfill: 32911, withoutBackfill: 36567 },
        l4: { withBackfill: 36202, withoutBackfill: 40224 },
        l5: { withBackfill: 39823, withoutBackfill: 44247 }
      },
      daily: {
        l1: 231, l2: 255, l3: 285.60, fullDay: 135, halfDay: 150
      },
      dispatch: {
        incidents: { "9x5x4": 99.00, "24x7x4": 132.00, sbd: 110.00, nbd: 82.50, "2bd": 74.25, "3bd": 72.77 },
        imac: { hourlyRate: 40.00, "2bd": 40.50, "3bd": 72.77, "4bd": 71.31 }
      },
      projects: {
        shortTerm: { l1: 3591.47, l2: 3989.20, l3: 4388.13, l4: 4525.25, l5: 4977.88 },
        longTerm: { l1: 3367, l2: 3739.88, l3: 4113.88, l4: 4525.25, l5: 4977.88 }
      }
    }
  },
  {
    region: "APAC",
    country: "Bangladesh",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 10476, withoutBackfill: 11640 },
        l2: { withBackfill: 11636, withoutBackfill: 12928 },
        l3: { withBackfill: 12799, withoutBackfill: 14221 },
        l4: { withBackfill: 14080, withoutBackfill: 15644 },
        l5: { withBackfill: 15489, withoutBackfill: 17209 }
      },
      daily: {
        l1: 90, l2: 99, l3: 110.88, fullDay: 54, halfDay: 59
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 15.00, "2bd": 15.75, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 1396.80, l2: 1551.47, l3: 1706.53, l4: 1760, l5: 1936.13 },
        longTerm: { l1: 1309.50, l2: 1454.50, l3: 1599.88, l4: 1760, l5: 1936.13 }
      }
    }
  },

  // Europe Region
  {
    region: "Europe",
    country: "Austria",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 38995, withoutBackfill: 43869.38 },
        l2: { withBackfill: 44844.25, withoutBackfill: 50449.78 },
        l3: { withBackfill: 51570.89, withoutBackfill: 58017.25 },
        l4: { withBackfill: 58017.25, withoutBackfill: 66719.84 },
        l5: { withBackfill: 66719.84, withoutBackfill: 76727.81 }
      },
      daily: {
        l1: 315, l2: 345, l3: 386.40, fullDay: 236.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 108.00, "24x7x4": 144.00, sbd: 120.00, nbd: 90.00, "2bd": 81.00, "3bd": 79.38 },
        imac: { hourlyRate: 55.00, "2bd": 54.00, "3bd": 79.38, "4bd": 77.79 }
      },
      projects: {
        shortTerm: { l1: 5199.33, l2: 5979.23, l3: 6876.12, l4: 7252.16, l5: 8339.98 },
        longTerm: { l1: 4874.38, l2: 5605.53, l3: 6446.36, l4: 7252.16, l5: 8339.98 }
      }
    }
  },
  {
    region: "Europe",
    country: "Belgium",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 65000, withoutBackfill: 73125 },
        l2: { withBackfill: 74750, withoutBackfill: 84093.75 },
        l3: { withBackfill: 85962.50, withoutBackfill: 96707.81 },
        l4: { withBackfill: 96707.81, withoutBackfill: 111213.98 },
        l5: { withBackfill: 111213.98, withoutBackfill: 127896.08 }
      },
      daily: {
        l1: 375, l2: 445, l3: 498.40, fullDay: 281.25, halfDay: 333.75
      },
      dispatch: {
        incidents: { "9x5x4": 175.50, "24x7x4": 234.00, sbd: 195.00, nbd: 146.25, "2bd": 131.63, "3bd": 128.99 },
        imac: { hourlyRate: 80.00, "2bd": 78.75, "3bd": 128.99, "4bd": 126.41 }
      },
      projects: {
        shortTerm: { l1: 8666.67, l2: 9966.67, l3: 11461.67, l4: 12088.48, l5: 13901.75 },
        longTerm: { l1: 8125, l2: 9343.75, l3: 10745.31, l4: 12088.48, l5: 13901.75 }
      }
    }
  },
  {
    region: "Europe",
    country: "Bulgaria",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 30500, withoutBackfill: 34312.50 },
        l2: { withBackfill: 35075, withoutBackfill: 39459.38 },
        l3: { withBackfill: 40336.25, withoutBackfill: 45378.28 },
        l4: { withBackfill: 45378.28, withoutBackfill: 52185.02 },
        l5: { withBackfill: 52185.02, withoutBackfill: 60012.78 }
      },
      daily: {
        l1: 245, l2: 295, l3: 330.40, fullDay: 183.75, halfDay: 221.25
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 50.00, "2bd": 49.50, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 4066.67, l2: 4676.67, l3: 5378.17, l4: 5672.29, l5: 6523.13 },
        longTerm: { l1: 3812.50, l2: 4384.38, l3: 5042.03, l4: 5672.29, l5: 6523.13 }
      }
    }
  },
  {
    region: "Europe",
    country: "Denmark",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 54000, withoutBackfill: 59000 },
        l2: { withBackfill: 59000, withoutBackfill: 66080 },
        l3: { withBackfill: 64900, withoutBackfill: 73012.50 },
        l4: { withBackfill: 73012.50, withoutBackfill: 82139.06 },
        l5: { withBackfill: 82139.06, withoutBackfill: 92406.45 }
      },
      daily: {
        l1: 345, l2: 395, l3: 442.40, fullDay: 258.75, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 65.00, "2bd": 65.25, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 7200, l2: 7866.67, l3: 8653.33, l4: 9126.56, l5: 10267.38 },
        longTerm: { l1: 6750, l2: 7375, l3: 8112.50, l4: 9126.56, l5: 10267.38 }
      }
    }
  },
  {
    region: "Europe",
    country: "Finland",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 54000, withoutBackfill: 59000 },
        l2: { withBackfill: 59000, withoutBackfill: 66080 },
        l3: { withBackfill: 64900, withoutBackfill: 73012.50 },
        l4: { withBackfill: 73012.50, withoutBackfill: 82139.06 },
        l5: { withBackfill: 82139.06, withoutBackfill: 92406.45 }
      },
      daily: {
        l1: 345, l2: 395, l3: 442.40, fullDay: 258.75, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 175.50, "24x7x4": 234.00, sbd: 195.00, nbd: 146.25, "2bd": 131.63, "3bd": 128.99 },
        imac: { hourlyRate: 70.00, "2bd": 69.00, "3bd": 128.99, "4bd": 126.41 }
      },
      projects: {
        shortTerm: { l1: 7200, l2: 7866.67, l3: 8653.33, l4: 9126.56, l5: 10267.38 },
        longTerm: { l1: 6750, l2: 7375, l3: 8112.50, l4: 9126.56, l5: 10267.38 }
      }
    }
  },
  {
    region: "Europe",
    country: "France",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 48000, withoutBackfill: 54000 },
        l2: { withBackfill: 55200, withoutBackfill: 62100 },
        l3: { withBackfill: 60720, withoutBackfill: 68310 },
        l4: { withBackfill: 68310, withoutBackfill: 76848.75 },
        l5: { withBackfill: 76848.75, withoutBackfill: 86454.84 }
      },
      daily: {
        l1: 345, l2: 395, l3: 442.40, fullDay: 258.75, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 166.50, "24x7x4": 222.00, sbd: 185.00, nbd: 138.75, "2bd": 124.88, "3bd": 122.38 },
        imac: { hourlyRate: 70.00, "2bd": 69.00, "3bd": 122.38, "4bd": 119.93 }
      },
      projects: {
        shortTerm: { l1: 6400, l2: 7360, l3: 8096, l4: 8538.75, l5: 9606.09 },
        longTerm: { l1: 6000, l2: 6900, l3: 7590, l4: 8538.75, l5: 9606.09 }
      }
    }
  },
  {
    region: "Europe",
    country: "Germany",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 55000, withoutBackfill: 61875 },
        l2: { withBackfill: 60500, withoutBackfill: 68062.50 },
        l3: { withBackfill: 66550, withoutBackfill: 74868.75 },
        l4: { withBackfill: 74868.75, withoutBackfill: 84227.34 },
        l5: { withBackfill: 84227.34, withoutBackfill: 94755.76 }
      },
      daily: {
        l1: 345, l2: 395, l3: 442.40, fullDay: 258.75, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 70.00, "2bd": 69.00, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 7333.33, l2: 8066.67, l3: 8873.33, l4: 9358.59, l5: 10528.42 },
        longTerm: { l1: 6875, l2: 7562.50, l3: 8318.75, l4: 9358.59, l5: 10528.42 }
      }
    }
  },
  {
    region: "Europe",
    country: "Italy",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 42000, withoutBackfill: 47250 },
        l2: { withBackfill: 46200, withoutBackfill: 51975 },
        l3: { withBackfill: 50820, withoutBackfill: 57172.50 },
        l4: { withBackfill: 57172.50, withoutBackfill: 64319.06 },
        l5: { withBackfill: 64319.06, withoutBackfill: 72358.95 }
      },
      daily: {
        l1: 315, l2: 345, l3: 386.40, fullDay: 236.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 65.00, "2bd": 65.25, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 5600, l2: 6160, l3: 6776, l4: 7146.56, l5: 8039.88 },
        longTerm: { l1: 5250, l2: 5775, l3: 6352.50, l4: 7146.56, l5: 8039.88 }
      }
    }
  },
  {
    region: "Europe",
    country: "Netherlands",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 48000, withoutBackfill: 54000 },
        l2: { withBackfill: 52800, withoutBackfill: 59400 },
        l3: { withBackfill: 58080, withoutBackfill: 65340 },
        l4: { withBackfill: 65340, withoutBackfill: 73507.50 },
        l5: { withBackfill: 73507.50, withoutBackfill: 82695.94 }
      },
      daily: {
        l1: 345, l2: 395, l3: 442.40, fullDay: 258.75, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 6400, l2: 7040, l3: 7744, l4: 8167.50, l5: 9188.44 },
        longTerm: { l1: 6000, l2: 6600, l3: 7260, l4: 8167.50, l5: 9188.44 }
      }
    }
  },
  {
    region: "Europe",
    country: "Norway",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 68000, withoutBackfill: 76500 },
        l2: { withBackfill: 74800, withoutBackfill: 84150 },
        l3: { withBackfill: 82280, withoutBackfill: 92565 },
        l4: { withBackfill: 92565, withoutBackfill: 104135.63 },
        l5: { withBackfill: 104135.63, withoutBackfill: 117152.58 }
      },
      daily: {
        l1: 375, l2: 445, l3: 498.40, fullDay: 281.25, halfDay: 333.75
      },
      dispatch: {
        incidents: { "9x5x4": 175.50, "24x7x4": 234.00, sbd: 195.00, nbd: 146.25, "2bd": 131.63, "3bd": 128.99 },
        imac: { hourlyRate: 90.00, "2bd": 89.55, "3bd": 128.99, "4bd": 126.41 }
      },
      projects: {
        shortTerm: { l1: 9066.67, l2: 9973.33, l3: 10970.67, l4: 11570.63, l5: 13016.95 },
        longTerm: { l1: 8500, l2: 9350, l3: 10285, l4: 11570.63, l5: 13016.95 }
      }
    }
  },
  {
    region: "Europe",
    country: "Poland",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 36000, withoutBackfill: 40500 },
        l2: { withBackfill: 39600, withoutBackfill: 44550 },
        l3: { withBackfill: 43560, withoutBackfill: 49005 },
        l4: { withBackfill: 49005, withoutBackfill: 55130.63 },
        l5: { withBackfill: 55130.63, withoutBackfill: 62021.95 }
      },
      daily: {
        l1: 295, l2: 345, l3: 386.40, fullDay: 221.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 55.00, "2bd": 54.00, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 4800, l2: 5280, l3: 5808, l4: 6125.63, l5: 6891.33 },
        longTerm: { l1: 4500, l2: 4950, l3: 5445, l4: 6125.63, l5: 6891.33 }
      }
    }
  },
  {
    region: "Europe",
    country: "Spain",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 36000, withoutBackfill: 40500 },
        l2: { withBackfill: 39600, withoutBackfill: 44550 },
        l3: { withBackfill: 43560, withoutBackfill: 49005 },
        l4: { withBackfill: 49005, withoutBackfill: 55130.63 },
        l5: { withBackfill: 55130.63, withoutBackfill: 62021.95 }
      },
      daily: {
        l1: 315, l2: 345, l3: 386.40, fullDay: 236.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 166.50, "24x7x4": 222.00, sbd: 185.00, nbd: 138.75, "2bd": 124.88, "3bd": 122.38 },
        imac: { hourlyRate: 50.00, "2bd": 51.75, "3bd": 122.38, "4bd": 119.93 }
      },
      projects: {
        shortTerm: { l1: 4800, l2: 5280, l3: 5808, l4: 6125.63, l5: 6891.33 },
        longTerm: { l1: 4500, l2: 4950, l3: 5445, l4: 6125.63, l5: 6891.33 }
      }
    }
  },
  {
    region: "Europe",
    country: "Sweden",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 50000, withoutBackfill: 56250 },
        l2: { withBackfill: 55000, withoutBackfill: 61875 },
        l3: { withBackfill: 60500, withoutBackfill: 68062.50 },
        l4: { withBackfill: 68062.50, withoutBackfill: 76570.31 },
        l5: { withBackfill: 76570.31, withoutBackfill: 86141.60 }
      },
      daily: {
        l1: 355, l2: 395, l3: 442.40, fullDay: 266.25, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 65.00, "2bd": 65.25, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 6666.67, l2: 7333.33, l3: 8066.67, l4: 8507.81, l5: 9571.29 },
        longTerm: { l1: 6250, l2: 6875, l3: 7562.50, l4: 8507.81, l5: 9571.29 }
      }
    }
  },
  {
    region: "Europe",
    country: "Switzerland",
    supplier: "Direct",
    currency: "EUR",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 72000, withoutBackfill: 81000 },
        l2: { withBackfill: 79200, withoutBackfill: 89100 },
        l3: { withBackfill: 87120, withoutBackfill: 98010 },
        l4: { withBackfill: 98010, withoutBackfill: 110261.25 },
        l5: { withBackfill: 110261.25, withoutBackfill: 124043.91 }
      },
      daily: {
        l1: 445, l2: 495, l3: 554.40, fullDay: 333.75, halfDay: 371.25
      },
      dispatch: {
        incidents: { "9x5x4": 175.50, "24x7x4": 234.00, sbd: 195.00, nbd: 146.25, "2bd": 131.63, "3bd": 128.99 },
        imac: { hourlyRate: 90.00, "2bd": 89.55, "3bd": 128.99, "4bd": 126.41 }
      },
      projects: {
        shortTerm: { l1: 9600, l2: 10560, l3: 11616, l4: 12251.25, l5: 13782.66 },
        longTerm: { l1: 9000, l2: 9900, l3: 10890, l4: 12251.25, l5: 13782.66 }
      }
    }
  },
  {
    region: "Europe",
    country: "United Kingdom",
    supplier: "Direct",
    currency: "GBP",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 36000, withoutBackfill: 39960 },
        l2: { withBackfill: 39600, withoutBackfill: 43956 },
        l3: { withBackfill: 43560, withoutBackfill: 49005 },
        l4: { withBackfill: 49005, withoutBackfill: 55130.63 },
        l5: { withBackfill: 55130.63, withoutBackfill: 62021.95 }
      },
      daily: {
        l1: 295, l2: 345, l3: 386.40, fullDay: 221.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 65.00, "2bd": 65.25, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 4800, l2: 5280, l3: 5808, l4: 6125.63, l5: 6891.33 },
        longTerm: { l1: 4500, l2: 4950, l3: 5445, l4: 6125.63, l5: 6891.33 }
      }
    }
  },

  // North America Region
  {
    region: "North America (NAM)",
    country: "Canada",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 48000, withoutBackfill: 54000 },
        l2: { withBackfill: 55200, withoutBackfill: 62100 },
        l3: { withBackfill: 63480, withoutBackfill: 71415 },
        l4: { withBackfill: 71415, withoutBackfill: 82127.25 },
        l5: { withBackfill: 82127.25, withoutBackfill: 94446.34 }
      },
      daily: {
        l1: 325, l2: 345, l3: 386.40, fullDay: 243.75, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 55.00, "2bd": 54.00, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 6400, l2: 7360, l3: 8464, l4: 8926.87, l5: 10265.91 },
        longTerm: { l1: 6000, l2: 6900, l3: 7935, l4: 8926.87, l5: 10265.91 }
      }
    }
  },
  {
    region: "North America (NAM)",
    country: "Mexico",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 30000, withoutBackfill: 33750 },
        l2: { withBackfill: 34500, withoutBackfill: 38812.50 },
        l3: { withBackfill: 39675, withoutBackfill: 44634.38 },
        l4: { withBackfill: 44634.38, withoutBackfill: 51329.53 },
        l5: { withBackfill: 51329.53, withoutBackfill: 59028.96 }
      },
      daily: {
        l1: 345, l2: 395, l3: 442.40, fullDay: 258.75, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 4000, l2: 4600, l3: 5290, l4: 5579.30, l5: 6416.19 },
        longTerm: { l1: 3750, l2: 4312.50, l3: 4959.38, l4: 5579.30, l5: 6416.19 }
      }
    }
  },

  // Latin America Region
  {
    region: "Latin America (LAM)",
    country: "Brazil",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 39000, withoutBackfill: 43875 },
        l2: { withBackfill: 44850, withoutBackfill: 50456.25 },
        l3: { withBackfill: 51577.50, withoutBackfill: 58024.69 },
        l4: { withBackfill: 58024.69, withoutBackfill: 66728.39 },
        l5: { withBackfill: 66728.39, withoutBackfill: 76737.65 }
      },
      daily: {
        l1: 345, l2: 395, l3: 442.40, fullDay: 258.75, halfDay: 296.25
      },
      dispatch: {
        incidents: { "9x5x4": 112.50, "24x7x4": 150.00, sbd: 125.00, nbd: 93.75, "2bd": 84.38, "3bd": 82.69 },
        imac: { hourlyRate: 55.00, "2bd": 56.25, "3bd": 82.69, "4bd": 81.03 }
      },
      projects: {
        shortTerm: { l1: 5200, l2: 5980, l3: 6877, l4: 7253.09, l5: 8341.05 },
        longTerm: { l1: 4875, l2: 5606.25, l3: 6447.19, l4: 7253.09, l5: 8341.05 }
      }
    }
  },
  {
    region: "Latin America (LAM)",
    country: "Argentina",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 21870, withoutBackfill: 24300 },
        l2: { withBackfill: 24300, withoutBackfill: 27000 },
        l3: { withBackfill: 29700, withoutBackfill: 33000 },
        l4: { withBackfill: 32670, withoutBackfill: 36300 },
        l5: { withBackfill: 35937, withoutBackfill: 39930 }
      },
      daily: {
        l1: 340, l2: 374, l3: 418.88, fullDay: 196, halfDay: 217
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 2916, l2: 3240, l3: 3960, l4: 4083.75, l5: 4492.13 },
        longTerm: { l1: 2733.75, l2: 3037.50, l3: 3712.50, l4: 4083.75, l5: 4492.13 }
      }
    }
  },
  {
    region: "Latin America (LAM)",
    country: "Chile",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 24257, withoutBackfill: 26952 },
        l2: { withBackfill: 26946, withoutBackfill: 29940 },
        l3: { withBackfill: 32346, withoutBackfill: 35940 },
        l4: { withBackfill: 35581, withoutBackfill: 39534 },
        l5: { withBackfill: 39140, withoutBackfill: 43488 }
      },
      daily: {
        l1: 334, l2: 368, l3: 412.16, fullDay: 196, halfDay: 217
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 3234.27, l2: 3592.80, l3: 4312.80, l4: 4447.63, l5: 4892.50 },
        longTerm: { l1: 3032.13, l2: 3368.25, l3: 4043.25, l4: 4447.63, l5: 4892.50 }
      }
    }
  },
  {
    region: "Latin America (LAM)",
    country: "Colombia",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 24257, withoutBackfill: 26952 },
        l2: { withBackfill: 26946, withoutBackfill: 29940 },
        l3: { withBackfill: 32346, withoutBackfill: 35940 },
        l4: { withBackfill: 35581, withoutBackfill: 39534 },
        l5: { withBackfill: 39140, withoutBackfill: 43488 }
      },
      daily: {
        l1: 231, l2: 255, l3: 285.60, fullDay: 135, halfDay: 150
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 40.00, "2bd": 40.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 3234.27, l2: 3592.80, l3: 4312.80, l4: 4447.63, l5: 4892.50 },
        longTerm: { l1: 3032.13, l2: 3368.25, l3: 4043.25, l4: 4447.63, l5: 4892.50 }
      }
    }
  },

  // Middle East Region
  {
    region: "Middle East",
    country: "Qatar",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 26000, withoutBackfill: 29250 },
        l2: { withBackfill: 28600, withoutBackfill: 32175 },
        l3: { withBackfill: 31460, withoutBackfill: 35392.50 },
        l4: { withBackfill: 35392.50, withoutBackfill: 39816.56 },
        l5: { withBackfill: 39816.56, withoutBackfill: 44793.63 }
      },
      daily: {
        l1: 295, l2: 345, l3: 386.40, fullDay: 221.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 50.00, "2bd": 49.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 3466.67, l2: 3813.33, l3: 4194.67, l4: 4424.06, l5: 4977.07 },
        longTerm: { l1: 3250, l2: 3575, l3: 3932.50, l4: 4424.06, l5: 4977.07 }
      }
    }
  },
  {
    region: "Middle East", 
    country: "Saudi Arabia",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 30000, withoutBackfill: 33750 },
        l2: { withBackfill: 33000, withoutBackfill: 37125 },
        l3: { withBackfill: 36300, withoutBackfill: 40837.50 },
        l4: { withBackfill: 40837.50, withoutBackfill: 45942.19 },
        l5: { withBackfill: 45942.19, withoutBackfill: 51684.96 }
      },
      daily: {
        l1: 295, l2: 345, l3: 386.40, fullDay: 221.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 4000, l2: 4400, l3: 4840, l4: 5104.69, l5: 5742.77 },
        longTerm: { l1: 3750, l2: 4125, l3: 4537.50, l4: 5104.69, l5: 5742.77 }
      }
    }
  },
  {
    region: "Middle East",
    country: "United Arab Emirates",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 26000, withoutBackfill: 29250 },
        l2: { withBackfill: 28600, withoutBackfill: 32175 },
        l3: { withBackfill: 31460, withoutBackfill: 35392.50 },
        l4: { withBackfill: 35392.50, withoutBackfill: 39816.56 },
        l5: { withBackfill: 39816.56, withoutBackfill: 44793.63 }
      },
      daily: {
        l1: 295, l2: 345, l3: 386.40, fullDay: 221.25, halfDay: 258.75
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 50.00, "2bd": 49.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 3466.67, l2: 3813.33, l3: 4194.67, l4: 4424.06, l5: 4977.07 },
        longTerm: { l1: 3250, l2: 3575, l3: 3932.50, l4: 4424.06, l5: 4977.07 }
      }
    }
  },

  // Africa Region
  {
    region: "Africa",
    country: "Egypt",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 14000, withoutBackfill: 15750 },
        l2: { withBackfill: 16100, withoutBackfill: 18112.50 },
        l3: { withBackfill: 17710, withoutBackfill: 19923.75 },
        l4: { withBackfill: 19923.75, withoutBackfill: 22414.22 },
        l5: { withBackfill: 22414.22, withoutBackfill: 25216 }
      },
      daily: {
        l1: 225, l2: 245, l3: 274.40, fullDay: 168.75, halfDay: 183.75
      },
      dispatch: {
        incidents: { "9x5x4": 130.50, "24x7x4": 174.00, sbd: 145.00, nbd: 108.75, "2bd": 97.88, "3bd": 95.92 },
        imac: { hourlyRate: 40.00, "2bd": 40.50, "3bd": 95.92, "4bd": 94.00 }
      },
      projects: {
        shortTerm: { l1: 1866.67, l2: 2146.67, l3: 2361.33, l4: 2490.47, l5: 2801.78 },
        longTerm: { l1: 1750, l2: 2012.50, l3: 2213.75, l4: 2490.47, l5: 2801.78 }
      }
    }
  },
  {
    region: "Africa",
    country: "South Africa",
    supplier: "Direct",
    currency: "USD",
    paymentTerms: "60 Days",
    rates: {
      yearly: {
        l1: { withBackfill: 28000, withoutBackfill: 31500 },
        l2: { withBackfill: 30800, withoutBackfill: 34650 },
        l3: { withBackfill: 33880, withoutBackfill: 38115 },
        l4: { withBackfill: 38115, withoutBackfill: 42879.38 },
        l5: { withBackfill: 42879.38, withoutBackfill: 48239.30 }
      },
      daily: {
        l1: 245, l2: 295, l3: 330.40, fullDay: 183.75, halfDay: 221.25
      },
      dispatch: {
        incidents: { "9x5x4": 117.00, "24x7x4": 156.00, sbd: 130.00, nbd: 97.50, "2bd": 87.75, "3bd": 86.00 },
        imac: { hourlyRate: 60.00, "2bd": 58.50, "3bd": 86.00, "4bd": 84.28 }
      },
      projects: {
        shortTerm: { l1: 3733.33, l2: 4106.67, l3: 4517.33, l4: 4764.38, l5: 5359.92 },
        longTerm: { l1: 3500, l2: 3850, l3: 4235, l4: 4764.38, l5: 5359.92 }
      }
    }
  }
];

export const regions = [...new Set(pricingData.map(entry => entry.region))];
export const getCountriesByRegion = (region: string) => 
  pricingData.filter(entry => entry.region === region).map(entry => entry.country);