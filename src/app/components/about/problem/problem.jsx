import React from 'react';

const Problem = () => {
  const problems = [
    {
      title: "The Onboarding Lag",
      desc: "Traditional hiring forces a 3–6 month learning curve where you pay for zero productivity.",
      icon: "✕",
    },
    {
      title: "High Training Costs",
      desc: "Companies bear the financial burden of upskilling talent on the job.",
      icon: "✕",
    },
    {
      title: "Skill Mismatch",
      desc: "Resources often lack the 'Industrial Execution' needed for Day 1 projects.",
      icon: "✕",
    }
  ];

  const solutions = [
    {
      title: "Zero Learning Curve",
      desc: "Talent is pre-engineered for your specific tech stack before they arrive.",
      icon: "✓",
    },
    {
      title: "Day 1 Productivity",
      desc: "Our incubation method ensures industrial-ready execution from the first hour.",
      icon: "✓",
    },
    {
      title: "Risk Elimination",
      desc: "A 'try-before-you-buy' 6-week evaluation on real-world projects.",
      icon: "✓",
    }
  ];

  return (
    <section className="relative py-24 bg-[#0a0f1a] text-white overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
        
        <div className="max-w-3xl mb-16">
          <h2 className="text-blue-500 font-bold tracking-[0.2em] uppercase text-xs mb-4">The Industry Gap</h2>
          <h3 className="text-4xl md:text-5xl font-black leading-tight text-white">
            Traditional Hiring is <span className="text-slate-500 italic">Broken.</span>
          </h3>
          <p className="mt-6 text-slate-400 text-lg leading-relaxed max-w-2xl">
            We solve the <span className="text-white font-bold">"Onboarding Lag"</span> by engineering talent through a rigorous incubation process.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          <div className="group relative p-10 rounded-[2.5rem] bg-slate-900/40 border border-red-500/10 backdrop-blur-md transition-all duration-500 hover:bg-red-500/5 hover:border-red-500/30 hover:-translate-y-2">
             <div className="absolute -top-3 left-10 bg-red-500 text-[10px] font-black uppercase px-4 py-1 rounded-full tracking-widest shadow-lg">
               The Traditional Way
             </div>
             <h4 className="text-2xl font-bold mb-10 text-red-400">The Problem</h4>
             
             <ul className="space-y-8">
               {problems.map((item, i) => (
                 <li key={i} className="flex items-start gap-5">
                   <span className="text-red-500 font-black text-xl leading-none mt-1">{item.icon}</span>
                   <div>
                     <strong className="text-slate-100 block mb-1">{item.title}</strong>
                     <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">{item.desc}</p>
                   </div>
                 </li>
               ))}
             </ul>
          </div>

          <div className="group relative p-10 rounded-[2.5rem] bg-gradient-to-br from-blue-900/20 to-slate-900/40 border border-blue-500/20 backdrop-blur-xl transition-all duration-500 hover:border-blue-400/50 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(37,99,235,0.15)]">
             <div className="absolute -top-3 left-10 bg-blue-600 text-[10px] font-black uppercase px-4 py-1 rounded-full tracking-widest shadow-lg shadow-blue-900/40">
               The CraftEdge Method
             </div>
             <h4 className="text-2xl font-bold mb-10 text-blue-400">The Solution</h4>
             
             <ul className="space-y-8">
               {solutions.map((item, i) => (
                 <li key={i} className="flex items-start gap-5">
                   <div className="w-6 h-6 rounded-full border border-blue-500/40 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                     <span className="text-white font-black text-xs">{item.icon}</span>
                   </div>
                   <div>
                     <strong className="text-blue-50 block mb-1">{item.title}</strong>
                     <p className="text-slate-300 text-sm leading-relaxed group-hover:text-white transition-colors">{item.desc}</p>
                   </div>
                 </li>
               ))}
             </ul>

             <div className="absolute bottom-0 left-0 w-0 h-1" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Problem;
