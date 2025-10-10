import React, { useState, useEffect, useRef } from 'react';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const AnimatedCounter = ({ 
    end, 
    duration = 2000, 
    suffix = '', 
    prefix = '',
    gradient = 'from-[#FF0B55] to-[#CF0F47]'
  }: { 
    end: number; 
    duration?: number; 
    suffix?: string; 
    prefix?: string;
    gradient?: string;
  }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let startTime: number;
      const startValue = 0;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentCount = startValue + (end - startValue) * easeOutQuart;
        
        setCount(Math.floor(currentCount * 10) / 10); // Keep one decimal place

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return (
      <div className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300`}>
        {prefix}{count}{suffix}
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="stats" className="py-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(255,222,222,0.05))'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.1), rgba(255,222,222,0.05))'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center group">
            <AnimatedCounter 
              end={98.7} 
              suffix="%" 
              gradient="from-[#FF0B55] to-[#CF0F47]"
            />
            <div className="text-[#FFDEDE] font-medium">Accuracy Rate</div>
          </div>
          
          <div className="text-center group">
            <AnimatedCounter 
              end={2.5} 
              suffix="K+" 
              gradient="from-[#CF0F47] to-[#FF0B55]"
            />
            <div className="text-[#FFDEDE] font-medium">Teams Optimized</div>
          </div>
          
          <div className="text-center group">
            <AnimatedCounter 
              end={47} 
              suffix="%" 
              gradient="from-[#FF0B55] to-[#FFDEDE]"
            />
            <div className="text-[#FFDEDE] font-medium">Productivity Boost</div>
          </div>
          
          <div className="text-center group">
            <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-[#FFDEDE] to-[#CF0F47] bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
              24/7
            </div>
            <div className="text-[#FFDEDE] font-medium">AI Monitoring</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Stats;
