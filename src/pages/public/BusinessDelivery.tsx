import React from 'react';
import { RequestField, RequestFormPage } from '../../components/forms/RequestFormPage';
import { MAURITIUS_REGIONS } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const FIELDS: RequestField[] = [
  { name: 'company', label: 'Company name', required: true, autoComplete: 'organization' },
  { name: 'fullName', label: 'Contact person', required: true, autoComplete: 'name' },
  {
    name: 'phone',
    label: 'Phone / WhatsApp',
    type: 'tel',
    required: true,
    autoComplete: 'tel',
    placeholder: '+230 5...',
  },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  {
    name: 'products',
    label: 'What products do you need delivered?',
    required: true,
    placeholder: 'e.g. clothing, cosmetics, electronics',
    wide: true,
  },
  {
    name: 'volume',
    label: 'Deliveries per week',
    type: 'select',
    required: true,
    options: ['1 – 10', '11 – 50', '51 – 200', 'More than 200', 'Not sure yet'],
  },
  {
    name: 'region',
    label: 'Where are you based?',
    type: 'select',
    required: true,
    options: MAURITIUS_REGIONS,
  },
  {
    name: 'notes',
    label: 'Anything else we should know?',
    type: 'textarea',
    wide: true,
    placeholder: 'Delivery areas, special handling, when you would like to start...',
  },
];

export default function BusinessDelivery() {
  useDocumentTitle(
    'Delivery for Businesses – RABEE',
    'Local companies in Mauritius: ask RABEE to deliver your products to your customers.'
  );

  return (
    <RequestFormPage
      kicker="RABEE for business"
      title="Let RABEE deliver your products."
      intro="For local companies that need their products delivered across Mauritius. Tell us about your business and we will contact you to discuss it."
      formTitle="About your business"
      submitLabel="Send request"
      subject="Business Delivery Request"
      fields={FIELDS}
    />
  );
}
