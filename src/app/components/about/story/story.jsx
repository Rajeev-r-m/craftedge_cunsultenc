import React from 'react';

const Story = () => {
  const ecosystem = [
    {
      id: "01",
      name: "Craftedge Academy",
      subtitle: "The Foundation",
      desc: "Engineering talent through intensive upskilling in high-demand technologies to eliminate onboarding lag.",
      icon: "🎓"
    },
    {
      id: "02",
      name: "Craftedge Projects",
      subtitle: "The Incubation",
      desc: "Real-world execution and industrial incubation through our Build-To-Hire capstone projects.",
      icon: "🏗️"
    },
    {
      id: "03",
      name: "Craftedge Consultancy",
      subtitle: "The Excellence",
      desc: "Strategic B2B bridging, delivering industry-ready talent for Day 1 Productivity.",
      icon: "🤝"
    }
  ];

  return (
    <section className="py-24 bg-[#f8fafc] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-20">
        
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[#FF4F00] font-bold tracking-[0.3em] uppercase text-xs mb-4">
              The Three-Pillar Ecosystem
            </h2>
            <h3 className="text-4xl md:text-6xl font-black text-[#002147] leading-none">
              Engineering <br />
              <span className="text-[#0070C0]">The Future.</span>
            </h3>
          </div>
          <p className="text-slate-500 text-lg lg:max-w-md border-l-4 border-[#0070C0] pl-8 pb-2">
            We don't just source talent; we architect it through a rigorous incubation process 
            ensuring Day 1 Productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-slate-200 rounded-[3rem] overflow-hidden shadow-2xl bg-white group">
          {ecosystem.map((pillar, index) => (
            <div
              key={pillar.id}
              className={`p-12 flex flex-col min-h-[450px] relative transition-all duration-500 hover:bg-[#FF4F00]/5 
              ${index !== 2 ? 'md:border-r border-slate-200' : ''}`}
            >
              <span className="text-8xl font-black text-slate-50 absolute top-10 right-10 group-hover:text-[#FF4F00]/10 transition-colors pointer-events-none select-none">
                {pillar.id}
              </span>

              <div className="text-4xl mb-8 transform hover:scale-110 transition-transform cursor-default">
                {pillar.icon}
              </div>
              
              <div className="mt-auto relative z-10">
                <h4 className="text-[#FF4F00] font-bold uppercase tracking-widest text-[10px] mb-2">
                  {pillar.subtitle}
                </h4>
                <h5 className="text-3xl font-black text-[#002147] mb-6 transition-transform duration-300 hover:translate-x-2">
                  {pillar.name}
                </h5>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {pillar.desc}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-2 bg-[#FF4F00] transition-all duration-700 hover:w-full" />
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
};

export default Story;
