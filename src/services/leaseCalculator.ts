import { LeaseDetails, LeaseCalculationResult } from '../types/lease';

export class LeaseCalculatorService {
  static calculateYearsRemaining(leaseStartDate: string, leaseTerm: number): { years: number; months: number } {
    const startDate = new Date(leaseStartDate);
    const currentDate = new Date();
    const expiryDate = new Date(startDate);
    expiryDate.setFullYear(startDate.getFullYear() + leaseTerm);

    const diffTime = expiryDate.getTime() - currentDate.getTime();
    const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);

    const years = Math.floor(diffYears);
    const months = Math.floor((diffYears - years) * 12);

    return { years: Math.max(0, years), months: Math.max(0, months) };
  }

  static calculateExtensionPremium(details: LeaseDetails): number {
    const { years } = this.calculateYearsRemaining(details.leaseStartDate, details.leaseTerm);
    const propertyValue = details.propertyValue;
    const groundRent = details.groundRent;

    let baseMultiplier = 0.05;

    if (years <= 80) {
      baseMultiplier += 0.50;
    }
    if (years <= 70) {
      baseMultiplier += 0.30;
    }
    if (years <= 60) {
      baseMultiplier += 0.20;
    }

    const groundRentCapitalized = (groundRent * 15);
    const premiumEstimate = (propertyValue * baseMultiplier) + groundRentCapitalized;

    return Math.round(premiumEstimate);
  }

  static calculateMarriageValue(propertyValue: number, yearsRemaining: number): number {
    if (yearsRemaining > 80) return 0;

    const marriageValuePercentage = yearsRemaining < 80 ? 0.5 : 0;
    return Math.round(propertyValue * marriageValuePercentage * 0.5);
  }

  static calculateFreeholdValue(propertyValue: number): number {
    return Math.round(propertyValue * 0.02);
  }

  static determineUrgencyLevel(yearsRemaining: number): 'critical' | 'urgent' | 'advisory' | 'good' {
    if (yearsRemaining <= 70) return 'critical';
    if (yearsRemaining <= 80) return 'urgent';
    if (yearsRemaining <= 90) return 'advisory';
    return 'good';
  }

  static generateRecommendations(yearsRemaining: number): string[] {
    const recommendations: string[] = [];

    if (yearsRemaining <= 70) {
      recommendations.push('Critical: Extend your lease immediately to avoid marriage value charges');
      recommendations.push('Seek professional valuation advice without delay');
      recommendations.push('Consider negotiating directly with your freeholder');
    } else if (yearsRemaining <= 80) {
      recommendations.push('Urgent: Start the lease extension process soon to minimize costs');
      recommendations.push('Marriage value will apply, increasing the premium');
      recommendations.push('Consult with a surveyor to get an accurate valuation');
    } else if (yearsRemaining <= 90) {
      recommendations.push('Advisory: Consider extending now while costs are lower');
      recommendations.push('Property value may be affected when selling');
      recommendations.push('Plan ahead to avoid higher costs later');
    } else {
      recommendations.push('Your lease is in good condition');
      recommendations.push('Review again when the lease falls below 90 years');
      recommendations.push('Keep monitoring your lease term annually');
    }

    return recommendations;
  }

  static calculate(details: LeaseDetails): LeaseCalculationResult {
    const { years, months } = this.calculateYearsRemaining(details.leaseStartDate, details.leaseTerm);
    const extensionPremium = this.calculateExtensionPremium(details);
    const marriageValue = this.calculateMarriageValue(details.propertyValue, years);
    const freeholdValue = this.calculateFreeholdValue(details.propertyValue);
    const urgencyLevel = this.determineUrgencyLevel(years);
    const recommendations = this.generateRecommendations(years);

    return {
      yearsRemaining: years,
      monthsRemaining: months,
      extensionPremium,
      marriageValue,
      freeholdValue,
      leaseExtensionTerm: 90,
      urgencyLevel,
      recommendations
    };
  }

  static generateReference(): string {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `LAS-${timestamp}-${random}`.toUpperCase();
  }
}
