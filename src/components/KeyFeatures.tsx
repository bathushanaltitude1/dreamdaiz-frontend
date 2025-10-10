import React from 'react';
import { Brain, Target, TrendingUp } from 'lucide-react';

const KeyFeatures = () => {
  return (
    <section id="key-features" className="py-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl animate-pulse" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.2), rgba(255,222,222,0.1))'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Core
            <span className="block bg-gradient-to-r from-[#FF0B55] via-[#CF0F47] to-[#FFDEDE] bg-clip-text text-transparent">
              Capabilities
            </span>
          </h2>
          <p className="text-xl text-[#FFDEDE] max-w-3xl mx-auto leading-relaxed">
            Powerful features for team optimization
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="group backdrop-blur-xl rounded-2xl p-6 border border-[#FF0B55]/30 transition-all duration-300 hover:transform hover:scale-105" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 group-hover:scale-110 transition-transform" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
              <Brain className="h-8 w-8 text-[#FF0B55]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">AI Pattern Recognition</h3>
            <p className="text-[#FFDEDE] leading-relaxed text-sm">
              Advanced ML algorithms identify team dynamics and predict collaboration windows.
            </p>
          </div>

          <div className="group backdrop-blur-xl rounded-2xl p-6 border border-[#CF0F47]/30 transition-all duration-300 hover:transform hover:scale-105" style={{background: 'linear-gradient(to bottom right, rgba(207,15,71,0.1), rgba(0,0,0,0.8))'}}>
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 group-hover:scale-110 transition-transform" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.2), rgba(255,222,222,0.1))'}}>
              <Target className="h-8 w-8 text-[#CF0F47]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Peak Performance Windows</h3>
            <p className="text-[#FFDEDE] leading-relaxed text-sm">
              Discover when your team is most creative and schedule critical work during peak hours.
            </p>
          </div>

          <div className="group backdrop-blur-xl rounded-2xl p-6 border border-[#FF0B55]/30 transition-all duration-300 hover:transform hover:scale-105" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 group-hover:scale-110 transition-transform" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
              <TrendingUp className="h-8 w-8 text-[#FF0B55]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Real-time Insights</h3>
            <p className="text-[#FFDEDE] leading-relaxed text-sm">
              Get instant feedback and recommendations to boost team creativity and output.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
