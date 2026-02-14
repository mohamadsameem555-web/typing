
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-slate-800 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Professional Typing & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Translation</span> Services
          </h1>
          <p className="text-xl text-slate-400 mb-10 leading-relaxed">
            Fast, accurate, and reliable English to Tamil translation. We handle everything from simple documents to complex academic typing needs. Experience excellence in A-Z typing services.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-900/40">
              Start Your Project
            </a>
            <a href="#services" className="px-8 py-4 bg-slate-800 text-white rounded-xl font-bold text-lg hover:bg-slate-700 transition-all border border-slate-700">
              View All Services
            </a>
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-slate-800">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">100%</div>
              <div className="text-sm text-slate-500">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">24h</div>
              <div className="text-sm text-slate-500">Fast Turnaround</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">Eng/Tam</div>
              <div className="text-sm text-slate-500">Bi-lingual Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">5k+</div>
              <div className="text-sm text-slate-500">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
