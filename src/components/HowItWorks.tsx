import React from 'react';
import { Link, GitBranch, Brain, TrendingUp, ArrowRight, Zap, Eye, Target, Users } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      icon: Link,
      title: 'Connect Your Ecosystem',
      description: 'Seamlessly integrate with your existing tools and platforms. Our AI begins learning your team\'s unique patterns immediately.',
      details: ['GitHub, GitLab, Bitbucket', 'Slack, Teams, Discord', 'Jira, Asana, Trello', '50+ integrations available'],
      color: 'red',
      bgColor: 'bg-[#FF0B55]/20',
      borderColor: 'border-[#FF0B55]/30',
      image: '/images/features (4).png'
    },
    {
      step: 2,
      icon: Brain,
      title: 'AI Decodes Your Team DNA',
      description: 'Our neural networks analyze millions of points to understand your team\'s creative patterns, collaboration styles, and rhythms.',
      details: ['Real-time pattern recognition', 'Behavioral analysis', 'Productivity mapping', 'Creative flow detection'],
      color: 'red',
      bgColor: 'bg-[#CF0F47]/20',
      borderColor: 'border-[#CF0F47]/30',
      image: '/images/features (5).png'
    },
    {
      step: 3,
      icon: Eye,
      title: 'Unlock Hidden Insights',
      description: 'Transform complex data into beautiful, actionable insights. See your team\'s Creative Momentum like never before.',
      details: ['Interactive dashboards', 'Predictive analytics', 'Team synergy maps', 'Performance forecasting'],
      color: 'red',
      bgColor: 'bg-[#FFDEDE]/20',
      borderColor: 'border-[#FFDEDE]/30',
      image: '/images/features (6).png'
    }
  ];

  const features = [
    {
      icon: Zap,
      title: 'Instant Setup',
      description: 'Get started in under 5 minutes',
      color: 'yellow'
    },
    {
      icon: Target,
      title: '98.7% Accuracy',
      description: 'Precision Performance Insights',
      color: 'green'
    },
    {
      icon: Users,
      title: 'Team-First',
      description: 'Built for collaborative workflows',
      color: 'blue'
    },
    {
      icon: Brain,
      title: 'AI-Powered',
      description: 'Advanced machine learning core',
      color: 'purple'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(255,222,222,0.05))'}}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.1), rgba(255,222,222,0.05))'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl" style={{background: 'linear-gradient(to right, rgba(255,222,222,0.03), rgba(255,11,85,0.02))'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 backdrop-blur-sm border border-[#FF0B55]/30 rounded-full px-6 py-3 mb-8" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
            <Brain className="h-5 w-5 text-[#FF0B55]" />
            <span className="text-[#FFDEDE] font-semibold">The Science Behind the Magic</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            How DreamDaiz
            <span className="block bg-gradient-to-r from-[#FF0B55] via-[#CF0F47] to-[#FFDEDE] bg-clip-text text-transparent">
              Transforms Teams
            </span>
          </h2>
          <p className="text-xl text-[#FFDEDE] max-w-3xl mx-auto leading-relaxed">
            From data chaos to creative clarity in three revolutionary steps. 
            Watch your team's hidden potential unfold through the power of AI.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mb-20">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 transform -translate-y-1/2 z-0 rounded-full" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47, #FFDEDE)'}}></div>
          
          <div className="grid lg:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center group">
                  {/* Step Circle */}
                  <div className="relative mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-2 border-[#FF0B55]/30 mb-8 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
                      <IconComponent className="h-10 w-10 text-[#FF0B55]" />
                    </div>
                    
                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-lg shadow-lg" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}>
                      {step.step}
                    </div>
                  </div>
                  
                  {/* Step Content */}
                  <div className="backdrop-blur-xl rounded-3xl overflow-hidden border border-[#FF0B55]/30 group-hover:border-[#FF0B55]/50 transition-all duration-500 group-hover:transform group-hover:scale-105" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
                    {/* Step Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                    
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                      <p className="text-[#FFDEDE] mb-6 text-lg leading-relaxed">{step.description}</p>
                      
                      <div className="space-y-3">
                        {step.details.map((detail, detailIndex) => (
                          <div key={detailIndex} className="flex items-center text-[#FFDEDE]">
                            <ArrowRight className={`h-4 w-4 mr-3 text-${step.color}-400`} />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="group relative backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30 text-center hover:transform hover:scale-105 transition-all duration-300 overflow-hidden" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(207,15,71,0.05))'}}></div>
                
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className="inline-flex p-4 rounded-2xl border border-[#FF0B55]/30 mb-4 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                    <IconComponent className="h-8 w-8 text-[#FF0B55]" />
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full animate-pulse" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}></div>
                </div>
                
                {/* Content */}
                <div className="relative">
                  <h4 className="text-white font-bold text-xl mb-3 group-hover:text-[#FF0B55] transition-colors">{feature.title}</h4>
                  <p className="text-[#FFDEDE] text-sm leading-relaxed">{feature.description}</p>
                </div>
                
                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-16 h-1 transition-all duration-500" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}></div>
              </div>
            );
          })}
        </div>

        {/* Demo Section */}
        <div className="relative">
          <div className="backdrop-blur-xl rounded-3xl p-12 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(207,15,71,0.1), rgba(255,222,222,0.05))'}}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-4xl font-bold text-white mb-6">
                  See It in Action
                </h3>
                <p className="text-xl text-[#FFDEDE] mb-8 leading-relaxed">
                  Ready to experience the future of team analytics? Book a personalized demo 
                  and see how DreamDaiz can transform your team's creative potential.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#FF0B55] rounded-full"></div>
                    <span className="text-[#FFDEDE]">30-minute personalized walkthrough</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#CF0F47] rounded-full"></div>
                    <span className="text-[#FFDEDE]">Custom demo with your team's data</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#FFDEDE] rounded-full"></div>
                    <span className="text-[#FFDEDE]">Q&A with our AI experts</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-[#FF0B55] rounded-full"></div>
                    <span className="text-[#FFDEDE]">Implementation roadmap</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => {
                      const element = document.querySelector('#contact');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl" 
                    style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
                  >
                    Book Demo Now
                  </button>
                  <a
                    href="https://app.dreamdaiz.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-[#FF0B55]/50 text-[#FFDEDE] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#FF0B55]/10 hover:border-[#FF0B55] transition-all duration-300 backdrop-blur-sm text-center"
                  >
                    Start Free Trial
                  </a>
                </div>
              </div>
              
              <div className="relative">
                <img
                  src='/images/see it in action.png'
                  alt="Team using DreamDaiz dashboard"
                  className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent rounded-2xl"></div>
                
                {/* Floating UI Elements */}
                <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#FF0B55] rounded-full animate-pulse"></div>
                    <span className="text-white font-semibold text-sm">Live Demo</span>
                  </div>
                </div>
                
                <div className="absolute bottom-4 right-4 bg-[#FF0B55]/30 backdrop-blur-sm rounded-xl p-4 border border-[#FF0B55]/50">
                  <div className="text-white font-bold text-lg">94.2%</div>
                  <div className="text-[#FFDEDE] text-sm">Team Momentum</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;