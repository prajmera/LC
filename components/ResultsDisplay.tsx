import { useState } from 'react';
import { Download, Mail, Share2, AlertTriangle, CheckCircle, AlertCircle, Info, Clock, Coins, Building } from 'lucide-react';
import { LeaseCalculationResult, LeaseDetails } from '../types/lease';
import { formatCurrency, formatDate } from '../utils/formatters';
import AIAdvicePanel from './AIAdvicePanel';

// Simple PDF generation function
const generatePDF = (details: LeaseDetails, result: LeaseCalculationResult, reference: string) => {
  // Create a simple HTML representation of the results
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Lease Extension Estimate - ${reference}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        .header { border-bottom: 2px solid #1d70b8; padding-bottom: 20px; margin-bottom: 30px; }
        .section { margin-bottom: 30px; }
        .section-title { color: #1d70b8; font-size: 18px; font-weight: bold; margin-bottom: 15px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .card { border: 1px solid #ddd; padding: 20px; border-radius: 5px; }
        .label { font-weight: bold; color: #555; }
        .value { font-size: 18px; margin: 5px 0; }
        .recommendation { margin: 10px 0; padding: 10px; background-color: #f5f5f5; border-left: 4px solid #1d70b8; }
        .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #777; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Leasehold Advisory Service</h1>
        <p>Lease Extension Estimate</p>
        <p>Reference: ${reference}</p>
      </div>
      
      <div class="section">
        <div class="section-title">Lease Status</div>
        <div class="grid">
          <div class="card">
            <div class="label">Years Remaining</div>
            <div class="value">${result.yearsRemaining} years, ${result.monthsRemaining} months</div>
            <div class="label">Lease Started</div>
            <div>${formatDate(details.leaseStartDate)}</div>
            <div class="label">Original Term</div>
            <div>${details.leaseTerm} years</div>
          </div>
          <div class="card">
            <div class="label">Estimated Extension Cost</div>
            <div class="value">${formatCurrency(result.extensionPremium)}</div>
            <div class="label">Extension Term</div>
            <div>+${result.leaseExtensionTerm} years</div>
          </div>
        </div>
      </div>
      
      <div class="section">
        <div class="section-title">Cost Breakdown</div>
        <div class="card">
          <div class="label">Freehold Value</div>
          <div class="value">${formatCurrency(result.freeholdValue)}</div>
          ${result.marriageValue > 0 ? `
          <div class="label">Marriage Value</div>
          <div class="value">${formatCurrency(result.marriageValue)}</div>
          <div style="font-size: 14px; color: #777;">Applies to leases under 80 years</div>
          ` : ''}
        </div>
      </div>
      
      <div class="section">
        <div class="section-title">Recommendations</div>
        ${result.recommendations.map(rec => `<div class="recommendation">${rec}</div>`).join('')}
      </div>
      
      <div class="footer">
        <p><strong>Important:</strong> This is an estimate only. Actual costs may vary based on professional valuation, negotiations, and legal fees. We recommend consulting with a qualified surveyor and solicitor.</p>
        <p>Generated on ${new Date().toLocaleDateString('en-GB')} at ${new Date().toLocaleTimeString('en-GB')}</p>
      </div>
    </body>
    </html>
  `;
  
  // Create a Blob with the HTML content
  const blob = new Blob([htmlContent], { type: 'text/html' });
  
  // Create a download link
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lease-extension-estimate-${reference}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

interface ResultsDisplayProps {
  details: LeaseDetails;
  result: LeaseCalculationResult;
  reference: string;
  onEmailResults: (email: string) => void;
  onShowEmbed: () => void;
}

export default function ResultsDisplay({
  details,
  result,
  reference,
  onEmailResults,
  onShowEmbed
}: ResultsDisplayProps) {
  const [emailInput, setEmailInput] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);

  const getUrgencyIcon = () => {
    switch (result.urgencyLevel) {
      case 'critical':
        return <AlertTriangle className="w-6 h-6 text-red-600" />;
      case 'urgent':
        return <AlertCircle className="w-6 h-6 text-orange-600" />;
      case 'advisory':
        return <Info className="w-6 h-6 text-yellow-600" />;
      default:
        return <CheckCircle className="w-6 h-6 text-green-600" />;
    }
  };

  const getUrgencyClass = () => {
    switch (result.urgencyLevel) {
      case 'critical':
        return 'govuk-panel-critical';
      case 'urgent':
        return 'govuk-panel-urgent';
      default:
        return 'govuk-panel-good';
    }
  };

  const getUrgencyTagClass = () => {
    switch (result.urgencyLevel) {
      case 'critical':
        return 'govuk-tag-critical';
      case 'urgent':
        return 'govuk-tag-urgent';
      case 'advisory':
        return 'govuk-tag-advisory';
      default:
        return 'govuk-tag-good';
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      onEmailResults(emailInput);
      setShowEmailForm(false);
      setEmailInput('');
    }
  };

  return (
    <div className="card-enhanced animate-fadeIn overflow-hidden">
      <div className={`${getUrgencyClass()} rounded-t-xl`}>
        <div className="flex items-start gap-4">
          {getUrgencyIcon()}
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2">Your lease extension estimate</h2>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className={`govuk-tag ${getUrgencyTagClass()}`}>
                {result.urgencyLevel.charAt(0).toUpperCase() + result.urgencyLevel.slice(1)}
              </span>
              <span className="text-sm text-gray-600 bg-white bg-opacity-50 px-2 py-1 rounded">
                Reference: {reference}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
              <h3 className="text-lg font-semibold">Lease Status</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Years remaining</p>
                <p className="text-2xl font-bold text-blue-600">
                  {result.yearsRemaining}y, {result.monthsRemaining}m
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Lease started</p>
                <p className="text-base font-semibold">{formatDate(details.leaseStartDate)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Original term</p>
                <p className="text-base font-semibold">{details.leaseTerm} years</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <Coins className="w-8 h-8 text-green-600" />
              <h3 className="text-lg font-semibold">Estimated Cost</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Total premium</p>
                <p className="text-2xl font-bold text-green-600">
                  {formatCurrency(result.extensionPremium)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Extension term</p>
                <p className="text-base font-semibold">+{result.leaseExtensionTerm} years</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-6 rounded-xl border border-purple-100">
            <div className="flex items-center gap-3 mb-4">
              <Building className="w-8 h-8 text-purple-600" />
              <h3 className="text-lg font-semibold">Property Value</h3>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Current value</p>
                <p className="text-2xl font-bold text-purple-600">
                  {formatCurrency(details.propertyValue)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Ground rent</p>
                <p className="text-base font-semibold">{formatCurrency(details.groundRent)} / year</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Info className="w-5 h-5" />
            Cost breakdown
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-base">Freehold value</span>
                <span className="font-semibold">{formatCurrency(result.freeholdValue)}</span>
              </div>
            </div>
            {result.marriageValue > 0 && (
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-base font-semibold">Marriage value</span>
                    <p className="text-sm text-gray-600">Applies to leases under 80 years</p>
                  </div>
                  <span className="font-semibold">{formatCurrency(result.marriageValue)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Info className="w-5 h-5" />
            Recommendations
          </h3>
          <div className="space-y-3">
            {result.recommendations.map((rec, index) => (
              <div key={index} className="flex gap-3 p-4 bg-gray-50 rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-base">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Advice Panel */}
        <div className="mb-8">
          <AIAdvicePanel leaseDetails={details} calculationResult={result} />
        </div>

        <div className="border-t pt-8">
          <h3 className="text-lg font-semibold mb-4">Save and share your results</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => generatePDF(details, result, reference)}
              className="govuk-button flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download as PDF
            </button>

            {!showEmailForm ? (
              <button
                onClick={() => setShowEmailForm(true)}
                className="govuk-button-secondary flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Email results
              </button>
            ) : (
              <form onSubmit={handleEmailSubmit} className="flex gap-2 flex-1">
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="govuk-input flex-1"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                />
                <button type="submit" className="govuk-button">
                  Send
                </button>
              </form>
            )}

            <button
              onClick={onShowEmbed}
              className="govuk-button-secondary flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Get embed code
            </button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-sm text-gray-700">
            <strong>Important:</strong> This is an estimate only. Actual costs may vary based on professional
            valuation, negotiations, and legal fees. We recommend consulting with a qualified surveyor and solicitor.
          </p>
        </div>
      </div>
    </div>
  );
}