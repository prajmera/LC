import { useState } from 'react';
import { Code, Play, Copy, Check } from 'lucide-react';

export default function ApiConsole() {
  const [activeEndpoint, setActiveEndpoint] = useState('quote');
  const [requestBody, setRequestBody] = useState(JSON.stringify({
    postcode: "SW1A 1AA",
    leaseStartDate: "1995-01-01",
    leaseTerm: 99,
    propertyValue: 300000,
    groundRent: 250
  }, null, 2));
  const [response, setResponse] = useState('');
  const [copied, setCopied] = useState(false);

  const endpoints = {
    quote: {
      method: 'POST',
      path: '/api/leasequote',
      description: 'Calculate lease extension quote'
    },
    embed: {
      method: 'GET',
      path: '/api/embed-code',
      description: 'Generate embeddable widget code'
    },
    metrics: {
      method: 'GET',
      path: '/api/metrics',
      description: 'Retrieve usage analytics'
    }
  };

  const handleTest = () => {
    const mockResponse = {
      success: true,
      data: {
        leaseDetails: JSON.parse(requestBody),
        calculation: {
          yearsRemaining: 69,
          monthsRemaining: 3,
          extensionPremium: 45800,
          marriageValue: 75000,
          freeholdValue: 6000,
          leaseExtensionTerm: 90,
          urgencyLevel: "critical",
          recommendations: [
            "Critical: Extend your lease immediately to avoid marriage value charges",
            "Seek professional valuation advice without delay"
          ]
        },
        calculatedAt: new Date().toISOString(),
        reference: "LAS-ABC123XYZ"
      }
    };

    setResponse(JSON.stringify(mockResponse, null, 2));
  };

  const getExampleResponse = () => {
    return `{
  "success": true,
  "data": {
    "leaseDetails": {
      "postcode": "SW1A 1AA",
      "leaseStartDate": "1995-01-01",
      "leaseTerm": 99,
      "propertyValue": 300000,
      "groundRent": 250
    },
    "calculation": {
      "yearsRemaining": 74,
      "monthsRemaining": 8,
      "extensionPremium": 28500,
      "marriageValue": 45000,
      "freeholdValue": 6000,
      "leaseExtensionTerm": 90,
      "urgencyLevel": "urgent",
      "recommendations": [
        "Urgent: Start the lease extension process soon to minimize costs",
        "Marriage value will apply, increasing the premium",
        "Consult with a surveyor to get an accurate valuation"
      ]
    },
    "calculatedAt": "2024-06-15T10:30:00Z",
    "reference": "LAS-X6T9N2PQ"
  }
}`;
  };

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">API Test Console</h2>
        <p className="text-gray-600">Test API endpoints and view responses in real-time</p>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-6">Available endpoints</h3>

        <div className="space-y-3 mb-6">
          {Object.entries(endpoints).map(([key, endpoint]) => (
            <button
              key={key}
              onClick={() => setActiveEndpoint(key)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                activeEndpoint === key
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded font-semibold text-sm ${
                  endpoint.method === 'POST' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {endpoint.method}
                </span>
                <div className="flex-1">
                  <p className="font-mono text-base font-semibold">{endpoint.path}</p>
                  <p className="text-sm text-gray-600">{endpoint.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {activeEndpoint === 'quote' && (
          <>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-semibold">Request body</h4>
                <button
                  onClick={() => handleCopy(requestBody)}
                  className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <textarea
                className="w-full h-64 p-4 font-mono text-sm border-2 border-gray-300 rounded-lg"
                value={requestBody}
                onChange={(e) => setRequestBody(e.target.value)}
              />
            </div>

            <button
              onClick={handleTest}
              className="govuk-button flex items-center gap-2 mb-6"
            >
              <Play className="w-4 h-4" />
              Execute request
            </button>
          </>
        )}

        {response ? (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold flex items-center gap-2">
                <Code className="w-5 h-5" />
                Response
              </h4>
              <button
                onClick={() => handleCopy(response)}
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="w-full p-4 bg-gray-900 text-green-400 rounded-lg overflow-x-auto">
              <code className="text-sm font-mono">{response}</code>
            </pre>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold flex items-center gap-2">
                <Code className="w-5 h-5" />
                Example Response
              </h4>
              <button
                onClick={() => handleCopy(getExampleResponse())}
                className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="w-full p-4 bg-gray-900 text-green-400 rounded-lg overflow-x-auto">
              <code className="text-sm font-mono">{getExampleResponse()}</code>
            </pre>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h5 className="font-semibold mb-2">Response Fields</h5>
              <ul className="text-sm space-y-1">
                <li><span className="font-mono">success</span> - Boolean indicating if the request was successful</li>
                <li><span className="font-mono">data.leaseDetails</span> - The input lease details</li>
                <li><span className="font-mono">data.calculation</span> - The calculated results</li>
                <li><span className="font-mono">data.calculatedAt</span> - ISO timestamp of calculation</li>
                <li><span className="font-mono">data.reference</span> - Unique reference for this calculation</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h3 className="text-lg font-semibold mb-3">API Authentication</h3>
        <p className="text-base mb-4">
          All API requests require authentication using an API key in the Authorization header:
        </p>
        <pre className="bg-white p-4 rounded border border-blue-300 overflow-x-auto">
          <code className="text-sm font-mono">Authorization: Bearer YOUR_API_KEY</code>
        </pre>
      </div>
    </div>
  );
}
