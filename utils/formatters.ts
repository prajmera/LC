export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPostcode = (postcode: string): string => {
  return postcode.toUpperCase().replace(/\s+/g, ' ').trim();
};

export const validatePostcode = (postcode: string): boolean => {
  const postcodeRegex = /^[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}$/i;
  return postcodeRegex.test(postcode.trim());
};

export const validateDate = (dateString: string): boolean => {
  const date = new Date(dateString);
  const now = new Date();
  return !isNaN(date.getTime()) && date < now;
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
};
