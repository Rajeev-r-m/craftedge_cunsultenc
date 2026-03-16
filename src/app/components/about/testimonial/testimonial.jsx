import React from 'react';

const Testimonial = () => {
  const achievements = [
    { label: "Onboarding Lag", value: "Zero", sub: "Day 1 Productivity" },
    { label: "Resource Pool", value: "1,000+", sub: "Pan-India Reach" },
    { label: "Tech Ready", value: "2026", sub: "Future-Proof Skills" }
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#002147_1px,transparent_1px)] [background-size:30px_30px]" />

      <div className="container relative z-10 mx-auto px-6 lg:px-20">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          
          <div className="w-full lg:w-1/3">
            <h2 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#FF4F00]">
              The CraftEdge Advantage
            </h2>
            <h3 className="mb-10 text-4xl font-black leading-tight text-[#002147]">
              Real Impact. <br />
              <span className="font-medium italic text-[#0070C0]">Architected Precision.</span>
            </h3>
            
            <div className="space-y-8">
              {achievements.map((stat, i) => (
                <div key={i} className="group border-l-4 border-[#0070C0] pl-6 transition-all duration-300 hover:border-[#FF4F00]">
                  <div className="text-3xl font-black text-[#002147] transition-colors duration-300 group-hover:text-[#FF4F00]">
                    {stat.value}
                  </div>
                  <div className="text-sm font-bold uppercase tracking-tighter text-[#0070C0]">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="group relative overflow-hidden rounded-[2rem] bg-[#002147] p-8 text-white shadow-2xl transition-all duration-500 hover:-translate-y-2 md:rounded-[3rem] md:p-12">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#FF4F00]/10 blur-3xl transition-all duration-700 group-hover:bg-[#FF4F00]/20" />
              
              <div className="relative z-10">
                <span className="mb-8 block font-serif text-6xl italic leading-none text-[#FF4F00] opacity-50">"</span>
                
                <p className="mb-10 text-xl font-medium leading-relaxed text-slate-200 md:text-3xl">
                  While traditional recruitment forced us to bear the cost of training, the 
                  <span className="mx-2 font-black text-white underline decoration-[#FF4F00] decoration-4 underline-offset-8">
                    CraftEdge Method
                  </span> 
                  delivered industrial execution from Day 1.
                </p>
                
                <div className="flex items-center gap-6 border-t border-white/10 pt-10">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#0070C0] text-xl font-black shadow-lg transition-colors duration-300 group-hover:bg-[#FF4F00]">
                    CT
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">Corporate Talent Partner</h4>
                    <p className="mt-1 text-xs font-medium uppercase tracking-widest text-[#0070C0] transition-colors duration-300 group-hover:text-[#FF4F00]">
                      Tech-First Global Enterprise
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
