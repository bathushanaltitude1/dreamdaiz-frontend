import React from 'react';
import { Brain, Zap, Eye, Cpu } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: 'Neural Pattern Recognition',
      description: 'Algorithms decode your team\'s creative DNA, identifying patterns that predict breakthrough moments.',
      image: '/images/features.png',
      color: 'text-[#FF0B55]',
      bgColor: 'bg-[#FF0B55]/20',
      borderColor: 'border-[#FF0B55]/30',
      gradient: 'from-[#FF0B55]/20 to-[#CF0F47]/20'
    },
    {
      icon: Zap,
      title: 'Real-Time Flow Detection',
      description: 'Instantly identify when your team enters the coveted "flow state" and learn how to trigger it on demand.',
      image: '/images/features (1).png',
      color: 'text-[#CF0F47]',
      bgColor: 'bg-[#CF0F47]/20',
      borderColor: 'border-[#CF0F47]/30',
      gradient: 'from-[#CF0F47]/20 to-[#FF0B55]/20'
    },
    {
      icon: Eye,
      title: 'Predictive Performance Windows',
      description: 'AI forecasts your team\'s peak creativity periods up to 2 weeks in advance with 94% accuracy.',
      image: '/images/features (2).png',
      color: 'text-[#FF0B55]',
      bgColor: 'bg-[#FF0B55]/20',
      borderColor: 'border-[#FF0B55]/30',
      gradient: 'from-[#FF0B55]/20 to-[#CF0F47]/20'
    }
  ];

  return (
    <section id="features" className="py-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(255,222,222,0.05))'}}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.1), rgba(255,222,222,0.05))'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 backdrop-blur-sm border border-[#FF0B55]/30 rounded-full px-6 py-3 mb-8" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
            <Cpu className="h-5 w-5 text-[#FF0B55]" />
            <span className="text-[#FFDEDE] font-semibold">Powered by Advanced AI</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Features That
            <span className="block bg-gradient-to-r from-[#FF0B55] via-[#CF0F47] to-[#FFDEDE] bg-clip-text text-transparent">
              Redefine Teamwork
            </span>
          </h2>
          <p className="text-xl text-[#FFDEDE] max-w-3xl mx-auto leading-relaxed">
            Revolutionary AI technology meets human creativity to unlock your team's hidden potential 
            and transform the way you collaborate forever.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative backdrop-blur-xl rounded-3xl overflow-hidden border border-[#FF0B55]/30 hover:border-[#FF0B55]/50 transition-all duration-500 hover:transform hover:scale-105"
              style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}
            >
              {/* Feature Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-80"></div>
                <div className="absolute top-4 left-4">
                  <div className="inline-flex p-3 rounded-2xl border border-[#FF0B55]/30 backdrop-blur-sm" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                    <feature.icon className="h-6 w-6 text-[#FF0B55]" />
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#FF0B55] transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-[#FFDEDE] leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), transparent)'}}></div>
            </div>
          ))}
        </div>

        {/* Enterprise Showcase */}
        <div className="relative">
          <div className="backdrop-blur-xl rounded-3xl p-12 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(207,15,71,0.1), rgba(255,222,222,0.05))'}}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-bold text-white mb-6">
                  Trusted by Industry Leaders
                </h3>
                <p className="text-xl text-[#FFDEDE] mb-8 leading-relaxed">
                  From Fortune 500 companies to innovative startups, teams worldwide rely on 
                  DreamDaiz to unlock their creative potential and achieve breakthrough results.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-2">99.9%</div>
                    <div className="text-[#FFDEDE]">Uptime SLA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-2">SOC 2</div>
                    <div className="text-[#FFDEDE]">Compliant</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-2">GDPR</div>
                    <div className="text-[#FFDEDE]">Ready</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-2">24/7</div>
                    <div className="text-[#FFDEDE]">Support</div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img
                  src='/images/features (3).png'
                  alt="Enterprise team collaboration"
                  className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-[#FF0B55] rounded-full animate-pulse"></div>
                      <span className="text-white font-semibold">Live Enterprise Dashboard</span>
                    </div>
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

export default Features;