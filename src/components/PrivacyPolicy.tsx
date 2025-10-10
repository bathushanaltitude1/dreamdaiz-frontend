import React from 'react';
import { ArrowLeft, Shield, Lock, Eye, Database, Users, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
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
              <Shield className="h-8 w-8 text-[#FF0B55]" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
                Privacy Policy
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
              Introduction
            </h2>
            <p className="text-[#FFDEDE] leading-relaxed text-lg">
              At DreamDaiz, we are committed to protecting your privacy and ensuring the security of your personal information. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our 
              AI-powered team analytics platform.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Database className="h-6 w-6 text-[#FF0B55] mr-3" />
              Information We Collect
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Personal Information</h3>
                <ul className="text-[#FFDEDE] space-y-2 ml-4">
                  <li>• Name and contact information (email, phone number)</li>
                  <li>• Company and job title information</li>
                  <li>• Account credentials and preferences</li>
                  <li>• Communication records and support interactions</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Team Analytics Data</h3>
                <ul className="text-[#FFDEDE] space-y-2 ml-4">
                  <li>• Team collaboration patterns and communication data</li>
                  <li>• Project timelines and productivity metrics</li>
                  <li>• Creative momentum and performance indicators</li>
                  <li>• Workflow optimization insights</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Technical Information</h3>
                <ul className="text-[#FFDEDE] space-y-2 ml-4">
                  <li>• Device information and browser data</li>
                  <li>• IP addresses and location data</li>
                  <li>• Usage patterns and feature interactions</li>
                  <li>• Performance and error logs</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Eye className="h-6 w-6 text-[#FF0B55] mr-3" />
              How We Use Your Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Service Delivery</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Provide AI-powered team analytics</li>
                  <li>• Generate insights and recommendations</li>
                  <li>• Optimize team performance</li>
                  <li>• Deliver personalized experiences</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Communication</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Send important service updates</li>
                  <li>• Provide customer support</li>
                  <li>• Share product improvements</li>
                  <li>• Respond to inquiries</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Security & Compliance</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Protect against fraud and abuse</li>
                  <li>• Ensure platform security</li>
                  <li>• Comply with legal obligations</li>
                  <li>• Maintain service quality</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Improvement</h3>
                <ul className="text-[#FFDEDE] space-y-2 text-sm">
                  <li>• Enhance AI algorithms</li>
                  <li>• Develop new features</li>
                  <li>• Analyze usage patterns</li>
                  <li>• Improve user experience</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Security */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Lock className="h-6 w-6 text-[#FF0B55] mr-3" />
              Data Security & Protection
            </h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Technical Safeguards</h3>
                  <ul className="text-[#FFDEDE] space-y-2 text-sm">
                    <li>• End-to-end encryption for data transmission</li>
                    <li>• Advanced encryption at rest (AES-256)</li>
                    <li>• Multi-factor authentication</li>
                    <li>• Regular security audits and penetration testing</li>
                    <li>• Secure cloud infrastructure (AWS/SOC 2 compliant)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Organizational Measures</h3>
                  <ul className="text-[#FFDEDE] space-y-2 text-sm">
                    <li>• Limited access on need-to-know basis</li>
                    <li>• Employee background checks and training</li>
                    <li>• Data processing agreements with vendors</li>
                    <li>• Incident response procedures</li>
                    <li>• Regular privacy impact assessments</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Your Rights */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Users className="h-6 w-6 text-[#FF0B55] mr-3" />
              Your Privacy Rights
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(255,222,222,0.02))'}}>
                  <h3 className="text-lg font-semibold text-white mb-2">Access & Portability</h3>
                  <p className="text-[#FFDEDE] text-sm">Request access to your personal data and receive it in a portable format.</p>
                </div>
                <div className="p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(255,222,222,0.02))'}}>
                  <h3 className="text-lg font-semibold text-white mb-2">Correction</h3>
                  <p className="text-[#FFDEDE] text-sm">Update or correct inaccurate personal information in your account.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(255,222,222,0.02))'}}>
                  <h3 className="text-lg font-semibold text-white mb-2">Deletion</h3>
                  <p className="text-[#FFDEDE] text-sm">Request deletion of your personal data, subject to legal requirements.</p>
                </div>
                <div className="p-4 rounded-xl border border-[#FF0B55]/20" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.05), rgba(255,222,222,0.02))'}}>
                  <h3 className="text-lg font-semibold text-white mb-2">Opt-out</h3>
                  <p className="text-[#FFDEDE] text-sm">Unsubscribe from marketing communications and control data processing preferences.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section className="backdrop-blur-xl rounded-3xl p-8 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <h2 className="text-2xl font-bold text-white mb-6">Contact Us</h2>
            <div className="space-y-4">
              <p className="text-[#FFDEDE] leading-relaxed">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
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

export default PrivacyPolicy;
