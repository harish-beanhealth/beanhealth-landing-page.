import React from 'react';
import { LinkedInIcon, MailIcon } from './Icons.tsx';

const FounderCard = ({
  image,
  name,
  title,
  description,
  gradient,
  linkedin,
  email
}: {
  image: string;
  name: string;
  title: string;
  description: string;
  gradient: string;
  linkedin: string;
  email: string;
}) => (
  <div className="bg-white rounded-3xl shadow-lg border border-gray-100 flex-1 min-w-[300px] max-w-lg overflow-hidden">
    <div className={`h-48 flex items-center justify-center ${gradient} p-8`}>
      <span className="text-8xl">{image}</span>
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-bold text-brand-gray-dark">{name}</h3>
      <p className="text-brand-green font-semibold mt-1">{title}</p>
      <p className="mt-4 text-brand-gray">{description}</p>
      <div className="mt-6 flex items-center space-x-4">
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-brand-gray-dark transition-colors p-3 bg-gray-100 rounded-lg">
          <LinkedInIcon className="w-5 h-5" />
        </a>
        <a href={`mailto:${email}`} className="text-gray-500 hover:text-brand-gray-dark transition-colors p-3 bg-gray-100 rounded-lg">
          <MailIcon className="w-5 h-5" />
        </a>
      </div>
    </div>
  </div>
);

const Founders: React.FC = () => {
  return (
    <section id="founders" className="py-20 md:py-28 bg-gray-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-brand-gray-dark">
            Meet Our Founders
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-gray">
            A unique combination of biotechnology expertise and clinical nephrology insight
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <FounderCard
            image="🧬"
            name="Harish S"
            title="Biotechnologist & Co-Founder"
            description="Leading the development of BeanHealth's core technology platform and IoT sensor integration. Brings deep expertise in biotech innovation and healthcare systems."
            gradient="bg-gradient-to-br from-green-50 to-cyan-50"
            linkedin="https://www.linkedin.com/in/harish-s-espresso"
            email="harish@beanhealth.in"
          />
          <FounderCard
            image="🧑‍⚕️"
            name="Dr. Ilangovan Verrappan"
            title="Chief Nephrologist & Co-Founder"
            description="Brings 15+ years of clinical nephrology experience and leads the medical strategy. Ensures BeanHealth meets the real needs of CKD patients and healthcare providers."
            gradient="bg-gradient-to-br from-cyan-50 to-blue-50"
            linkedin="https://www.linkedin.com/in/ilangovan-veerappan-a4398129/"
            email="ilangovan@beanhealth.com"
          />
        </div>
      </div>
    </section>
  );
};

export default Founders;