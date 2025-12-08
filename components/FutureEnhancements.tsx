import { useState } from 'react';
import { Home, Users, TrendingUp, Workflow, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';

export default function FutureEnhancements() {
  const [showFeatureForm, setShowFeatureForm] = useState(false);
  const [featureRequest, setFeatureRequest] = useState({
    name: '',
    email: '',
    featureTitle: '',
    featureDescription: ''
  });
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const enhancements = [
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Shared ownership calculator',
      description: 'Calculate costs for buying additional shares in shared ownership properties',
      status: 'Planned Q2 2024',
      color: 'blue'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Collective enfranchisement',
      description: 'Estimate costs for groups of leaseholders buying their freehold together',
      status: 'Planned Q3 2024',
      color: 'green'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Ground rent escalation modeling',
      description: 'Project future ground rent costs with various escalation scenarios',
      status: 'In development',
      color: 'orange'
    },
    {
      icon: <Workflow className="w-8 h-8" />,
      title: 'Conveyancer workflow integration',
      description: 'Direct connection to solicitor case management systems',
      status: 'Research phase',
      color: 'purple'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 border-blue-200 text-blue-600',
      green: 'bg-green-50 border-green-200 text-green-600',
      orange: 'bg-orange-50 border-orange-200 text-orange-600',
      purple: 'bg-purple-50 border-purple-200 text-purple-600'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const handleFeatureRequestChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFeatureRequest(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFeatureSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      // In a real app, this would be an actual API call
      console.log('Feature request submitted:', featureRequest);
      setSubmissionStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFeatureRequest({
          name: '',
          email: '',
          featureTitle: '',
          featureDescription: ''
        });
        setSubmissionStatus('idle');
        setShowFeatureForm(false);
      }, 2000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Sparkles className="w-8 h-8 text-yellow-500" />
        <div>
          <h2 className="text-3xl font-bold">Future enhancements</h2>
          <p className="text-gray-600">Upcoming features and capabilities</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {enhancements.map((item, index) => (
          <div
            key={index}
            className={`bg-white p-6 rounded-lg shadow-md border-l-4 transition-all hover:shadow-lg cursor-pointer ${
              getColorClasses(item.color)
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${getColorClasses(item.color)}`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-base text-gray-700 mb-3">{item.description}</p>
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-semibold">
                  {item.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">Integration roadmap</h3>
        <div className="space-y-4">
          <TimelineItem
            quarter="Q1 2024"
            title="API v2 release"
            description="Enhanced endpoints with batch processing support"
            status="completed"
          />
          <TimelineItem
            quarter="Q2 2024"
            title="White-label customization"
            description="Full branding control for embedded widgets"
            status="in-progress"
          />
          <TimelineItem
            quarter="Q3 2024"
            title="Mobile applications"
            description="Native iOS and Android apps"
            status="planned"
          />
          <TimelineItem
            quarter="Q4 2024"
            title="AI-powered recommendations"
            description="Personalized advice based on property data"
            status="planned"
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-lg border border-blue-200">
        <h3 className="text-xl font-bold mb-3">Have a feature request?</h3>
        <p className="text-base mb-4">
          We're always looking to improve our service. Share your ideas and help shape the future of leasehold advisory services.
        </p>
        
        {!showFeatureForm ? (
          <button 
            className="govuk-button"
            onClick={() => setShowFeatureForm(true)}
          >
            Submit feature request
          </button>
        ) : (
          <div className="mt-4">
            {submissionStatus === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <h4 className="font-bold text-green-800">Feature request submitted!</h4>
                  <p className="text-green-700">Thank you for your suggestion. We'll review it shortly.</p>
                </div>
              </div>
            ) : submissionStatus === 'error' ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-red-600" />
                <div>
                  <h4 className="font-bold text-red-800">Error submitting request</h4>
                  <p className="text-red-700">Please try again later.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFeatureSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Your name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={featureRequest.name}
                    onChange={handleFeatureRequestChange}
                    className="govuk-input w-full"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Your email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={featureRequest.email}
                    onChange={handleFeatureRequestChange}
                    className="govuk-input w-full"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="featureTitle" className="block text-sm font-medium text-gray-700 mb-1">
                    Feature title
                  </label>
                  <input
                    type="text"
                    id="featureTitle"
                    name="featureTitle"
                    value={featureRequest.featureTitle}
                    onChange={handleFeatureRequestChange}
                    className="govuk-input w-full"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="featureDescription" className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    id="featureDescription"
                    name="featureDescription"
                    value={featureRequest.featureDescription}
                    onChange={handleFeatureRequestChange}
                    rows={4}
                    className="govuk-input w-full"
                    required
                  ></textarea>
                </div>
                
                <div className="flex gap-3">
                  <button 
                    type="submit" 
                    className="govuk-button"
                    disabled={submissionStatus === 'submitting'}
                  >
                    {submissionStatus === 'submitting' ? 'Submitting...' : 'Submit request'}
                  </button>
                  <button 
                    type="button" 
                    className="govuk-button-secondary"
                    onClick={() => setShowFeatureForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  quarter: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'planned';
}

function TimelineItem({ quarter, title, description, status }: TimelineItemProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'in-progress':
        return 'bg-orange-500';
      default:
        return 'bg-gray-300';
    }
  };

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className={`w-4 h-4 rounded-full ${getStatusColor()}`} />
        <div className="w-0.5 h-full bg-gray-200 mt-2" />
      </div>
      <div className="pb-6 flex-1">
        <p className="text-sm font-semibold text-gray-500 mb-1">{quarter}</p>
        <h4 className="text-lg font-bold mb-1">{title}</h4>
        <p className="text-base text-gray-700">{description}</p>
      </div>
    </div>
  );
}