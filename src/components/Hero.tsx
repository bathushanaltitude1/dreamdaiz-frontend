import { Play, ArrowRight, Rocket } from 'lucide-react';
import LaserFlow from './LaserFlow';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="hero" className="min-h-screen bg-black relative overflow-hidden">
      {/* LaserFlow Background - Full Hero Section */}
      <div className="absolute inset-0 z-0">
        <LaserFlow 
          className="w-full h-full"
          style={{ width: '100%', height: '100%' }}
          dpr={1}
          color="#FF0B55"
          wispDensity={0.5}
          fogIntensity={0.4}
          flowSpeed={1.5}
          wispIntensity={5.0}
          horizontalBeamOffset={0}
          verticalBeamOffset={-0.5}
          mouseTiltStrength={0.03}
          verticalSizing={4.0}
          horizontalSizing={2.0}
        />
      </div>

      {/* Modern Background Elements */}
      <div className="absolute inset-0 z-10">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,222,222,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,222,222,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.05))'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl animate-pulse delay-1000" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.2), rgba(255,222,222,0.05))'}}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full blur-3xl animate-pulse delay-500" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.15), rgba(255,222,222,0.05))'}}></div>
        
        {/* Animated Lines */}
        <div className="absolute top-20 left-20 w-1 h-48 bg-gradient-to-b from-transparent via-[#FF0B55] to-transparent animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-1 h-40 bg-gradient-to-b from-transparent via-[#CF0F47] to-transparent animate-pulse delay-700"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center justify-center min-h-screen z-20">

        {/* Main Content */}
        <div className="text-center space-y-12">
          {/* Hero Title */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight pb-4">
              Transform Teams with
              <span className="block bg-gradient-to-r from-[#FF0B55] via-[#CF0F47] to-[#FFDEDE] bg-clip-text text-transparent pb-2">
                AI Intelligence
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-[#FFDEDE] leading-relaxed max-w-4xl mx-auto px-4">
              Ignite your team's hidden potential with advanced AI that analyzes patterns, 
              predicts performance peaks, and creates the perfect conditions for breakthrough innovation.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-20 justify-center items-center pt-8 sm:-ml-20">
            <a
              href="https://app.dreamdaiz.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-white px-8 py-4 rounded-xl font-bold text-base transition-all duration-300 transform hover:scale-105 shadow-2xl inline-block"
              style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
            >
              <div className="flex items-center justify-center space-x-3">
                <Rocket className="h-6 w-5" />
                <span>Start Free Analysis</span>
                <ArrowRight className="h-5 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
            
            <button
              onClick={() => scrollToSection('#dashboard')}
              className="hidden sm:flex group items-center space-x-3 text-[#FFDEDE] hover:text-white transition-colors duration-300 border-2 border-[#FF0B55]/50 hover:border-[#FF0B55] rounded-2xl px-6 py-3 backdrop-blur-sm"
              style={{backgroundColor: 'rgba(0,0,0,0.3)'}}
            >
              <div className="flex items-center justify-center w-10 h-10 backdrop-blur-sm border border-[#FF0B55]/50 rounded-full transition-colors" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                <Play className="h-5 w-5 ml-1" />
              </div>
              <span className="font-semibold">Watch Demo</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Hero;