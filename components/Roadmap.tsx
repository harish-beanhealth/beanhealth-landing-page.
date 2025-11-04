import React from 'react';

const Roadmap: React.FC = () => {
  const roadmapData = [
    { phase: "Phase 1", focus: "App MVP + Doctor-Patient Pilot", deliverables: "Clinical validation with nephrologists" },
    { phase: "Phase 2", focus: "Diagnostic Lab Integration", deliverables: "Pilot with select lab partners" },
    { phase: "Phase 3", focus: "IoT Creatinine Monitor", deliverables: "Prototype & clinical validation" },
    { phase: "Phase 4", focus: "Predictive Analytics", deliverables: "AI-driven early CKD progression detection" },
  ];

  return (
    <section id="roadmap" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-gray-dark">
            Roadmap
          </h2>
        </div>
        <div className="mt-12 max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="hidden sm:grid grid-cols-3 gap-4 p-4 bg-gray-100 font-bold text-brand-gray-dark">
            <div>Phase</div>
            <div>Focus</div>
            <div>Deliverables</div>
          </div>
          {roadmapData.map((item, index) => (
            <div
              key={item.phase}
              className={`grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 ${index < roadmapData.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <div className="font-bold text-brand-blue">
                <span className="sm:hidden text-gray-500 font-normal">Phase: </span>{item.phase}
              </div>
              <div className="text-gray-800">
                <span className="sm:hidden text-gray-500 font-normal">Focus: </span>{item.focus}
              </div>
              <div className="text-brand-gray">
                <span className="sm:hidden text-gray-500 font-normal">Deliverables: </span>{item.deliverables}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;