import React from 'react';
import { CheckIcon } from './Icons.tsx';

const StakeholderCard = ({ icon, title, subtitle, benefits, bgColor, iconColor }: { icon: string; title: string; subtitle: string; benefits: string[]; bgColor: string; iconColor: string; }) => (
    <div className={`p-8 rounded-2xl ${bgColor} border border-gray-200/50 shadow-lg`}>
        <div className={`w-14 h-14 rounded-full flex items-center justify-center ${iconColor} mb-6`}>
            <span className="text-3xl">{icon}</span>
        </div>
        <h3 className="text-2xl font-bold text-brand-gray-dark">{title}</h3>
        <p className="mt-2 text-brand-gray">{subtitle}</p>
        <ul className="mt-6 space-y-3">
            {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start">
                    <CheckIcon className="w-5 h-5 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                </li>
            ))}
        </ul>
    </div>
);

const Stakeholders: React.FC = () => {
    const patientBenefits = [
        "Upload or receive reports automatically from labs.",
        "Get notified when your doctor orders a new test.",
        "Understand progress in visual trends.",
        "Receive at-home creatinine readings with our upcoming device."
    ];
    const doctorBenefits = [
        "Centralized dashboards with lab data, vitals, and summaries.",
        "Directly trigger lab diagnostics for patients.",
        "Monitor adherence and alerts without added workload.",
        "Reduce missed interventions and enhance patient compliance."
    ];
    const labBenefits = [
        "Receive direct test orders from nephrologists via BeanHealth.",
        "Offer home-sample pickup linked to patient records.",
        "Eliminate manual paperwork — reports sync automatically.",
        "Expand service offerings with digital integration."
    ];
  return (
    <section id="stakeholders" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-gray-dark">
            Built for Every Stakeholder
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <StakeholderCard 
                icon="👤"
                title="For Patients"
                subtitle="Your kidney health — simplified, connected, and monitored."
                benefits={patientBenefits}
                bgColor="bg-blue-50"
                iconColor="bg-blue-200"
            />
            <StakeholderCard 
                icon="👨‍⚕️"
                title="For Doctors"
                subtitle="Clinical clarity and command in one platform"
                benefits={doctorBenefits}
                bgColor="bg-green-50"
                iconColor="bg-green-200"
            />
            <StakeholderCard 
                icon="🧪"
                title="For Labs"
                subtitle="Become part of the integrated care network"
                benefits={labBenefits}
                bgColor="bg-purple-50"
                iconColor="bg-purple-200"
            />
        </div>
      </div>
    </section>
  );
};

export default Stakeholders;