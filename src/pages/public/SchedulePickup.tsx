import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { RequestField, RequestFormPage } from '../../components/forms/RequestFormPage';
import { MAURITIUS_REGIONS } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

/** Today's date in Mauritius as YYYY-MM-DD, whatever the visitor's own time zone. */
function todayInMauritius(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Indian/Mauritius',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export default function SchedulePickup() {
  useDocumentTitle(
    'Schedule a Package Pickup – RABEE',
    'Request a one-time or regular parcel pickup from your home or business anywhere in Mauritius.'
  );
  const [searchParams] = useSearchParams();

  const fields: RequestField[] = [
    { name: 'fullName', label: 'Full name', required: true, autoComplete: 'name' },
    {
      name: 'phone',
      label: 'Phone / WhatsApp',
      type: 'tel',
      required: true,
      autoComplete: 'tel',
      placeholder: '+230 5...',
    },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', wide: true },
    {
      name: 'pickupAddress',
      label: 'Pickup address',
      required: true,
      autoComplete: 'street-address',
      placeholder: 'Street, town',
    },
    {
      name: 'pickupRegion',
      label: 'Pickup region',
      type: 'select',
      required: true,
      options: MAURITIUS_REGIONS,
    },
    {
      name: 'deliveryAddress',
      label: 'Delivery address',
      required: true,
      placeholder: 'Street, town',
      wide: true,
    },
    {
      name: 'pickupDate',
      label: 'Preferred pickup date',
      type: 'date',
      required: true,
      min: todayInMauritius(),
    },
    {
      name: 'pickupTime',
      label: 'Preferred time',
      type: 'select',
      required: true,
      options: ['Any time', 'Morning', 'Afternoon', 'Evening'],
    },
    {
      name: 'frequency',
      label: 'How often?',
      type: 'select',
      required: true,
      options: ['One-time pickup', 'Every day', 'Every week', 'Other (explain below)'],
    },
    { name: 'parcelCount', label: 'Number of parcels', type: 'number', required: true, min: '1' },
    {
      name: 'notes',
      label: 'Parcel details',
      type: 'textarea',
      wide: true,
      placeholder: 'Size, weight, fragile items, directions...',
    },
  ];

  return (
    <RequestFormPage
      kicker="Package pickup"
      title="Schedule a package pickup."
      intro="Tell us where to collect and where to deliver. The RABEE team will contact you to confirm the pickup."
      formTitle="Pickup details"
      submitLabel="Request pickup"
      subject="Pickup Request"
      fields={fields}
      defaultValues={{ deliveryAddress: (searchParams.get('to') ?? '').slice(0, 120) }}
    />
  );
}
