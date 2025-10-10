import React from 'react';
import { ArrowLeft, FileText, Scale, Shield, AlertTriangle, Users, Globe, Clock } from 'lucide-react';

const TermsOfService = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(255,222,222,0.05))'}}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.1), rgba(255,222,222,0.05))'}}></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="mb-12">
          <button 
            onClick={() => window.history.back()}
            className="flex items-center space-x-2 text-[#FFDEDE] hover:text-[#FF0B55] transition-colors duration-300 mb-8 group"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            <span>Back</span>
          </button>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="p-3 rounded-2xl border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.1), rgba(255,222,222,0.05))'}}>
              <Scale className="h-8 w-8 text-[#FF0B55]" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
                Terms of Service
              </h1>
              <p className="text-[#FFDEDE] text-lg mt-2">Last updated: September 2025</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-12">
          {/* Introduction */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <FileText className="h-6 w-6 text-[#FF0B55] mr-3" />
              Agreement to Terms
            </h2>
            <p className="text-[#FFDEDE] leading-relaxed text-lg">
              By accessing and using DreamDaiz's AI-powered team analytics platform, you agree to be bound by these 
              Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, 
              you are prohibited from using or accessing this service.
            </p>
          </section>

          {/* Service Description */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Globe className="h-6 w-6 text-[#FF0B55] mr-3" />
              Service Description
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">DreamDaiz Platform</h3>
                <p className="text-[#FFDEDE] leading-relaxed">
                  DreamDaiz provides AI-powered team analytics and creative momentum analysis services to help teams 
                  optimize their collaboration, productivity, and creative output through advanced machine learning algorithms.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Service Features</h3>
                <ul className="text-[#FFDEDE] space-y-2 ml-4">
                  <li>• Real-time team collaboration analytics</li>
                  <li>• AI-powered creative momentum insights</li>
                  <li>• Performance optimization recommendations</li>
                  <li>• Predictive team productivity analysis</li>
                  <li>• Custom dashboard and reporting tools</li>
                </ul>
              </div>
            </div>
          </section>

          {/* User Responsibilities */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Users className="h-6 w-6 text-[#FF0B55] mr-3" />
              User Responsibilities
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Account Security</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Maintain secure account credentials</li>
                  <li>• Notify us of any security breaches</li>
                  <li>• Use strong, unique passwords</li>
                  <li>• Enable two-factor authentication</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Data Usage</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Provide accurate team information</li>
                  <li>• Respect team member privacy</li>
                  <li>• Use insights responsibly</li>
                  <li>• Comply with data protection laws</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Prohibited Activities</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Reverse engineering our algorithms</li>
                  <li>• Sharing accounts with unauthorized users</li>
                  <li>• Attempting to disrupt our services</li>
                  <li>• Violating intellectual property rights</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Compliance</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Follow all applicable laws and regulations</li>
                  <li>• Respect team member consent</li>
                  <li>• Maintain data accuracy</li>
                  <li>• Report any compliance issues</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Payment and Billing */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Clock className="h-6 w-6 text-[#FF0B55] mr-3" />
              Payment and Billing
            </h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Subscription Plans</h3>
                  <ul className="text-[#FFDEDE] space-y-2 text-sm">
                    <li>• Monthly and annual billing cycles available</li>
                    <li>• Free trial period for new users</li>
                    <li>• Enterprise custom pricing available</li>
                    <li>• All prices subject to applicable taxes</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Payment Terms</h3>
                  <ul className="text-[#FFDEDE] space-y-2 text-sm">
                    <li>• Automatic renewal unless cancelled</li>
                    <li>• Payment due in advance of service period</li>
                    <li>• Refunds subject to our refund policy</li>
                    <li>• Price changes with 30-day notice</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Shield className="h-6 w-6 text-[#FF0B55] mr-3" />
              Intellectual Property
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">DreamDaiz Ownership</h3>
                <p className="text-[#FFDEDE] leading-relaxed text-sm">
                  All rights, title, and interest in and to the DreamDaiz platform, including all intellectual property 
                  rights, remain the exclusive property of DreamDaiz. This includes but is not limited to software, 
                  algorithms, user interface, and proprietary methodologies.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">User Data Rights</h3>
                <p className="text-[#FFDEDE] leading-relaxed text-sm">
                  You retain ownership of your team data and content. By using our service, you grant DreamDaiz a 
                  limited license to process your data solely for the purpose of providing our analytics services.
                </p>
              </div>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <AlertTriangle className="h-6 w-6 text-[#FF0B55] mr-3" />
              Limitation of Liability
            </h2>
            <div className="space-y-4">
              <p className="text-[#FFDEDE] leading-relaxed">
                To the maximum extent permitted by law, DreamDaiz shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages, including but not limited to loss of profits, data, or 
                business opportunities, arising from your use of our services.
              </p>
              <p className="text-[#FFDEDE] leading-relaxed">
                Our total liability to you for any claims arising from these terms or your use of our services shall 
                not exceed the amount you paid us for the services in the twelve months preceding the claim.
              </p>
            </div>
          </section>

          {/* Termination */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6">Termination</h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">User Termination</h3>
                  <ul className="text-[#FFDEDE] space-y-2 text-sm">
                    <li>• Cancel subscription at any time</li>
                    <li>• Account closure upon request</li>
                    <li>• Data export available before closure</li>
                    <li>• No refunds for partial periods</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">DreamDaiz Termination</h3>
                  <ul className="text-[#FFDEDE] space-y-2 text-sm">
                    <li>• Immediate termination for violations</li>
                    <li>• 30-day notice for service changes</li>
                    <li>• Data retention as per privacy policy</li>
                    <li>• Pro-rated refunds when applicable</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6">Contact Us</h2>
            <div className="space-y-4">
              <p className="text-[#FFDEDE] leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                <p className="text-[#FF0B55]">support@dreamdaiz.com</p>
              </div>
            </div>
          </section>
        </div>

        {/* Back to Top */}
        <div className="mt-16 text-center">
          <button 
            onClick={scrollToTop}
            className="group flex items-center justify-center space-x-2 text-[#FFDEDE] hover:text-[#FF0B55] transition-colors duration-300 mx-auto"
          >
            <span>Back to Top</span>
            <ArrowLeft className="h-4 w-4 rotate-90 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
