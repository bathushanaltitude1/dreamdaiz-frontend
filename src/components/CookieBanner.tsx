import React, { useState, useEffect } from 'react';
import { X, Cookie, Shield, Settings } from 'lucide-react';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false
  });

  useEffect(() => {
    // Check if user has already made a choice
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      setIsVisible(true);
    }
  }, []);

  const acceptAll = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true
    };
    setPreferences(allAccepted);
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    setIsVisible(false);
  };

  const acceptSelected = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(preferences));
    setIsVisible(false);
    setShowSettings(false);
  };

  const rejectAll = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false
    };
    setPreferences(onlyNecessary);
    localStorage.setItem('cookieConsent', JSON.stringify(onlyNecessary));
    setIsVisible(false);
  };

  const togglePreference = (key: keyof typeof preferences) => {
    if (key === 'necessary') return; // Can't disable necessary cookies
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="backdrop-blur-xl rounded-2xl border border-[#FF0B55]/30 p-6 shadow-2xl" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.9))'}}>
          {!showSettings ? (
            // Main Banner
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-start space-x-4 flex-1">
                <div className="p-3 rounded-xl border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                  <Cookie className="h-6 w-6 text-[#FF0B55]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">We Value Your Privacy</h3>
                  <p className="text-[#FFDEDE] leading-relaxed">
                    We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
                    By clicking "Accept All", you consent to our use of cookies.
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <button
                  onClick={rejectAll}
                  className="px-6 py-3 border border-[#FF0B55]/50 text-[#FFDEDE] rounded-xl font-semibold hover:bg-[#FF0B55]/10 hover:border-[#FF0B55] transition-all duration-300 backdrop-blur-sm"
                >
                  Reject All
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  className="px-6 py-3 border border-[#FF0B55]/50 text-[#FFDEDE] rounded-xl font-semibold hover:bg-[#FF0B55]/10 hover:border-[#FF0B55] transition-all duration-300 backdrop-blur-sm flex items-center space-x-2"
                >
                  <Settings className="h-4 w-4" />
                  <span>Customize</span>
                </button>
                <button
                  onClick={acceptAll}
                  className="px-6 py-3 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
                >
                  Accept All
                </button>
              </div>
            </div>
          ) : (
            // Settings Panel
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                    <Shield className="h-5 w-5 text-[#FF0B55]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Cookie Preferences</h3>
                </div>
                <button
                  onClick={() => setShowSettings(false)}
                  className="p-2 text-[#FFDEDE] hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Necessary Cookies */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(0,0,0,0.3))'}}>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">Necessary Cookies</h4>
                    <p className="text-sm text-[#FFDEDE]">Essential for the website to function properly. Cannot be disabled.</p>
                  </div>
                  <div className="ml-4">
                    <div className="w-12 h-6 bg-[#FF0B55] rounded-full flex items-center justify-end px-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(0,0,0,0.3))'}}>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">Analytics Cookies</h4>
                    <p className="text-sm text-[#FFDEDE]">Help us understand how visitors interact with our website.</p>
                  </div>
                  <div className="ml-4">
                    <button
                      onClick={() => togglePreference('analytics')}
                      className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 ${
                        preferences.analytics ? 'bg-[#FF0B55] justify-end' : 'bg-gray-600 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full mx-1"></div>
                    </button>
                  </div>
                </div>

                {/* Marketing Cookies */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(0,0,0,0.3))'}}>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">Marketing Cookies</h4>
                    <p className="text-sm text-[#FFDEDE]">Used to track visitors across websites for advertising purposes.</p>
                  </div>
                  <div className="ml-4">
                    <button
                      onClick={() => togglePreference('marketing')}
                      className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 ${
                        preferences.marketing ? 'bg-[#FF0B55] justify-end' : 'bg-gray-600 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full mx-1"></div>
                    </button>
                  </div>
                </div>

                {/* Functional Cookies */}
                <div className="flex items-center justify-between p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(0,0,0,0.3))'}}>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">Functional Cookies</h4>
                    <p className="text-sm text-[#FFDEDE]">Enable enhanced functionality and personalization features.</p>
                  </div>
                  <div className="ml-4">
                    <button
                      onClick={() => togglePreference('functional')}
                      className={`w-12 h-6 rounded-full flex items-center transition-all duration-300 ${
                        preferences.functional ? 'bg-[#FF0B55] justify-end' : 'bg-gray-600 justify-start'
                      }`}
                    >
                      <div className="w-4 h-4 bg-white rounded-full mx-1"></div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={rejectAll}
                  className="px-6 py-3 border border-[#FF0B55]/50 text-[#FFDEDE] rounded-xl font-semibold hover:bg-[#FF0B55]/10 hover:border-[#FF0B55] transition-all duration-300 backdrop-blur-sm"
                >
                  Reject All
                </button>
                <button
                  onClick={acceptSelected}
                  className="px-6 py-3 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
                >
                  Save Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
