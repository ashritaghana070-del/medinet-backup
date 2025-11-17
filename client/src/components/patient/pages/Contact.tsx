import { useState, useEffect } from "react";
import { Phone, MessageSquare, MapPin, Send, Loader2, Languages, HelpCircle, Paperclip, Voicemail, Facebook, Twitter, Instagram, Linkedin, Mail, Clock, Globe } from "lucide-react";
import Navbar from "../Navbar";

// Reusable Section Component
const Section = ({ title, subtitle, children, className, id }) => (
  <section id={id} className={`py-16 md:py-24 ${className || ''}`}>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {title && <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">{title}</h2>}
      {subtitle && <p className="text-xl text-gray-600 mb-12 md:mb-16 max-w-3xl mx-auto text-center">{subtitle}</p>}
      {children}
    </div>
  </section>
);

const ContactPage = () => {
  const [mounted, setMounted] = useState(false);
  const [language, setLanguage] = useState('en');
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isChatActive, setIsChatActive] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    { question: "How can I contact your team?", answer: "You can reach us via the live chat, email, phone, or the contact form below. We're available 24/7!" },
    { question: "What languages do you support?", answer: "We offer support in multiple languages, including English, Spanish, Hindi, French, and Chinese. Select your preferred language in the chat panel." },
    { question: "How do I subscribe to your newsletter?", answer: "Enter your email in the newsletter section below to stay updated with our latest news and offers." },
  ];

  useEffect(() => {
    setMounted(true);
    setChatMessages([
      { id: 1, sender: "Support Team", message: "Welcome to our Support Chat! How can we assist you today?", timestamp: new Date() },
    ]);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([...chatMessages, { id: chatMessages.length + 1, sender: "You", message: newMessage, timestamp: new Date() }]);
      setNewMessage('');
      setTimeout(() => {
        setChatMessages(prev => [...prev, { id: prev.length + 1, sender: "Support Team", message: "Thanks for your message! We'll respond shortly.", timestamp: new Date() }]);
      }, 1000);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(null), 3000);
    }, 1000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  if (!mounted) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mt-16"></div>
      <div className="bg-gradient-to-b from-slate-50 via-white to-blue-50 text-gray-900 min-h-screen">

        {/* Hero Section - Modern Gradient Design */}
        <Section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDEzNGgxMHYxMEgzNnptMjAgMGgxMHYxMEg1NnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
          <div className="relative max-w-5xl mx-auto text-center">
            <div className="inline-block mb-6 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-semibold">
              💬 24/7 Support Available
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-tight text-white">
              Let's Connect
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              Whether you have a question, feedback, or need support, we're here to help. Reach out through your preferred channel.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#contact-form" className="group px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl flex items-center gap-2">
                <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                Send Message
              </a>
              <a href="#live-chat" className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-full font-semibold text-lg hover:bg-white/20 transition-all flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Live Chat
              </a>
            </div>
          </div>
        </Section>

        {/* Quick Contact Cards */}
        <Section className="bg-white -mt-16 relative z-10">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
              <div className="bg-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Phone className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-3">Speak directly with our team</p>
              <a href="tel:+15551234567" className="text-blue-600 font-semibold hover:text-blue-700">(555) 123-4567</a>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-purple-100">
              <div className="bg-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Mail className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-3">Get a response within 24 hours</p>
              <a href="mailto:support@example.com" className="text-purple-600 font-semibold hover:text-purple-700">support@example.com</a>
            </div>
            
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-teal-100">
              <div className="bg-teal-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Clock className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Working Hours</h3>
              <p className="text-gray-600 mb-3">We're available 24/7</p>
              <p className="text-teal-600 font-semibold">Round the clock support</p>
            </div>
          </div>
        </Section>

        {/* Contact Form & Live Chat */}
        <Section id="contact-form" title="Get In Touch" subtitle="Send us a message or start a live chat conversation." className="bg-gradient-to-b from-gray-50 to-white">
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                    <Send className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">Send Us a Message</h3>
                </div>
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                      placeholder="How can we help you today?"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="group w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl py-4 font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-[1.02] shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        Send Message
                      </>
                    )}
                  </button>
                  {formStatus === 'success' && (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
                      <div className="bg-green-500 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-green-700 font-medium">Message sent successfully! We'll get back to you soon.</p>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Live Chat */}
            <div id="live-chat" className="lg:col-span-1">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden sticky top-24 border border-gray-100">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                      <MessageSquare className="h-6 w-6" /> Live Chat
                    </h3>
                    {isChatActive && (
                      <span className="flex items-center gap-2 text-white text-sm">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        Online
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-blue-100" />
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="flex-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                    >
                      <option value="en" className="text-gray-900">🇬🇧 English</option>
                      <option value="es" className="text-gray-900">🇪🇸 Spanish</option>
                      <option value="hi" className="text-gray-900">🇮🇳 Hindi</option>
                      <option value="fr" className="text-gray-900">🇫🇷 French</option>
                      <option value="zh" className="text-gray-900">🇨🇳 Chinese</option>
                    </select>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="h-72 bg-gray-50 rounded-2xl p-4 overflow-y-auto space-y-3 mb-4">
                    {chatMessages.map(msg => (
                      <div key={msg.id} className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-[80%] rounded-2xl p-3 ${
                          msg.sender === "You" 
                            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" 
                            : "bg-white shadow-md text-gray-900 border border-gray-100"
                        }`}>
                          <p className="text-xs font-semibold mb-1 opacity-70">{msg.sender}</p>
                          <p className="text-sm">{msg.message}</p>
                          <p className="text-xs opacity-60 mt-1">{new Date(msg.timestamp).toLocaleTimeString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="relative mb-3">
                    <textarea
                      placeholder="Type your message..."
                      rows={2}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                      className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 pr-12 text-sm placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="absolute right-2 bottom-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg h-9 w-9 flex items-center justify-center hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 py-2 transition-all">
                      <Paperclip className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">Attach</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 bg-white hover:bg-gray-50 py-2 transition-all">
                      <Voicemail className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-medium text-gray-700">Voice</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Location & Social Media */}
        <Section title="Visit Us" subtitle="Find our location or connect with us on social media." className="bg-white">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-xl p-8 border border-blue-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Our Location</h3>
              </div>
              <div className="space-y-3 mb-6">
                <p className="text-gray-700 font-medium">123 Business Avenue, Suite 100</p>
                <p className="text-gray-700">City, State, ZIP Code</p>
                <div className="flex items-center gap-2 text-gray-700">
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span>support@example.com</span>
                </div>
              </div>
              <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center shadow-inner">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 font-medium">Interactive Map</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-xl p-8 border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-purple-600 w-12 h-12 rounded-xl flex items-center justify-center">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Connect With Us</h3>
              </div>
              <p className="text-gray-600 mb-8 text-lg">
                Follow us on social media for updates, news, and exclusive content. Join our growing community!
              </p>
              <div className="grid grid-cols-2 gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:scale-105 border border-gray-100">
                  <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Facebook className="h-6 w-6 text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Facebook</p>
                  <p className="text-sm text-gray-500">@yourpage</p>
                </a>
                
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:scale-105 border border-gray-100">
                  <div className="bg-blue-400 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Twitter className="h-6 w-6 text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Twitter</p>
                  <p className="text-sm text-gray-500">@yourhandle</p>
                </a>
                
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:scale-105 border border-gray-100">
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Instagram className="h-6 w-6 text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">Instagram</p>
                  <p className="text-sm text-gray-500">@yourprofile</p>
                </a>
                
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all transform hover:scale-105 border border-gray-100">
                  <div className="bg-blue-700 w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Linkedin className="h-6 w-6 text-white" />
                  </div>
                  <p className="font-semibold text-gray-900">LinkedIn</p>
                  <p className="text-sm text-gray-500">@company</p>
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section title="Frequently Asked Questions" subtitle="Quick answers to common questions about our services." className="bg-gradient-to-b from-gray-50 to-white">
          <div className="space-y-4 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow">
                <button 
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                  </div>
                  <svg 
                    className={`h-6 w-6 text-gray-400 transition-transform ${expandedFaq === index ? 'rotate-180' : ''}`} 
                    viewBox="0 0 20 20" 
                    fill="currentColor"
                  >
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-gray-600 text-base leading-relaxed pl-14">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Newsletter Signup */}
        <Section className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0NGgxMHYxMEgzNnptMjAgMGgxMHYxMEg1NnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Stay in the Loop</h2>
            <p className="text-xl text-blue-100 mb-10">
              Subscribe to our newsletter for the latest updates, exclusive offers, and industry insights.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 rounded-xl border-0 bg-white/95 backdrop-blur-sm px-6 py-4 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-xl"
                required
              />
              <button
                type="submit"
                className="bg-white text-blue-600 rounded-xl px-8 py-4 font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Send className="h-5 w-5" /> Subscribe Now
              </button>
            </form>
            <p className="text-blue-100 text-sm mt-4">We respect your privacy. Unsubscribe anytime.</p>
          </div>
        </Section>
      </div>
    </div>
  );
};

export default ContactPage;