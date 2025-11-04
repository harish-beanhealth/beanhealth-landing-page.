import React from 'react';

const ProblemCard = ({ icon, title, description, color }: { icon: string; title: string; description: string; color: string }) => (
    <div className="flex flex-col items-center text-center">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center ${color}`}>
            <span className="text-3xl">{icon}</span>
        </div>
        <h3 className="mt-4 font-bold text-lg text-brand-gray-dark">{title}</h3>
        <p className="text-sm text-brand-gray">{description}</p>
    </div>
);


const ProblemPill = ({ title, description }: { title: string; description: string; }) => (
    <div className="bg-red-50 p-6 rounded-xl border border-red-100 w-full">
        <h4 className="font-bold text-red-800">{title}</h4>
        <p className="text-red-600 mt-1">{description}</p>
    </div>
);

const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-gray-dark">
            CKD Care Isn't Broken by Science
          </h2>
          <p className="mt-4 text-xl md:text-2xl font-medium text-brand-blue">
            It's Broken by Fragmentation
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto bg-orange-50 border border-orange-200/50 rounded-2xl p-8 text-center">
          <p className="text-lg text-orange-800">
            Every CKD patient lives between silos — lab reports scattered, follow-ups forgotten, and vital trends buried in WhatsApp chats. Doctors prescribe tests that patients forget to take; labs work in isolation; critical warnings get missed until hospitalization.
          </p>
        </div>

        <div className="mt-20 max-w-5xl mx-auto">
            <div className="relative flex items-center justify-between">
                <div className="absolute top-10 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
                <div className="absolute top-10 left-0 w-full h-0.5 bg-red-400 -z-10 animate-pulse"></div>

                <ProblemCard icon="📝" title="Prescription" description="Doctor prescribes test" color="bg-orange-100" />
                <ProblemCard icon="❌" title="Disconnect" description="No automated follow-up" color="bg-red-100" />
                <ProblemCard icon="📉" title="Deterioration" description="Missed warning signs" color="bg-blue-100" />
                <ProblemCard icon="🏥" title="Hospitalization" description="Crisis intervention too late" color="bg-gray-200" />
            </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <ProblemPill title="Lab Reports Scattered" description="No centralized record of patient diagnostics" />
            <ProblemPill title="Follow-ups Forgotten" description="Manual reminders miss most patients" />
            <ProblemPill title="Vital Trends Buried" description="Critical patterns hidden in unstructured data" />
        </div>

      </div>
    </section>
  );
};

export default Problem;