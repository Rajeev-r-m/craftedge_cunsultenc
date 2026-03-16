import React from 'react';

const JoinUs = () => {
  const pathways = [
    {
      title: "Corporate Partners",
      subtitle: "Optimize Your Workforce",
      desc: "Deploy pre-screened, industry-ready talent through our Scale Direct or EdgeForce pathways.",
      cta: "Become a Partner",
      primary: true
    },
    {
      title: "Emerging Talent",
      subtitle: "Engineer Your Career",
      desc: "Enter our 3-Pillar Ecosystem to bridge the gap between your potential and corporate excellence.",
      cta: "Join the Academy",
      primary: false
    }
  ];

  return (
    <section className="bg-slate-900 pt-24 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-20">

        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-[#FF4F00] font-bold tracking-[0.3em] uppercase text-xs mb-4">Start Your Journey</h2>
          <h3 className="text-4xl md:text-6xl font-black text-white leading-none">
            Ready to <span className="text-blue-400">Bridge the Gap?</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {pathways.map((path) => (
            <div
              key={path.title}
              className={`group p-10 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border transition-all duration-500 hover:-translate-y-3 ${
                path.primary
                ? 'bg-blue-600 border-blue-500 text-white shadow-2xl shadow-blue-900/20 hover:border-[#FF4F00]'
                : 'bg-white/5 border-white/10 text-white backdrop-blur-md hover:bg-white/10 hover:border-[#FF4F00]'
              }`}
            >
              <h4 className={`text-xs font-black uppercase tracking-widest mb-2 transition-colors duration-300 group-hover:text-[#FF4F00] ${
                path.primary ? 'text-blue-200' : 'text-blue-400'
              }`}>
                {path.subtitle}
              </h4>
              <h5 className="text-3xl font-black mb-6">{path.title}</h5>
              <p className={`mb-10 text-lg leading-relaxed transition-colors duration-300 ${
                path.primary ? 'text-blue-50' : 'text-slate-400 group-hover:text-slate-200'
              }`}>
                {path.desc}
              </p>
              <button className={`px-10 py-4 rounded-xl font-black transition-all active:scale-95 shadow-lg ${
                path.primary
                ? 'bg-white text-blue-600 hover:bg-[#FF4F00] hover:text-white'
                : 'bg-blue-600 text-white hover:bg-[#FF4F00]'
              }`}>
                {path.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JoinUs;
