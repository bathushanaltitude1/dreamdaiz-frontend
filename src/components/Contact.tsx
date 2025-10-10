import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';

const Contact = () => {

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'support@dreamdaiz.com',
      secondary: 'We respond within 4 hours',
      color: 'purple',
      image: '/images/contact.png'
    },
    {
      icon: Phone,
      title: 'Call Us',
      primary: '0112 693 158',
      secondary: 'Mon-Fri, 9 AM - 6 PM PST',
      color: 'blue',
      image: '/images/contact (1).png'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      primary: 'Instant Support',
      secondary: 'Average response: 3 minutes',
      color: 'green',
      image: '/images/contact (2).png'
    }
  ];

  return (
    <section id="contact" className="pt-8 pb-24 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl animate-pulse" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full blur-3xl animate-pulse delay-1000" style={{background: 'linear-gradient(to right, rgba(207,15,71,0.2), rgba(255,222,222,0.1))'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 backdrop-blur-sm border border-[#FF0B55]/30 rounded-full px-6 py-3 mb-8" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
            <Send className="h-5 w-5 text-[#FF0B55]" />
            <span className="text-[#FFDEDE] font-semibold">Let's Connect</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            Ready to
            <span className="block bg-gradient-to-r from-[#FF0B55] via-[#CF0F47] to-[#FFDEDE] bg-clip-text text-transparent">
              Transform Your Team?
            </span>
          </h1>
          <p className="text-xl text-[#FFDEDE] max-w-3xl mx-auto leading-relaxed">
            Let's discuss how DreamDaiz can unlock your team's creative potential and drive breakthrough results. 
            Our experts are standing by to help you get started.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon;
            return (
              <div key={index} className="group backdrop-blur-xl rounded-3xl overflow-hidden border border-[#FF0B55]/30 hover:border-[#FF0B55]/50 transition-all duration-500 hover:transform hover:scale-105" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={method.image}
                    alt={method.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className="p-3 rounded-2xl border border-[#FF0B55]/30 backdrop-blur-sm" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                      <IconComponent className="h-6 w-6 text-[#FF0B55]" />
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3">{method.title}</h3>
                  <p className="text-xl font-semibold text-[#FFDEDE] mb-2">{method.primary}</p>
                  <p className="text-[#FFDEDE]">{method.secondary}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="backdrop-blur-xl rounded-3xl p-10 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 rounded-2xl border border-[#FF0B55]/30" style={{background: 'linear-gradient(to right, rgba(255,11,85,0.2), rgba(255,222,222,0.1))'}}>
                <Mail className="h-6 w-6 text-[#FF0B55]" />
              </div>
              <h2 className="text-3xl font-bold text-white">Send us a Message</h2>
            </div>

            <form 
              action="https://formspree.io/f/mnngnyrb"
              method="POST"
              className="space-y-6"
            >
              {/* Hidden fields for Formspree */}
              <input type="hidden" name="_subject" value="New Contact Form Submission from DreamDaiz" />
              <input type="hidden" name="_next" value="https://dreamdaiz.com" />
              <input type="hidden" name="_captcha" value="false" />
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#FFDEDE] font-semibold mb-3">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-black/50 border border-[#FF0B55]/30 rounded-xl px-6 py-4 text-white placeholder-[#FFDEDE] focus:border-[#FF0B55] focus:outline-none transition-colors text-lg"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-[#FFDEDE] font-semibold mb-3">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-black/50 border border-[#FF0B55]/30 rounded-xl px-6 py-4 text-white placeholder-[#FFDEDE] focus:border-[#FF0B55] focus:outline-none transition-colors text-lg"
                    placeholder="your.email@company.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#FFDEDE] font-semibold mb-3">Company</label>
                  <input
                    type="text"
                    name="company"
                    className="w-full bg-black/50 border border-[#FF0B55]/30 rounded-xl px-6 py-4 text-white placeholder-[#FFDEDE] focus:border-[#FF0B55] focus:outline-none transition-colors text-lg"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label className="block text-[#FFDEDE] font-semibold mb-3">Team Size</label>
                  <select
                    name="teamSize"
                    className="w-full bg-black/50 border border-[#FF0B55]/30 rounded-xl px-6 py-4 text-white focus:border-[#FF0B55] focus:outline-none transition-colors text-lg"
                  >
                    <option value="">Select team size</option>
                    <option value="1-10">1-10 members</option>
                    <option value="11-50">11-50 members</option>
                    <option value="51-200">51-200 members</option>
                    <option value="200+">200+ members</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#FFDEDE] font-semibold mb-3">Industry</label>
                <select
                  name="industry"
                  className="w-full bg-black/50 border border-[#FF0B55]/30 rounded-xl px-6 py-4 text-white focus:border-[#FF0B55] focus:outline-none transition-colors text-lg"
                >
                  <option value="">Select your industry</option>
                  <option value="technology">Technology</option>
                  <option value="design">Design & Creative</option>
                  <option value="marketing">Marketing & Advertising</option>
                  <option value="consulting">Consulting</option>
                  <option value="finance">Finance</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="education">Education</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-[#FFDEDE] font-semibold mb-3">Tell us about your goals</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="w-full bg-black/50 border border-[#FF0B55]/30 rounded-xl px-6 py-4 text-white placeholder-[#FFDEDE] focus:border-[#FF0B55] focus:outline-none transition-colors resize-none text-lg"
                  placeholder="What challenges is your team facing? What would success look like for you?"
                />
              </div>

              <button
                type="submit"
                className="w-full text-white py-5 px-8 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center space-x-3" style={{background: 'linear-gradient(to right, #FF0B55, #CF0F47)'}}
              >
                <Send className="h-6 w-6" />
                <span>Send Message</span>
              </button>
              
            </form>
          </div>

          {/* Additional Information */}
          <div className="space-y-8">
            {/* Success Stories Preview */}
            <div className="backdrop-blur-xl rounded-3xl p-10 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
              <h3 className="text-3xl font-bold text-white mb-8">Success Stories</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <img
                    src="/images/success stories.png"
                    alt="Success story"
                    className="w-16 h-16 rounded-xl object-cover border-2 border-[#FF0B55]/30"
                  />
                  <div>
                    <p className="text-[#FFDEDE] mb-2">
                      "DreamDaiz helped us increase our design team's output by 52% while improving quality."
                    </p>
                    <p className="text-[#FFDEDE] font-semibold">Sarah M., Design Director</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <img
                    src="/images/success .png"
                    alt="Success story"
                    className="w-16 h-16 rounded-xl object-cover border-2 border-[#FF0B55]/30"
                  />
                  <div>
                    <p className="text-[#FFDEDE] mb-2">
                      "The AI insights revealed patterns we never knew existed. Game-changing for our workflow."
                    </p>
                    <p className="text-[#FFDEDE] font-semibold">Mike R., Product Manager</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Info */}
            <div className="backdrop-blur-xl rounded-3xl p-10 border border-[#FF0B55]/30" style={{background: 'linear-gradient(to bottom right, rgba(255,11,85,0.1), rgba(0,0,0,0.8))'}}>
              <div className="flex items-center space-x-3 mb-6">
                <MapPin className="h-6 w-6 text-[#FF0B55]" />
                <h3 className="text-2xl font-bold text-white">Our Headquarters</h3>
              </div>
              
              <div className="space-y-4">
                <div className="text-center mb-4">
                  <p className="text-lg text-[#FFDEDE]">
                    <span className="font-semibold text-white">Colombo, Sri Lanka</span><br />
                    49 Flower Rd, Colombo 00700
                  </p>
                </div>
                
                <div className="rounded-2xl overflow-hidden border border-[#FF0B55]/30">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.123456789!2d79.8562!3d6.9271!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0x13b062106d9db0!2s49%20Flower%20Rd%2C%20Colombo%2000700%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1234567890123!5m2!1sen!2slk"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="DreamDaiz Headquarters - Colombo, Sri Lanka"
                  ></iframe>
                </div>
                
                <div className="pt-4 border-t border-[#FF0B55]/20">
                  <p className="text-sm text-[#FFDEDE] text-center">
                    Remote-first company serving customers across 35+ countries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;