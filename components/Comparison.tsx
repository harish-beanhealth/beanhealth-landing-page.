import React from 'react';
import { CheckIcon, CrossIcon } from './Icons.tsx';

const Comparison: React.FC = () => {
    const features = [
        "Video consultations", "Doctor-patient messaging", "Centralized lab data",
        "Automated test ordering", "Real-time trend tracking", "IoT device integration",
        "Lab workflow automation", "Predictive alerts", "Continuous monitoring"
    ];
    const beanHealthFeatures = new Set(features);
    const telemedicineFeatures = new Set(["Video consultations", "Doctor-patient messaging"]);

  return (
    <section className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-gray-dark">
            We're Not Another Telemedicine App
          </h2>
          <p className="mt-4 text-xl md:text-2xl text-brand-gray">
            Telemedicine connects conversations. We connect care.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto bg-orange-50 border border-orange-200/50 rounded-2xl p-8 text-center">
          <p className="text-lg text-orange-800">
            Typical telemedicine ends after a video call. <span className="font-bold text-blue-800">BeanHealth continues — tracking trends, managing diagnostics, and alerting both sides when intervention is needed.</span> It’s not a marketplace — it’s an intelligent ecosystem that keeps doctor, patient, and diagnostics in one clinical loop.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-3 p-4 bg-gray-50 font-bold text-brand-gray-dark">
                <div>Feature</div>
                <div className="text-center">Typical Telemedicine</div>
                <div className="text-center">BeanHealth Ecosystem</div>
            </div>
            {features.map((feature, index) => (
                <div key={feature} className={`grid grid-cols-3 p-4 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                    <div className="font-medium text-gray-700">{feature}</div>
                    <div className="flex justify-center items-center">
                        {telemedicineFeatures.has(feature) 
                            ? <CheckIcon className="w-6 h-6 text-blue-500" />
                            : <CrossIcon className="w-6 h-6 text-red-400" />
                        }
                    </div>
                    <div className="flex justify-center items-center">
                        {beanHealthFeatures.has(feature)
                            ? <CheckIcon className="w-6 h-6 text-blue-500" />
                            : <CrossIcon className="w-6 h-6 text-red-400" />
                        }
                    </div>
                </div>
            ))}
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-lg">
                <h3 className="text-xl font-bold text-brand-gray-dark mb-4">Where Telemedicine Stops</h3>
                <ul className="space-y-3">
                    <li className="flex items-center text-gray-600"><CrossIcon className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" /> After the consultation ends</li>
                    <li className="flex items-center text-gray-600"><CrossIcon className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" /> No structured follow-up</li>
                    <li className="flex items-center text-gray-600"><CrossIcon className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" /> Disconnected diagnostic workflow</li>
                    <li className="flex items-center text-gray-600"><CrossIcon className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" /> Manual data entry and tracking</li>
                </ul>
            </div>
            <div className="bg-blue-50 p-8 rounded-2xl border border-blue-200 shadow-lg">
                <h3 className="text-xl font-bold text-blue-900 mb-4">Where BeanHealth Continues</h3>
                <ul className="space-y-3">
                    <li className="flex items-center text-blue-800"><CheckIcon className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" /> Continuous ecosystem operation</li>
                    <li className="flex items-center text-blue-800"><CheckIcon className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" /> Automated test workflows</li>
                    <li className="flex items-center text-blue-800"><CheckIcon className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" /> Real-time data synchronization</li>
                    <li className="flex items-center text-blue-800"><CheckIcon className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" /> Predictive alerts and insights</li>
                </ul>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Comparison;