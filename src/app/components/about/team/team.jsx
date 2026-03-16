import React from 'react';

const Team = () => {
  const leaders = [
    { name: "Pankaj Sir", role: "Founding Partner", specialty: "Strategic Architecture" },
    { name: "Brijesh Sir", role: "Founding Partner", specialty: "Workforce Engineering" },
    { name: "Amit Sir", role: "Founding Partner", specialty: "Corporate Excellence" }
  ];

  return (
    <section className="py-24 bg-[#f8fafc] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-20">
        
        <div className="max-w-3xl mb-16">
          <h2 className="text-[#FF4F00] font-bold tracking-[0.2em] uppercase text-xs mb-4">
            From The Founder’s Desk
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#002147] leading-tight">
            The Architects of <br />
            <span className="text-[#0070C0]">Talent Precision.</span>
          </h3>
          <p className="mt-6 text-slate-500 text-lg border-l-4 border-[#0070C0] pl-6 italic">
            "Bridging the gap between emerging potential and corporate excellence requires not just a bridge, but an entire ecosystem."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={leader.name}
              className="group bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-xl relative overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:border-[#FF4F00]/30"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF4F00]/5 rounded-bl-full -z-10 group-hover:bg-[#FF4F00] transition-all duration-700 opacity-20 group-hover:opacity-10"></div>

              <div className="w-24 h-24 rounded-2xl bg-[#002147] mb-8 flex items-center justify-center text-[#0070C0] text-3xl font-black shadow-lg overflow-hidden border-2 border-slate-100 group-hover:border-[#FF4F00] transition-all duration-300">
                 {leader.name.charAt(0)}
              </div>

              <h4 className="text-2xl font-black text-[#002147] mb-2 group-hover:text-[#FF4F00] transition-colors">
                {leader.name}
              </h4>
              <p className="text-[#0070C0] font-bold uppercase tracking-widest text-xs mb-6">
                {leader.role}
              </p>
              
              <div className="pt-6 border-t border-slate-100 flex flex-col gap-3">
                <span className="text-slate-400 text-sm font-medium">Core Focus:</span>
                <span className="text-[#002147] font-bold text-sm tracking-tight bg-slate-50 px-4 py-2 rounded-lg w-fit group-hover:bg-[#002147] group-hover:text-white transition-all duration-300">
                    {leader.specialty}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-1.5 bg-[#FF4F00] transition-all duration-700 group-hover:w-full" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;
