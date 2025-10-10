import React from 'react';
import { Check, Star, Brain } from 'lucide-react';

const Pricing = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const plans = [
    {
      name: 'Starter',
      price: 29,
      description: 'Perfect for small teams getting started with Creative Momentum analysis.',
      features: [
        'Up to 5 team members',
        'Basic Creative Momentum visualization',
        'Weekly reports',
        'Core integrations (GitHub, Slack)',
        'Email support',
        'Data retention: 3 months'
      ],
      popular: false,
      cta: 'Start Free Trial'
    },
    {
      name: 'Pro',
      price: 89,
      description: 'Advanced insights and recommendations for growing teams.',
      features: [
        'Up to 25 team members',
        'Advanced pattern detection',
        'Real-time AI recommendations',
        'Custom dashboards',
        '50+ integrations',
        'Priority support',
        'Data retention: 12 months',
        'Exportable reports',
        'Team collaboration insights'
      ],
      popular: true,
      cta: 'Start Free Trial'
    },
    {
      name: 'Enterprise',
      price: 169,
      description: 'Complete solution with multi-team analytics and enterprise features.',
      features: [
        'Unlimited team members',
        'Multi-team analytics',
        'Custom AI models',
        'Advanced security & compliance',
        'Dedicated success manager',
        '24/7 phone support',
        'Unlimited data retention',
        'Custom integrations',
        'SLA guarantees',
        'On-premise deployment option'
      ],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  return (
    <section id="pricing" className="pt-24 pb-8 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Simple, Transparent
            <span className="bg-gradient-to-r from-[#FF0B55] to-[#CF0F47] bg-clip-text text-transparent"> Pricing</span>
          </h2>
          <p className="text-xl text-[#FFDEDE] max-w-2xl mx-auto">
            Choose the plan that fits your team size and needs. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 hover:transform hover:scale-105 ${
                plan.popular 
                  ? 'border-[#FF0B55] shadow-2xl' 
                  : 'border-[#FF0B55]/30 hover:border-[#FF0B55]/50'
              }`}
              style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}>
                    <Star className="h-4 w-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-[#FFDEDE]">/month</span>
                </div>
                <p className="text-[#FFDEDE]">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-[#FF0B55] mt-0.5 flex-shrink-0" />
                    <span className="text-[#FFDEDE]">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollToSection('#contact')}
                className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'text-white transform hover:scale-105'
                    : 'border border-[#FF0B55] text-[#FFDEDE] hover:bg-[#FF0B55]/10'
                }`}
                style={plan.popular ? {background: 'linear-gradient(to right, #FF0B55, #CF0F47)'} : {}}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="rounded-2xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(207,15,71,0.1))'}}>
            <Brain className="h-12 w-12 text-[#FF0B55] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">Enterprise Features</h3>
            <div className="grid md:grid-cols-3 gap-6 text-[#FFDEDE]">
              <div>
                <h4 className="font-semibold text-white mb-2">Advanced Security</h4>
                <p className="text-sm">SOC 2 compliance, SSO, advanced encryption, and audit logs.</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Custom AI Models</h4>
                <p className="text-sm">Tailored algorithms trained on your team's specific patterns.</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Dedicated Support</h4>
                <p className="text-sm">Personal success manager and 24/7 priority support.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;