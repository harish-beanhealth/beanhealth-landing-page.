import React from 'react';

const FeatureCard = ({ icon, title, text }: { icon: string; title: string; text: string; }) => (
    <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100">
        <div className="flex items-start">
            <span className="text-2xl mr-4">{icon}</span>
            <div>
                <h4 className="font-bold text-blue-900">{title}</h4>
                <p className="text-brand-gray mt-1 text-sm">{text}</p>
            </div>
        </div>
    </div>
);

const Hardware: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80; // h-20 = 5rem = 80px
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    
      window.scrollTo({
         top: offsetPosition,
         behavior: "smooth"
      });
    }
  };
  
  return (
    <section id="hardware" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-gray-dark">
            The Next Step: Home-Based Kidney Monitoring
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-gray">
            Our upcoming portable biosensor measures creatinine from a drop of blood and syncs automatically with the BeanHealth app. It enables home-based renal monitoring, real-time alerts, and remote doctor supervision — extending hospital-grade insight to every home.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FeatureCard icon="⚡️" title="AI-Calibrated Sensor" text="Reusable biosensor technology for a accurate creatinine measurement" />
            <FeatureCard icon="📡" title="Instant App Sync" text="Automatic wireless connection to BeanHealth platform" />
            <FeatureCard icon="💡" title="Early-Warning Algorithm" text="AI detects trend deviations before clinical manifestation" />
            <FeatureCard icon="💲" title="Low-Cost Design" text="Affordable for emerging markets and resource-limited settings" />
          </div>

          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl p-8 shadow-2xl text-white text-center w-full max-w-sm">
                <div className="text-6xl mb-4">💧</div>
                <h3 className="text-2xl font-bold">Portable Creatinine Monitor</h3>
                <p className="mt-2 text-blue-100">A drop of blood, real-time insights, continuous care</p>
                <div className="mt-6 bg-black/20 text-white text-xs font-bold py-1 px-3 rounded-full inline-block">
                    Coming 2025
                </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
            <a href="#cta" onClick={(e) => handleNavClick(e, '#cta')} className="inline-block px-8 py-4 bg-brand-blue text-white font-semibold rounded-lg shadow-md hover:bg-opacity-90 transition">
                Pre-Order Device
            </a>
        </div>
      </div>
    </section>
  );
};

export default Hardware;