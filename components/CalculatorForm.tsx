import { useState } from 'react';
import { HelpCircle, AlertCircle, Home, PoundSterling } from 'lucide-react';
import { LeaseDetails } from '../types/lease';
import { validatePostcode, validateDate, formatPostcode } from '../utils/formatters';

interface CalculatorFormProps {
  onCalculate: (details: LeaseDetails) => void;
  isLoading: boolean;
}

interface FormErrors {
  postcode?: string;
  leaseStartDate?: string;
  leaseTerm?: string;
  propertyValue?: string;
  groundRent?: string;
}

export default function CalculatorForm({ onCalculate, isLoading }: CalculatorFormProps) {
  const [formData, setFormData] = useState<Partial<LeaseDetails>>({
    postcode: '',
    leaseStartDate: '',
    leaseTerm: undefined,
    propertyValue: undefined,
    groundRent: undefined,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showTooltip, setShowTooltip] = useState<string | null>(null);

  const tooltips = {
    postcode: 'Enter your property postcode to help us provide accurate calculations',
    leaseStartDate: 'The date when your lease originally began',
    leaseTerm: 'The original length of your lease in years (commonly 99, 125, or 999 years)',
    propertyValue: 'Current market value of your property',
    groundRent: 'Annual ground rent you currently pay to the freeholder'
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Postcode validation
    if (!formData.postcode) {
      newErrors.postcode = 'Postcode is required';
    } else if (!validatePostcode(formData.postcode)) {
      newErrors.postcode = 'Please enter a valid UK postcode';
    }

    // Lease start date validation
    if (!formData.leaseStartDate) {
      newErrors.leaseStartDate = 'Lease start date is required';
    } else if (!validateDate(formData.leaseStartDate)) {
      newErrors.leaseStartDate = 'Please enter a valid date in the past';
    }

    // Lease term validation
    if (formData.leaseTerm === undefined) {
      newErrors.leaseTerm = 'Lease term is required';
    } else if (formData.leaseTerm < 1 || formData.leaseTerm > 999) {
      newErrors.leaseTerm = 'Lease term must be between 1 and 999 years';
    }

    // Property value validation
    if (formData.propertyValue === undefined) {
      newErrors.propertyValue = 'Property value is required';
    } else if (formData.propertyValue < 1000) {
      newErrors.propertyValue = 'Property value must be at least £1,000';
    }

    // Ground rent validation
    if (formData.groundRent === undefined) {
      newErrors.groundRent = 'Ground rent is required';
    } else if (formData.groundRent < 0) {
      newErrors.groundRent = 'Ground rent must be 0 or more';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onCalculate({
      postcode: formatPostcode(formData.postcode!),
      leaseStartDate: formData.leaseStartDate!,
      leaseTerm: formData.leaseTerm!,
      propertyValue: formData.propertyValue!,
      groundRent: formData.groundRent!,
    });
  };

  const renderField = (
    id: keyof LeaseDetails,
    label: string,
    type: string,
    placeholder?: string,
    icon?: React.ReactNode
  ) => (
    <div className="mb-6">
      <label htmlFor={id} className="block text-base font-semibold mb-2">
        {label}
        <button
          type="button"
          className="ml-2 inline-block"
          onClick={() => setShowTooltip(showTooltip === id ? null : id)}
          aria-label={`Help for ${label}`}
        >
          <HelpCircle className="w-4 h-4 inline text-blue-600" />
        </button>
      </label>
      {showTooltip === id && (
        <div className="mb-2 p-3 bg-blue-50 border-l-4 border-blue-600 text-sm rounded-lg">
          {tooltips[id as keyof typeof tooltips]}
        </div>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          type={type}
          id={id}
          className={`govuk-input ${icon ? 'pl-10' : ''} ${errors[id as keyof FormErrors] ? 'border-red-600' : ''}`}
          placeholder={placeholder}
          value={formData[id] !== undefined ? (type === 'number' ? formData[id] : formData[id]) : ''}
          onChange={(e) => {
            const value = type === 'number' ? (e.target.value ? Number(e.target.value) : '') : e.target.value;
            setFormData({ ...formData, [id]: value });
            if (errors[id as keyof FormErrors]) {
              setErrors({ ...errors, [id]: undefined });
            }
          }}
          aria-describedby={errors[id as keyof FormErrors] ? `${id}-error` : undefined}
          aria-invalid={errors[id as keyof FormErrors] ? 'true' : 'false'}
          disabled={isLoading}
          required
        />
      </div>
      {errors[id as keyof FormErrors] && (
        <div id={`${id}-error`} className="mt-2 text-sm text-red-600 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <span>{errors[id as keyof FormErrors]}</span>
        </div>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="card-enhanced animate-fadeIn" aria-label="Lease extension calculator form">
      <div className="mb-8 text-center">
        <div className="bg-blue-100 p-3 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
          <Home className="w-8 h-8 text-[#1d70b8]" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Calculate your lease extension cost</h2>
        <p className="text-base text-gray-600">
          Enter your lease details below to get an estimated cost for extending your lease.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          {renderField('postcode', 'Property postcode', 'text', 'SW1A 1AA')}
          {renderField('leaseStartDate', 'Lease start date', 'date', '')}
          {renderField('leaseTerm', 'Original lease term (years)', 'number', '99')}
        </div>
        <div>
          {renderField('propertyValue', 'Current property value (£)', 'number', '250000', <PoundSterling className="w-4 h-4 text-gray-500" />)}
          {renderField('groundRent', 'Annual ground rent (£)', 'number', '250', <PoundSterling className="w-4 h-4 text-gray-500" />)}
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          className="govuk-button w-full flex items-center justify-center gap-2"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Calculating...
            </>
          ) : (
            'Calculate extension cost'
          )}
        </button>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl text-sm border border-blue-100">
        <p className="font-semibold mb-2 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-blue-600" />
          Need help with your inputs?
        </p>
        <p className="text-gray-700">
          Our calculator uses industry-standard methods to provide accurate estimates. For complex situations, 
          we recommend consulting with a qualified surveyor.
        </p>
      </div>
    </form>
  );
}