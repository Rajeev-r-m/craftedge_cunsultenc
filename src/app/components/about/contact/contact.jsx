import React from 'react';

const Contact = () => {
  return (
    <section className="relative py-24 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:30px_30px]" />

      <div className="container mx-auto px-6 lg:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">

          <div className="lg:w-1/2">
            <h2 className="text-blue-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">Final Architecture</h2>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-8">
              Let’s Engineer Your <br />
              <span className="text-blue-600">Workforce Precision.</span>
            </h3>

            <p className="text-slate-500 text-lg mb-12 max-w-md">
              Whether you are a corporate partner looking to scale or a talent seeking incubation, our bridge is open for you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
                <span className="text-2xl block mb-4">📧</span>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-2">Write to us</h4>
                <a href="mailto:connect@craftedgeconsulting.com" className="text-slate-900 font-bold hover:text-blue-600 transition-colors">
                  connect@craftedge <br /> consulting.com
                </a>
              </div>

              <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
                <span className="text-2xl block mb-4">📞</span>
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-2">Speak to us</h4>
                <a href="tel:+918076129694" className="text-slate-900 font-bold hover:text-blue-600 transition-colors">
                  +91-8076129694
                </a>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 p-10 md:p-12 rounded-[2.5rem] md:rounded-[3rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />

            <form className="relative z-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-blue-400 pl-1">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-blue-400 pl-1">Organization</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600" placeholder="Company Name" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-blue-400 pl-1">Interest Area</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all text-slate-400">
                  <option>Scale Direct (Direct Hiring)</option>
                  <option>EdgeForce (Talent Engg)</option>
                  <option>Build-To-Hire (PPO Path)</option>
                  <option>CraftEdge Academy Enrollment</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-blue-400 pl-1">Requirement Details</label>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600" placeholder="Briefly describe your hiring or talent needs..."></textarea>
              </div>

              <button className="w-full py-5 bg-blue-600 text-white font-black uppercase tracking-[0.2em] rounded-xl hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all active:scale-[0.98]">
                Submit Architecture
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
