import { useState } from 'react';
import { Calculator, BarChart3, Code, Sparkles, Menu, X, Timer, AlertTriangle, AlertCircle, CheckCircle, Home, BookOpen, MessageSquare } from 'lucide-react';
import CalculatorForm from './components/CalculatorForm';
import ResultsDisplay from './components/ResultsDisplay';
import Dashboard from './components/Dashboard';
import ApiConsole from './components/ApiConsole';
import FutureEnhancements from './components/FutureEnhancements';
import EmbedModal from './components/EmbedModal';
import LeaseLengthChecker from './components/LeaseLengthChecker';
import AIAdvicePanel from './components/AIAdvicePanel';
import { LeaseDetails, LeaseCalculationResult } from './types/lease';
import { ApiService } from './services/apiService';
import { formatDate } from './utils/formatters';

type View = 'home' | 'calculator' | 'checker' | 'dashboard' | 'api' | 'enhancements';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<LeaseCalculationResult | null>(null);
  const [leaseDetails, setLeaseDetails] = useState<LeaseDetails | null>(null);
  const [reference, setReference] = useState<string>('');
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkResult, setCheckResult] = useState<{ years: number; months: number } | null>(null);
  const [adminEditMode, setAdminEditMode] = useState(false);

  const handleCalculate = async (details: LeaseDetails) => {
    setIsCalculating(true);
    try {
      const response = await ApiService.getLeaseQuote(details);
      setResult(response.data.calculation);
      setLeaseDetails(details);
      setReference(response.data.reference);
      setCurrentView('calculator'); // Automatically switch to results view
    } catch (error) {
      console.error('Calculation error:', error);
    } finally {
      setIsCalculating(false);
    }
  };

  const handleEmailResults = async (email: string) => {
    const success = await ApiService.sendResultsEmail(email, reference);
    if (success) {
      alert(`Results sent to ${email}`);
    }
  };

  const handleShowEmbed = () => {
    setShowEmbedModal(true);
  };

  const handleNewCalculation = () => {
    setResult(null);
    setLeaseDetails(null);
    setReference('');
    setCheckResult(null);
    setCurrentView('calculator');
  };

  const handleCheckComplete = (details: LeaseDetails, years: number, months: number) => {
    setLeaseDetails(details);
    setCheckResult({ years, months });
    setCurrentView('checker'); // Automatically switch to results view
  };

  const metrics = ApiService.getMockUsageMetrics();
  const embedCode = ApiService.generateEmbedCode();

  const navigationItems = [
    { id: 'home' as View, icon: Home, label: 'Home' },
    { id: 'calculator' as View, icon: Calculator, label: 'Calculator' },
    { id: 'checker' as View, icon: Timer, label: 'Lease Checker' },
    { id: 'dashboard' as View, icon: BarChart3, label: 'Analytics' },
    { id: 'api' as View, icon: Code, label: 'API Console' },
    { id: 'enhancements' as View, icon: Sparkles, label: 'Future Features' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="header-gradient text-white shadow-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-lg">
                <Calculator className="w-8 h-8 text-[#1d70b8]" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Leasehold Advisory Service</h1>
                <p className="text-xs text-blue-200">Professional Lease Extension Tools</p>
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded hover:bg-blue-900 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <nav className="hidden md:flex gap-1" aria-label="Main navigation">
              {navigationItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    currentView === item.id
                      ? 'bg-white text-[#1d70b8] shadow-md transform -translate-y-0.5'
                      : 'text-blue-100 hover:bg-blue-900 hover:bg-opacity-30'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2" aria-label="Mobile navigation">
              {navigationItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    currentView === item.id
                      ? 'bg-white text-[#1d70b8] shadow-md'
                      : 'text-blue-100 hover:bg-blue-900 hover:bg-opacity-30'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-semibold">{item.label}</span>
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center py-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
                Professional Leasehold Advisory Services
              </h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-10">
                Get instant estimates for your lease extension costs and check your lease length with our professional tools.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setCurrentView('calculator')}
                  className="govuk-button flex items-center justify-center gap-2 mx-auto sm:mx-0"
                >
                  <Calculator className="w-5 h-5" />
                  Lease Extension Calculator
                </button>
                <button
                  onClick={() => setCurrentView('checker')}
                  className="govuk-button-secondary flex items-center justify-center gap-2 mx-auto sm:mx-0"
                >
                  <Timer className="w-5 h-5" />
                  Check Lease Length
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 staggered-animation">
              <div className="card-enhanced animate-slideInLeft">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <Calculator className="w-6 h-6 text-[#1d70b8]" />
                </div>
                <h3 className="text-xl font-bold mb-2">Accurate Calculations</h3>
                <p className="text-gray-700">
                  Industry-standard valuation methods for precise lease extension cost estimates.
                </p>
              </div>

              <div className="card-enhanced animate-slideInLeft">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Expert Guidance</h3>
                <p className="text-gray-700">
                  Personalized recommendations based on your specific lease situation.
                </p>
              </div>

              <div className="card-enhanced animate-slideInLeft">
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Educational Resources</h3>
                <p className="text-gray-700">
                  Learn about leasehold reform and understand your rights as a leaseholder.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
              <h2 className="text-2xl font-bold mb-6 text-center">Why Choose Our Service?</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Transparent Pricing
                  </h3>
                  <p className="text-gray-700 mb-4">
                    No hidden fees or surprises. Our calculator provides a clear estimate of your lease extension costs.
                  </p>
                  
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Professional Standards
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Compliant with the Leasehold Reform Act and industry best practices.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    User-Friendly Interface
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Simple, intuitive design that requires no prior knowledge of leasehold law.
                  </p>
                  
                  <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Secure & Private
                  </h3>
                  <p className="text-gray-700">
                    Your data is protected with enterprise-grade security measures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentView === 'calculator' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-2">Lease Extension Calculator</h2>
              <p className="text-base text-gray-700">
                Get an instant estimate for your lease extension cost. Our calculator follows industry-standard
                valuation methods and provides clear, actionable guidance.
              </p>
            </div>

            {!result ? (
              <CalculatorForm onCalculate={handleCalculate} isLoading={isCalculating} />
            ) : (
              <div className="space-y-4">
                <button
                  onClick={handleNewCalculation}
                  className="govuk-button-secondary"
                >
                  Calculate another lease
                </button>
                <ResultsDisplay
                  details={leaseDetails!}
                  result={result}
                  reference={reference}
                  onEmailResults={handleEmailResults}
                  onShowEmbed={handleShowEmbed}
                />
              </div>
            )}
          </div>
        )}

        {currentView === 'checker' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600">
              <h2 className="text-2xl font-bold mb-2">Lease Length Checker</h2>
              <p className="text-base text-gray-700">
                Check how many years remain on your lease. This tool helps you understand when you might need to consider extending.
              </p>
            </div>

            {!checkResult ? (
              <LeaseLengthChecker onCheckComplete={handleCheckComplete} isLoading={isCalculating} />
            ) : (
              <div className="space-y-4">
                <button
                  onClick={handleNewCalculation}
                  className="govuk-button-secondary"
                >
                  Check another lease
                </button>
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="govuk-panel rounded-t-xl">
                    <div className="flex items-start gap-4">
                      <Timer className="w-8 h-8 text-blue-600" />
                      <div>
                        <h2 className="text-2xl font-bold mb-2">Lease Length Check Result</h2>
                        <p className="text-base text-gray-700">
                          Your lease details have been checked successfully.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <h3 className="text-lg font-semibold mb-4">Lease status</h3>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-gray-600">Years remaining</p>
                            <p className="text-3xl font-bold text-blue-600">
                              {checkResult.years} years, {checkResult.months} months
                            </p>
                          </div>
                          <div className="pt-3 border-t border-gray-200">
                            <p className="text-sm text-gray-600">Lease started</p>
                            <p className="text-base font-semibold">{formatDate(leaseDetails!.leaseStartDate)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Original term</p>
                            <p className="text-base font-semibold">{leaseDetails!.leaseTerm} years</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-600">
                        <h3 className="text-lg font-semibold mb-4">Recommendation</h3>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            {checkResult.years <= 80 ? (
                              checkResult.years <= 70 ? (
                                <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                              ) : (
                                <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
                              )
                            ) : (
                              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                            )}
                            <p className="text-base">
                              {checkResult.years <= 70
                                ? "Critical: Your lease is very short. You should consider extending immediately to avoid significant costs."
                                : checkResult.years <= 80
                                ? "Urgent: Your lease is getting short. Consider extending soon to minimize costs."
                                : "Good: Your lease is still in good condition, but monitor it regularly."}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* AI Advice Panel for Lease Checker */}
                    <div className="mb-8">
                      <AIAdvicePanel leaseDetails={leaseDetails!} />
                    </div>
                    
                    <div className="border-t pt-8">
                      <h3 className="text-lg font-semibold mb-4">Next steps</h3>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-semibold mb-2">Monitor regularly</h4>
                          <p className="text-sm text-gray-600">Check your lease length annually to stay informed.</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-semibold mb-2">Professional advice</h4>
                          <p className="text-sm text-gray-600">Consult a surveyor when your lease approaches 80 years.</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-xl">
                          <h4 className="font-semibold mb-2">Calculate costs</h4>
                          <p className="text-sm text-gray-600">Use our calculator to estimate extension costs.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {currentView === 'dashboard' && <Dashboard metrics={metrics} />}
        {currentView === 'api' && <ApiConsole />}
        {currentView === 'enhancements' && <FutureEnhancements />}
      </main>

      <footer className="footer-dark text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold mb-3">About this service</h3>
              <p className="text-sm text-gray-300">
                Professional lease extension calculations compliant with the Leasehold Reform Act.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3">Quick links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-blue-300 hover:text-blue-200 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-blue-300 hover:text-blue-200 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-blue-300 hover:text-blue-200 transition-colors">Accessibility Statement</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3">Compliance</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> WCAG 2.2 Level AA
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Secure by Design (OWASP ASVS Level 2)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> GDPR Compliant
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> TLS 1.3 Encryption
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> CSP Security Headers
                </li>
              </ul>
              
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Lease updates editable by admin</span>
                  <button 
                    onClick={() => setAdminEditMode(!adminEditMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${adminEditMode ? 'bg-green-500' : 'bg-gray-600'}`}
                    aria-pressed={adminEditMode}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${adminEditMode ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
            <p>© 2024 Leasehold Advisory Service. Built with accessibility and user needs in mind.</p>
          </div>
        </div>
      </footer>

      <EmbedModal
        isOpen={showEmbedModal}
        onClose={() => setShowEmbedModal(false)}
        embedCode={embedCode}
      />
    </div>
  );
}

export default App;