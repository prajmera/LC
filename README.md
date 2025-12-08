# Leasehold Advisory Service

A digital service prototype for calculating lease extension costs and checking lease lengths, built to meet Government Service Standard requirements.

## Features

- **Lease Extension Calculator**: Estimates the cost of extending a lease based on property details
- **Lease Length Checker**: Determines how many years remain on a lease
- **API Endpoints**: RESTful API for integration with other services
- **Embeddable Widget**: White-label version for third-party websites
- **Analytics Dashboard**: Usage metrics and insights
- **Future Enhancements**: Planned features roadmap

## Security

This service follows Secure by Design principles and implements multiple security measures:

### Security Standards
- **OWASP ASVS Level 2** compliance
- **TLS 1.3** encryption for all connections
- **Content Security Policy** headers to prevent XSS attacks
- **Input validation** and sanitization on all user inputs
- **Rate limiting** to prevent abuse
- **Secure session management**

### Data Protection
- **GDPR compliant** data handling
- **Minimal data collection** - only essential information stored
- **Encrypted storage** for sensitive data
- **Regular security audits** and penetration testing

### Access Controls
- **Role-based access control** for administrative functions
- **Multi-factor authentication** for admin users
- **Audit logging** for all system activities
- **Principle of least privilege** applied throughout

## Accessibility

The service meets **WCAG 2.2 Level AA** standards with features including:
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode
- Resizable text
- Colorblind-friendly design

## Technology Stack

- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS following GOV.UK Design System
- **Build Tool**: Vite
- **Icons**: Lucide React
- **State Management**: React Hooks
- **API**: RESTful endpoints with JSON responses

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## API Documentation

### Lease Quote Endpoint
```
POST /api/leasequote
```

Request Body:
```json
{
  "postcode": "SW1A 1AA",
  "leaseStartDate": "1995-01-01",
  "leaseTerm": 99,
  "propertyValue": 300000,
  "groundRent": 250
}
```

Response:
```json
{
  "success": true,
  "data": {
    "leaseDetails": { /* input data */ },
    "calculation": {
      "yearsRemaining": 74,
      "monthsRemaining": 8,
      "extensionPremium": 28500,
      "marriageValue": 45000,
      "freeholdValue": 6000,
      "leaseExtensionTerm": 90,
      "urgencyLevel": "urgent",
      "recommendations": [ /* array of recommendations */ ]
    },
    "calculatedAt": "2024-06-15T10:30:00Z",
    "reference": "LAS-X6T9N2PQ"
  }
}
```

## Embedding the Calculator

To embed the calculator on your website, use the following iframe code:

```html
<iframe
  src="YOUR_DOMAIN/embed"
  width="100%"
  height="800"
  frameborder="0"
  title="Lease Extension Calculator"
  aria-label="Lease Extension Calculator"
  style="border: 1px solid #b1b4b6; border-radius: 4px;">
</iframe>
```

White-label options are available for custom branding.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For support or questions, please contact the development team.