import { Twitter, Youtube, Facebook, Mail, ArrowRight, Sparkles, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative overflow-hidden" style={{background: 'linear-gradient(135deg, rgba(0,0,0,0.98) 0%, rgba(255,11,85,0.05) 50%, rgba(0,0,0,1) 100%)'}}>
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30 animate-pulse" style={{background: 'radial-gradient(circle, rgba(255,11,85,0.15) 0%, rgba(255,222,222,0.05) 50%, transparent 70%)'}}></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-25 animate-pulse delay-1000" style={{background: 'radial-gradient(circle, rgba(207,15,71,0.15) 0%, rgba(255,222,222,0.05) 50%, transparent 70%)'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl opacity-20 animate-pulse delay-500" style={{background: 'radial-gradient(circle, rgba(255,11,85,0.1) 0%, transparent 60%)'}}></div>
      </div>
      
      {/* Main Footer Content */}
      <div className="relative">
        {/* Top Section with Enhanced Border */}
        <div className="border-t border-transparent bg-gradient-to-r from-transparent via-[#FF0B55]/30 to-transparent h-px"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Main Grid */}
          <div className="grid lg:grid-cols-12 gap-12 mb-16">
            {/* Brand Section - Enhanced */}
            <div className="lg:col-span-5">
              <div className="mb-8">
                <button onClick={() => scrollToSection('#hero')} className="group flex items-center space-x-4 mb-8">
                  <div className="relative p-3 rounded-2xl border border-[#FF0B55]/40 group-hover:border-[#FF0B55]/60 transition-all duration-500 group-hover:scale-105" style={{background: 'linear-gradient(135deg, rgba(255,11,85,0.15), rgba(255,222,222,0.08))'}}>
                    <img 
                      src="/images/logo.png" 
                      alt="DreamDaiz Logo" 
                      className="h-12 w-12 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF0B55]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white group-hover:text-[#FF0B55] transition-colors duration-300">DreamDaiz</h2>
                    <p className="text-[#FFDEDE]/70 text-sm">AI-Powered Team Analytics</p>
                  </div>
                </button>
              </div>
              
              <p className="text-[#FFDEDE] mb-8 max-w-md leading-relaxed text-lg">
                Empowering teams to maximize creativity and productivity through advanced AI-powered 
                Creative Momentum analysis and real-time insights.
              </p>
              
              {/* Enhanced Social Links */}
              <div className="flex space-x-4">
                <a href="https://x.com/DreamDaiz" target="_blank" rel="noopener noreferrer" className="group p-4 rounded-2xl border border-[#FF0B55]/30 hover:border-[#FF0B55]/60 text-[#FFDEDE] hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1" style={{background: 'linear-gradient(135deg, rgba(255,11,85,0.08), rgba(255,222,222,0.03))'}}>
                  <Twitter className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="https://www.youtube.com/@DreamDaiz" target="_blank" rel="noopener noreferrer" className="group p-4 rounded-2xl border border-[#FF0B55]/30 hover:border-[#FF0B55]/60 text-[#FFDEDE] hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1" style={{background: 'linear-gradient(135deg, rgba(255,11,85,0.08), rgba(255,222,222,0.03))'}}>
                  <Youtube className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61581356764579" target="_blank" rel="noopener noreferrer" className="group p-4 rounded-2xl border border-[#FF0B55]/30 hover:border-[#FF0B55]/60 text-[#FFDEDE] hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1" style={{background: 'linear-gradient(135deg, rgba(255,11,85,0.08), rgba(255,222,222,0.03))'}}>
                  <Facebook className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="https://www.linkedin.com/company/dream-daiz/" target="_blank" rel="noopener noreferrer" className="group p-4 rounded-2xl border border-[#FF0B55]/30 hover:border-[#FF0B55]/60 text-[#FFDEDE] hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1" style={{background: 'linear-gradient(135deg, rgba(255,11,85,0.08), rgba(255,222,222,0.03))'}}>
                  <Linkedin className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="mailto:support@dreamdaiz.com" className="group p-4 rounded-2xl border border-[#FF0B55]/30 hover:border-[#FF0B55]/60 text-[#FFDEDE] hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1" style={{background: 'linear-gradient(135deg, rgba(255,11,85,0.08), rgba(255,222,222,0.03))'}}>
                  <Mail className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Navigation Sections */}
            <div className="lg:col-span-7 grid md:grid-cols-3 gap-8">
              {/* Product */}
              <div className="group">
                <h3 className="text-white font-bold mb-6 text-xl relative">
                  Product
                  <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#FF0B55] to-transparent group-hover:w-12 transition-all duration-300"></div>
                </h3>
                <ul className="space-y-4">
                  <li><button onClick={() => scrollToSection('#features')} className="text-[#FFDEDE] hover:text-white transition-all duration-300 hover:translate-x-2 transform flex items-center group">
                    <span className="w-0 h-0.5 bg-[#FF0B55] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    Features
                  </button></li>
                  <li><button onClick={() => scrollToSection('#how-it-works')} className="text-[#FFDEDE] hover:text-white transition-all duration-300 hover:translate-x-2 transform flex items-center group">
                    <span className="w-0 h-0.5 bg-[#FF0B55] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    How It Works
                  </button></li>
                  <li><a href="https://app.dreamdaiz.com/" target="_blank" rel="noopener noreferrer" className="text-[#FFDEDE] hover:text-white transition-all duration-300 hover:translate-x-2 transform flex items-center group">
                    <span className="w-0 h-0.5 bg-[#FF0B55] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    Dashboard
                  </a></li>
                </ul>
              </div>

              {/* Company */}
              <div className="group">
                <h3 className="text-white font-bold mb-6 text-xl relative">
                  Company
                  <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#FF0B55] to-transparent group-hover:w-12 transition-all duration-300"></div>
                </h3>
                <ul className="space-y-4">
                  <li><button onClick={() => scrollToSection('#contact')} className="text-[#FFDEDE] hover:text-white transition-all duration-300 hover:translate-x-2 transform flex items-center group">
                    <span className="w-0 h-0.5 bg-[#FF0B55] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    Contact
                  </button></li>
                  <li><button onClick={() => scrollToSection('#pricing')} className="text-[#FFDEDE] hover:text-white transition-all duration-300 hover:translate-x-2 transform flex items-center group">
                    <span className="w-0 h-0.5 bg-[#FF0B55] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    Pricing
                  </button></li>
                </ul>
              </div>

              {/* Resources */}
              <div className="group">
                <h3 className="text-white font-bold mb-6 text-xl relative">
                  Resources
                  <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#FF0B55] to-transparent group-hover:w-12 transition-all duration-300"></div>
                </h3>
                <ul className="space-y-4">
                  <li><button onClick={() => scrollToSection('#dashboard')} className="text-[#FFDEDE] hover:text-white transition-all duration-300 hover:translate-x-2 transform flex items-center group">
                    <span className="w-0 h-0.5 bg-[#FF0B55] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    Try Demo
                  </button></li>
                  <li><button onClick={() => scrollToSection('#contact')} className="text-[#FFDEDE] hover:text-white transition-all duration-300 hover:translate-x-2 transform flex items-center group">
                    <span className="w-0 h-0.5 bg-[#FF0B55] mr-0 group-hover:w-4 group-hover:mr-2 transition-all duration-300"></span>
                    Support
                  </button></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="mb-16">
            <div className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(135deg, rgba(255,11,85,0.1), rgba(255,222,222,0.05))'}}>
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center space-x-2 mb-4">
                    <Sparkles className="h-6 w-6 text-[#FF0B55]" />
                    <h3 className="text-2xl font-bold text-white">Stay Updated</h3>
                  </div>
                  <p className="text-[#FFDEDE] text-lg leading-relaxed">
                    Get the latest insights on AI-powered team analytics and creative momentum optimization.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 px-6 py-4 rounded-2xl bg-black/50 border border-[#FF0B55]/30 text-white placeholder-[#FFDEDE] focus:border-[#FF0B55] focus:outline-none transition-all duration-300"
                  />
                  <button className="group flex items-center justify-center space-x-2 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}>
                    <span>Subscribe</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - Enhanced */}
          <div className="border-t border-gradient-to-r from-transparent via-[#FF0B55]/20 to-transparent pt-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              <div className="text-[#FFDEDE] text-sm flex items-center space-x-2">
                <span>© 2025 DreamDaiz. All rights reserved.</span>
                <div className="w-1 h-1 bg-[#FF0B55] rounded-full"></div>
                <span>Empowering teams through AI innovation</span>
              </div>
              <div className="flex flex-wrap justify-center lg:justify-end space-x-6">
                <Link to="/privacy-policy" className="text-[#FFDEDE] hover:text-[#FF0B55] text-sm transition-all duration-300 hover:underline relative group">
                  Privacy Policy
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF0B55] group-hover:w-full transition-all duration-300"></div>
                </Link>
                <Link to="/terms-of-service" className="text-[#FFDEDE] hover:text-[#FF0B55] text-sm transition-all duration-300 hover:underline relative group">
                  Terms of Service
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF0B55] group-hover:w-full transition-all duration-300"></div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;