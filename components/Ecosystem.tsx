import React from 'react';

const EcosystemStep = ({ icon, text }: { icon: string; text: string }) => (
    <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl text-center flex-1">
        <p className="text-3xl mb-2">{icon}</p>
        <p className="text-white font-medium">{text}</p>
    </div>
);

const Ecosystem: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-3xl p-12 sm:p-16 text-center shadow-2xl bg-gradient-to-br from-brand-blue to-cyan-500">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">The Complete Ecosystem</h2>
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <EcosystemStep icon="👨‍⚕️" text="Doctor prompts test" />
                        <EcosystemStep icon="🔔" text="Patient gets notification" />
                        <EcosystemStep icon="✅" text="Lab confirms & collects" />
                        <EcosystemStep icon="📈" text="Results integrated live" />
                    </div>
                    <p className="mt-10 text-lg text-blue-100">
                        No handoffs, no delays, no missing data. Just continuous, intelligent kidney care.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Ecosystem;