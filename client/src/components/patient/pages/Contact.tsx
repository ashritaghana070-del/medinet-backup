import { useState, useEffect } from "react";
import { Phone, MessageSquare, MapPin, Send, Loader2, Languages, HelpCircle, Paperclip, Voicemail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Layout } from "./Layout";

// Reusable Section Component
const Section = ({ title, subtitle, children, className, id }) => (
  <section id={id} className={`py-12 md:py-16 ${className || ''}`}>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {title && <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">{title}</h2>}
      {subtitle && <p className="text-lg text-gray-600 mb-8 md:mb-12 max-w-3xl mx-auto text-center">{subtitle}</p>}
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

  const faqs = [
    { question: "How can I contact your team?", answer: "You can reach us via the live chat, email, phone, or the contact form below. We're available 24/7!" },
    { question: "What languages do you support?", answer: "We offer support in multiple languages, including English, Spanish, Hindi, French, and Chinese. Select your preferred language in the chat panel." },
    { question: "How do I subscribe to your newsletter?", answer: "Enter your email in the newsletter section below to stay updated with our latest news and offers." },
  ];

  useEffect(() => {
    setMounted(true);
    // Simulate chat initialization
    setChatMessages([
      { id: 1, sender: "Support Team", message: "Welcome to our Support Chat! How can we assist you today?", timestamp: new Date() },
    ]);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([...chatMessages, { id: chatMessages.length + 1, sender: "You", message: newMessage, timestamp: new Date() }]);
      setNewMessage('');
      // Simulate AI response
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
    return <div className="flex justify-center items-center min-h-screen"><Loader2 className="h-12 w-12 animate-spin text-blue-600" /></div>;
  }

  return (
    <Layout>
      <div className="bg-gradient-to-b from-gray-50 to-white text-gray-900">
        {/* Hero Section */}
        <Section className="bg-gradient-to-br from-blue-50 via-white to-teal-50 pt-20 md:pt-28 pb-12 md:pb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-600">
              Get in Touch with Us
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              We're here to help! Connect with our team through live chat, email, phone, or our contact form. Multilingual support available 24/7.
            </p>
          </div>
        </Section>

        {/* Contact Form & Live Chat */}
        <Section title="Reach Out" subtitle="Send us a message or chat with our support team." className="bg-gray-50">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Send Us a Message</h3>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="mt-1 w-full rounded-md border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="How can we assist you?"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="inline-flex items-center justify-center rounded-md bg-blue-600 text-white hover:bg-blue-700 w-full h-10 px-4 py-2 text-sm transition-colors disabled:bg-blue-400"
                  >
                    {formStatus === 'submitting' ? (
                      <Loader2 className="h-5 w-5 animate-spin mr-2" />
                    ) : (
                      <Send className="h-5 w-5 mr-2" />
                    )}
                    {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                  {formStatus === 'success' && (
                    <p className="text-green-600 text-sm text-center">Message sent successfully!</p>
                  )}
                </form>
              </div>
            </div>

            {/* Live Chat */}
            <div className="lg:col-span-1">
              <div className="shadow-xl sticky top-24 rounded-xl border bg-white">
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-2xl font-semibold flex items-center text-gray-900">
                    <MessageSquare className="mr-2 h-6 w-6 text-blue-600" /> Live Support Chat
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center mt-1">
                    {isChatActive ? (
                      <span className="text-green-600 flex items-center"><span className="h-2 w-2 bg-green-500 rounded-full mr-1"></span> Online 24/7</span>
                    ) : (
                      <span className="text-red-600 flex items-center"><span className="h-2 w-2 bg-red-500 rounded-full mr-1"></span> Offline</span>
                    )}
                  </p>
                </div>
                <div className="p-6 space-y-4">
                  <div className="relative">
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="hi">Hindi</option>
                      <option value="fr">French</option>
                      <option value="zh">Chinese</option>
                    </select>
                    <Languages className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                  </div>
                  <div className="h-64 bg-gray-50 rounded-lg p-3 overflow-y-auto space-y-3">
                    {chatMessages.map(msg => (
                      <div key={msg.id} className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-xs rounded-lg p-3 ${msg.sender === "You" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-900"}`}>
                          <p className="text-sm font-medium">{msg.sender}</p>
                          <p className="text-sm">{msg.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{new Date(msg.timestamp).toLocaleTimeString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="relative">
                    <textarea
                      placeholder="Type your message..."
                      rows={3}
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="absolute right-2 bottom-2 inline-flex items-center justify-center rounded-md bg-blue-600 text-white hover:bg-blue-700 h-8 w-8 transition-colors"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white hover:bg-gray-50 h-10 w-10 transition-colors">
                      <Paperclip className="h-5 w-5 text-gray-600" />
                    </button>
                    <button className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white hover:bg-gray-50 h-10 w-10 transition-colors">
                      <Voicemail className="h-5 w-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Location & Social Media */}
        <Section title="Find Us" subtitle="Visit us or connect through social media." className="bg-blue-50">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="mr-2 h-6 w-6 text-blue-600" /> Our Location
              </h3>
              <p className="text-gray-600 mb-4">
                123 Business Avenue, Suite 100<br />
                City, State, ZIP Code<br />
                Phone: (555) 123-4567<br />
                Email: support@example.com
              </p>
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">[Interactive Map Placeholder]</p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Follow Us</h3>
              <p className="text-gray-600 mb-4">Stay connected through our social media channels for updates and news.</p>
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md bg-blue-600 text-white hover:bg-blue-700 h-10 w-10 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md bg-blue-400 text-white hover:bg-blue-500 h-10 w-10 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md bg-pink-600 text-white hover:bg-pink-700 h-10 w-10 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-md bg-blue-800 text-white hover:bg-blue-900 h-10 w-10 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section title="Frequently Asked Questions" subtitle="Find answers to common questions about our services." className="bg-gray-50">
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                <button className="w-full p-6 text-lg font-semibold text-gray-900 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <HelpCircle className="mr-3 h-6 w-6 text-blue-600" />
                    {faq.question}
                  </div>
                  <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className="p-6 pt-0">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Newsletter Signup */}
        <Section title="Stay Updated" subtitle="Subscribe to our newsletter for the latest updates and offers." className="bg-blue-50">
          <div className="max-w-md mx-auto">
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 text-sm transition-colors"
              >
                <Send className="mr-2 h-4 w-4" /> Subscribe
              </button>
            </form>
          </div>
        </Section>
      </div>
    </Layout>
  );
};

export default ContactPage;