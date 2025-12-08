import { useState, useEffect } from 'react';
import { LeaseDetails, LeaseCalculationResult } from '../types/lease';
import { Bot, Sparkles, TrendingUp, AlertTriangle, Lightbulb, FileText } from 'lucide-react';

interface AdviceItem {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  action?: string;
}

interface AIAdvicePanelProps {
  leaseDetails: LeaseDetails;
  calculationResult?: LeaseCalculationResult;
}

export default function AIAdvicePanel({ leaseDetails, calculationResult }: AIAdvicePanelProps) {
  const [advices, setAdvices] = useState<AdviceItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedAdvice, setExpandedAdvice] = useState<string | null>(null);

  // Simulate AI analysis - in a real implementation, this would call an AI service
  useEffect(() => {
    const generateAIAdvice = () => {
      const newAdvices: AdviceItem[] = [];
      
      // Analyze lease length
      if (calculationResult) {
        if (calculationResult.yearsRemaining <= 70) {
          newAdvices.push({
            id: 'critical-extension',
            title: 'Immediate Action Required',
            description: 'Your lease is critically short. Extending now can save tens of thousands in additional costs due to marriage value.',
            priority: 'high',
            action: 'Calculate extension cost immediately'
          });
        } else if (calculationResult.yearsRemaining <= 80) {
          newAdvices.push({
            id: 'urgent-extension',
            title: 'Time-Sensitive Opportunity',
            description: 'Your lease is approaching the 80-year threshold where marriage value applies. Acting now could save you significant costs.',
            priority: 'high',
            action: 'Get professional valuation within 6 months'
          });
        } else if (calculationResult.yearsRemaining <= 90) {
          newAdvices.push({
            id: 'planning-ahead',
            title: 'Strategic Planning Recommended',
            description: 'While your lease is still reasonable, planning an extension now locks in today\'s values and avoids future urgency.',
            priority: 'medium',
            action: 'Review extension options annually'
          });
        } else {
          newAdvices.push({
            id: 'monitoring',
            title: 'Healthy Lease Position',
            description: 'Your lease is in excellent condition. Regular monitoring will help you optimize timing for any future extension.',
            priority: 'low',
            action: 'Set calendar reminder for annual review'
          });
        }
        
        // Analyze extension cost
        if (calculationResult.extensionPremium > leaseDetails.propertyValue * 0.1) {
          newAdvices.push({
            id: 'cost-analysis',
            title: 'High Extension Cost Identified',
            description: 'Your estimated extension cost represents a significant portion of your property value. Consider negotiating payment terms.',
            priority: 'medium',
            action: 'Explore phased payment options'
          });
        }
      }
      
      // Analyze ground rent
      if (leaseDetails.groundRent > 250) {
        newAdvices.push({
          id: 'ground-rent',
          title: 'Ground Rent Review Opportunity',
          description: 'Your ground rent is above average. Check if it can be reduced through statutory procedures or negotiated with the freeholder.',
          priority: 'medium',
          action: 'Request ground rent schedule from freeholder'
          });
      }
      
      // Analyze lease term
      if (leaseDetails.leaseTerm < 99) {
        newAdvices.push({
          id: 'short-term',
          title: 'Short Original Term',
          description: 'Your original lease term was relatively short. This may impact future saleability and mortgage availability.',
          priority: 'medium'
        });
      }
      
      // Generic advice
      newAdvices.push({
        id: 'professional-advice',
        title: 'Professional Consultation',
        description: 'Our AI recommends consulting with a qualified leasehold surveyor who specializes in your property type and local market conditions.',
        priority: 'high',
        action: 'Find RICS registered surveyor'
      });
      
      newAdvices.push({
        id: 'documentation',
        title: 'Document Management',
        description: 'Keep all lease documents organized digitally. Our AI suggests scanning and securely storing all correspondence and valuations.',
        priority: 'low',
        action: 'Upload documents to secure storage'
      });
      
      return newAdvices;
    };
    
    // Simulate AI processing time
    const timer = setTimeout(() => {
      setAdvices(generateAIAdvice());
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [leaseDetails, calculationResult]);
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-orange-500 bg-orange-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-blue-500 bg-blue-50';
    }
  };
  
  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'medium': return <TrendingUp className="w-5 h-5 text-orange-500" />;
      case 'low': return <Lightbulb className="w-5 h-5 text-green-500" />;
      default: return <Sparkles className="w-5 h-5 text-blue-500" />;
    }
  };
  
  if (isLoading) {
    return (
      <div className="card-enhanced animate-fadeIn">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-2 rounded-full">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold">AI Lease Advisor</h3>
        </div>
        
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-full"></div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex items-center justify-center text-gray-500">
          <div className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin mr-2"></div>
          <span>AI analyzing your lease details...</span>
        </div>
      </div>
    );
  }
  
  return (
    <div className="card-enhanced animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-2 rounded-full">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold">AI Lease Advisor</h3>
          <p className="text-sm text-gray-600">Personalized insights for your lease situation</p>
        </div>
      </div>
      
      {advices.length > 0 ? (
        <div className="space-y-4">
          {advices.map((advice) => (
            <div 
              key={advice.id}
              className={`border-l-4 p-4 rounded-lg transition-all duration-200 ${getPriorityColor(advice.priority)} ${
                expandedAdvice === advice.id ? 'ring-2 ring-blue-200' : 'hover:shadow-sm'
              }`}
            >
              <div 
                className="flex items-start gap-3 cursor-pointer"
                onClick={() => setExpandedAdvice(expandedAdvice === advice.id ? null : advice.id)}
              >
                {getPriorityIcon(advice.priority)}
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{advice.title}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      advice.priority === 'high' ? 'bg-red-100 text-red-800' :
                      advice.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {advice.priority.charAt(0).toUpperCase() + advice.priority.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mt-1">{advice.description}</p>
                  
                  {expandedAdvice === advice.id && advice.action && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Suggested Action:
                      </p>
                      <p className="text-sm text-gray-700 mt-1">{advice.action}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No specific advice available for your lease situation.</p>
        </div>
      )}
      
      <div className="mt-6 pt-4 border-t border-gray-200 text-sm text-gray-600">
        <p className="flex items-center gap-2">
          <Bot className="w-4 h-4" />
          Powered by advanced AI analysis • Updated recommendations
        </p>
      </div>
    </div>
  );
}