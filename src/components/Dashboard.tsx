import React, { useState } from 'react';
import { TrendingUp, Users, Brain, Clock, Target, Activity, Zap, Eye, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const [activeMetric, setActiveMetric] = useState('momentum');

  const metrics = [
    { id: 'momentum', label: 'Creative Momentum', value: 94.2, change: '+18%', color: 'red', icon: Zap },
    { id: 'productivity', label: 'Flow State Index', value: 89.7, change: '+12%', color: 'red', icon: Target },
    { id: 'collaboration', label: 'Team Harmony', value: 92.1, change: '+24%', color: 'red', icon: Users },
    { id: 'efficiency', label: 'Innovation Velocity', value: 87.3, change: '+9%', color: 'red', icon: TrendingUp }
  ];

  const teamActivity = [
    { 
      name: 'Sarah Chen', 
      role: 'Creative Director', 
      momentum: 96, 
      status: 'peak',
      avatar: '/images/Untitled design (24).png',
      activity: 'Leading design sprint'
    },
    { 
      name: 'Marcus Rodriguez', 
      role: 'UX Designer', 
      momentum: 91, 
      status: 'high',
      avatar: '/images/Untitled design (25).png',
      activity: 'Prototyping new features'
    },
    { 
      name: 'Alex Thompson', 
      role: 'Frontend Dev', 
      momentum: 88, 
      status: 'good',
      avatar: '/images/Untitled design (26).png',
      activity: 'Code optimization'
    },
    { 
      name: 'Emma Davis', 
      role: 'Product Manager', 
      momentum: 93, 
      status: 'peak',
      avatar: '/images/Untitled design (27).png',
      activity: 'Strategy planning'
    }
  ];

  const insights = [
    {
      type: 'Peak Performance',
      title: 'Golden Hour Detected',
      description: 'Your team shows 34% higher creativity between 2:30-4:15 PM. Schedule collaborative work during this window.',
      color: 'yellow',
      icon: Eye
    },
    {
      type: 'Collaboration Boost',
      title: 'Dynamic Duo Alert',
      description: 'Sarah and Marcus show 89% synergy rate. Consider pairing them for your next breakthrough project.',
      color: 'purple',
      icon: Users
    },
    {
      type: 'Innovation Catalyst',
      title: 'Creative Spark Ready',
      description: 'Team momentum is building. Perfect time to introduce a challenging creative brief.',
      color: 'blue',
      icon: Brain
    }
  ];

  return (
    <section id="dashboard" className="py-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full blur-3xl animate-pulse" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.2), rgba(255,222,222,0.1))'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 backdrop-blur-sm border border-[#FF0B55]/30 rounded-full px-6 py-3 mb-8" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
            <Activity className="h-5 w-5 text-[#FF0B55]" />
            <span className="text-[#FFDEDE] font-semibold">Live Dashboard Preview</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Experience the
            <span className="block bg-gradient-to-r from-[#FF0B55] via-[#CF0F47] to-[#FFDEDE] bg-clip-text text-transparent">
              Future of Analytics
            </span>
          </h2>
          <p className="text-xl text-[#FFDEDE] max-w-3xl mx-auto leading-relaxed">
            Step into tomorrow with our interactive dashboard simulation. See how AI transforms 
            raw team data into breakthrough insights.
          </p>
        </div>

        <div className="backdrop-blur-xl rounded-3xl border border-[#FF0B55]/30 p-8 lg:p-12 shadow-2xl" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12">
            <div className="flex items-center space-x-6">
              <img
                src="/images/inovative lap.png"
                alt="Team workspace"
                className="w-20 h-20 rounded-2xl object-cover border-2 border-[#FF0B55]/50 shadow-lg"
              />
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">Innovation Lab Dashboard</h3>
                <p className="text-[#FFDEDE] text-lg">Real-time creative intelligence for your team</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 mt-6 lg:mt-0">
              <div className="relative">
                <Brain className="h-8 w-8 text-[#FF0B55]" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF0B55] rounded-full animate-ping"></div>
              </div>
              <div>
                <span className="text-[#FFDEDE] font-bold text-lg">AI Analysis Active</span>
                <div className="text-[#FFDEDE] text-sm">Processing 847 data points</div>
              </div>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {metrics.map((metric) => {
              const IconComponent = metric.icon;
              return (
                <div
                  key={metric.id}
                  className={`relative backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 cursor-pointer group ${
                    activeMetric === metric.id 
                      ? 'border-[#FF0B55] shadow-lg' 
                      : 'border-[#FF0B55]/30 hover:border-[#FF0B55]/50'
                  }`}
                  style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.6))'}}
                  onClick={() => setActiveMetric(metric.id)}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                      <IconComponent className="h-6 w-6 text-[#FF0B55]" />
                    </div>
                    <div className="text-right">
                      <span className="text-[#FF0B55] font-bold text-sm">{metric.change}</span>
                      <div className="text-xs text-[#FFDEDE]">vs last week</div>
                    </div>
                  </div>
                  
                  <h4 className="text-[#FFDEDE] font-medium mb-2">{metric.label}</h4>
                  <p className="text-4xl font-black text-white mb-1">{metric.value}</p>
                  <div className="text-xs text-[#FFDEDE]">out of 100</div>
                  
                  {/* Animated Progress Bar */}
                  <div className="mt-4 w-full rounded-full h-2" style={{background: 'rgba(255,222,222,0.1)'}}>
                    <div 
                      className="h-2 rounded-full transition-all duration-1000 shadow-lg"
                      style={{ 
                        width: `${metric.value}%`,
                        background: 'linear-gradient(to right, #FF0B55, #CF0F47)'
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Creative Momentum Timeline */}
            <div className="backdrop-blur-sm rounded-2xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.6))'}}>
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-2xl font-bold text-white">Creative Momentum Flow</h4>
                <BarChart3 className="h-6 w-6 text-[#FF0B55]" />
              </div>
              
              {/* Enhanced Chart Visualization */}
              <div className="space-y-4">
                {[
                  { day: 'Monday', value: 72, color: 'bg-gray-500' },
                  { day: 'Tuesday', value: 85, color: 'bg-[#FF0B55]' },
                  { day: 'Wednesday', value: 58, color: 'bg-gray-500' },
                  { day: 'Thursday', value: 94, color: 'bg-[#CF0F47]' },
                  { day: 'Friday', value: 89, color: 'bg-[#FF0B55]' },
                  { day: 'Saturday', value: 96, color: 'bg-[#CF0F47]' },
                  { day: 'Sunday', value: 91, color: 'bg-[#FF0B55]' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <span className="text-sm text-[#FFDEDE] w-20 font-medium">{item.day}</span>
                    <div className="flex-1 rounded-full h-4 relative overflow-hidden" style={{background: 'rgba(255,222,222,0.1)'}}>
                      <div 
                        className={`${item.color} rounded-full h-4 transition-all duration-1000 shadow-lg relative`}
                        style={{ width: `${item.value}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <span className="text-sm text-white font-bold w-12">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Activity Feed */}
            <div className="backdrop-blur-sm rounded-2xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.6))'}}>
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-2xl font-bold text-white">Live Team Activity</h4>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-[#FF0B55] rounded-full animate-pulse"></div>
                  <span className="text-[#FF0B55] font-medium">Live</span>
                </div>
              </div>
              
              <div className="space-y-6">
                {teamActivity.map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-xl border border-[#FF0B55]/20 hover:border-[#FF0B55]/40 transition-all" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(0,0,0,0.3))'}}>
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-14 h-14 rounded-xl object-cover border-2 border-[#FF0B55]/30"
                        />
                        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-gray-800 ${
                          member.status === 'peak' ? 'bg-[#FF0B55]' :
                          member.status === 'high' ? 'bg-[#CF0F47]' :
                          'bg-[#FFDEDE]'
                        }`}></div>
                      </div>
                      <div>
                        <p className="text-white font-bold text-lg">{member.name}</p>
                        <p className="text-[#FFDEDE]">{member.role}</p>
                        <p className="text-[#FFDEDE] text-sm">{member.activity}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">{member.momentum}%</p>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                        member.status === 'peak' ? 'bg-[#FF0B55]/20 text-[#FF0B55]' :
                        member.status === 'high' ? 'bg-[#CF0F47]/20 text-[#CF0F47]' :
                        'bg-[#FFDEDE]/20 text-[#FFDEDE]'
                      }`}>
                        {member.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Insights Section */}
          <div className="grid md:grid-cols-3 gap-6">
            {insights.map((insight, index) => {
              const IconComponent = insight.icon;
              return (
                <div key={index} className="group backdrop-blur-sm rounded-2xl p-6 border border-[#FF0B55]/30 hover:border-[#FF0B55]/50 transition-all duration-300 hover:transform hover:scale-105" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-xl border border-[#FF0B55]/30 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                      <IconComponent className="h-6 w-6 text-[#FF0B55]" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[#FF0B55] font-bold text-sm mb-1">{insight.type}</div>
                      <h5 className="text-white font-bold text-lg mb-3 group-hover:text-[#FF0B55] transition-colors">{insight.title}</h5>
                      <p className="text-[#FFDEDE] text-sm leading-relaxed">{insight.description}</p>
                    </div>
                  </div>
                  
                  {/* Decorative Element */}
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full animate-pulse" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;