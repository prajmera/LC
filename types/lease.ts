export interface LeaseDetails {
  postcode: string;
  leaseStartDate: string;
  leaseTerm: number;
  propertyValue: number;
  groundRent: number;
  groundRentReviewPeriod?: number;
}

export interface LeaseCalculationResult {
  yearsRemaining: number;
  monthsRemaining: number;
  extensionPremium: number;
  marriageValue: number;
  freeholdValue: number;
  leaseExtensionTerm: number;
  urgencyLevel: 'critical' | 'urgent' | 'advisory' | 'good';
  recommendations: string[];
}

export interface ApiQuoteResponse {
  success: boolean;
  data: {
    leaseDetails: LeaseDetails;
    calculation: LeaseCalculationResult;
    calculatedAt: string;
    reference: string;
  };
}

export interface UsageMetrics {
  dailyCalculations: number;
  averagePremium: number;
  totalUsers: number;
  premiumDistribution: {
    range: string;
    count: number;
  }[];
}
