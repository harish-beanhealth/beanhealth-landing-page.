import React from 'react';

const SolutionCard = ({ icon, title, text, iconBgColor }: { icon: React.ReactNode; title: string; text: string; iconBgColor: string; }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${iconBgColor}`}>
            {icon}
        </div>
        <h3 className="mt-6 text-xl font-bold text-brand-gray-dark">{title}</h3>
        <p className="mt-2 text-brand-gray">{text}</p>
    </div>
);

const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-green-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>;
const DoctorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const LabsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-purple-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>;
const IotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-teal-800" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;

const Solution: React.FC = () => {
  return (
    <section id="solution" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-gray-dark">
            One App That Completes the CKD Care Loop
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-gray">
            BeanHealth bridges every gap in the CKD journey with unified data, automated workflows, and real-time monitoring.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <SolutionCard 
                icon={<UploadIcon />}
                title="Patients Upload & Track"
                text="Upload or receive reports automatically from labs. Get notified when your doctor orders a new test."
                iconBgColor="bg-green-100"
            />
            <SolutionCard 
                icon={<DoctorIcon />}
                title="Doctors Monitor & Command"
                text="Centralized dashboards with lab data, vitals, and summaries. Directly trigger lab diagnostics."
                iconBgColor="bg-blue-100"
            />
            <SolutionCard 
                icon={<LabsIcon />}
                title="Labs Integrate Seamlessly"
                text="Receive direct test orders from nephrologists. Eliminate manual paperwork — reports sync automatically."
                iconBgColor="bg-purple-100"
            />
            <SolutionCard 
                icon={<IotIcon />}
                title="IoT Monitors Continuously"
                text="Real-time creatinine readings at home. Automatic app sync with early-warning algorithms."
                iconBgColor="bg-teal-100"
            />
        </div>
      </div>
    </section>
  );
};

export default Solution;