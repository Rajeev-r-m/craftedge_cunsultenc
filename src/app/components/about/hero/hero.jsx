import React from 'react';

const Hero = () => {
    return (
        <section className='relative w-full h-[70vh] lg:h-screen overflow-hidden bg-slate-900'>
            
            <img 
                className='absolute inset-0 w-full h-full object-cover opacity-70 ' 
                src="https://raw.githubusercontent.com/Rajeev-r-m/Tevquest/refs/heads/main/Hero.jpeg" 
                alt="CraftEdge Talent Architecture" 
            />

            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/40 to-slate-950/90 lg:bg-gradient-to-r lg:from-slate-900/90 lg:via-slate-900/40 lg:to-transparent z-10" />

            <div className='relative z-20 flex flex-col justify-center h-full max-w-5xl px-6 lg:ml-20 
                            animate-in fade-in slide-in-from-left-12 duration-1000 ease-out'>
                
                <h1 className='p-5 lg:p-8 rounded-2xl backdrop-blur-md bg-black/40 border-l-4 border-blue-500
                               text-3xl sm:text-4xl lg:text-7xl font-black text-white leading-[1.2] lg:leading-[1.1] tracking-tight drop-shadow-2xl'>
                    Bridging the Gap <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 animate-pulse">
                        Between Emerging Potential
                    </span> <br />
                    and Corporate Excellence
                </h1>
                
                <p className="mt-4 lg:mt-6 text-slate-200 text-base lg:text-xl font-medium max-w-2xl lg:ml-8 opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-forwards">
                    Optimizing workforce precision through flexible hiring architectures.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mt-6 lg:mt-10 lg:ml-8 opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700 fill-mode-forwards">
                    <button className="px-6 py-3 lg:px-8 lg:py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-500 hover:-translate-y-1 transition-all shadow-lg text-center">
                        Deploy Talent
                    </button>
                    <button className="px-6 py-3 lg:px-8 lg:py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-lg hover:bg-white/20 hover:-translate-y-1 transition-all text-center">
                        Our Ecosystem
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Hero;
