import React from 'react';
import { SITE_CONFIG } from '../../config/siteContent';
import { SectionHeader } from '../common/SectionHeader';
import { ServiceCard } from './ServiceCard';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="relative bg-[#0A0A0A] py-24 sm:py-32 overflow-hidden"
      aria-label="Counseling Pathways & Services"
    >
      {/* Background Ambience */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#183D2B]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <SectionHeader
          eyebrow="COUNSELING PATHWAYS"
          heading="Three Levels of Connection"
          supportingText="Whether you are seeking personal clarity, strengthening an intimate partnership, or discovering solidarity in a group, our practice offers dedicated virtual spaces for your healing."
          alignment="center"
        />

        {/* 3-Column Services Grid (One Row on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SITE_CONFIG.services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
