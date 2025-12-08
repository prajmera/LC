import { LeaseDetails, ApiQuoteResponse, UsageMetrics } from '../types/lease';
import { LeaseCalculatorService } from './leaseCalculator';

export class ApiService {
  static async getLeaseQuote(details: LeaseDetails): Promise<ApiQuoteResponse> {
    await new Promise(resolve => setTimeout(resolve, 500));

    const calculation = LeaseCalculatorService.calculate(details);
    const reference = LeaseCalculatorService.generateReference();

    return {
      success: true,
      data: {
        leaseDetails: details,
        calculation,
        calculatedAt: new Date().toISOString(),
        reference
      }
    };
  }

  static getMockUsageMetrics(): UsageMetrics {
    return {
      dailyCalculations: 247,
      averagePremium: 18500,
      totalUsers: 1843,
      premiumDistribution: [
        { range: '£0-£10k', count: 342 },
        { range: '£10k-£20k', count: 521 },
        { range: '£20k-£30k', count: 418 },
        { range: '£30k-£50k', count: 312 },
        { range: '£50k+', count: 250 }
      ]
    };
  }

  static generateEmbedCode(baseUrl: string = window.location.origin): string {
    return `<!-- Leasehold Advisory Service Calculator -->
<iframe
  src="${baseUrl}/embed"
  width="100%"
  height="800"
  frameborder="0"
  title="Lease Extension Calculator"
  aria-label="Lease Extension Calculator"
  style="border: 1px solid #b1b4b6; border-radius: 4px;">
</iframe>`;
  }

  static async sendResultsEmail(email: string, reference: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.log(`Email sent to ${email} with reference ${reference}`);
    return true;
  }
}
