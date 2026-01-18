import React from 'react';
import OfferingCard from './OfferingCard';
import {
  DevIcon,
  ITConsultingIcon,
  DigitalTransformIcon,
  DataIcon,
  CloudSolutionsIcon,
  NetworkingIcon,
  SecurityIcon,
  EnterpriseAppIcon,
  AIIcon,
  InteligenceIcon,
} from './icons';

const offerings = [
  {
    title: 'Software Development',
    icon: <DevIcon />,
  },
  {
    title: 'IT Consulting',
    icon: <ITConsultingIcon />,
  },
  {
    title: 'Digital Transformation',
    icon: <DigitalTransformIcon />,
  },
  {
    title: 'Data Analytics',
    icon: <DataIcon />,
  },
  {
    title: 'Cloud Solutions',
    icon: <CloudSolutionsIcon />,
  },
  {
    title: 'Networking Systems',
    icon: <NetworkingIcon />,
  },
  {
    title: 'Cybersecurity',
    icon: <SecurityIcon />,
  },
  {
    title: 'IT Infrastructure',
    icon: <EnterpriseAppIcon />,
  },
  {
    title: 'Enterprise Applications',
    icon: <EnterpriseAppIcon />,
  },
  {
    title: 'Artificial Intelligence',
    icon: <AIIcon />,
  }
];

export default function OfferingsSection() {
  return (
    <section id="offerings" className="max-w-6xl mx-auto px-6 py-12 animate-on-view">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-slate-900">Our Offerings</h2>
        <p className="mt-3 text-slate-600 max-w-2xl mx-auto">A comprehensive suite of technology and AI solutions tailored to transform your business.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {offerings.map((offering, idx) => (
          <OfferingCard key={idx} title={offering.title} icon={offering.icon} />
        ))}
      </div>
    </section>
  );
}
