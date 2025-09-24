
import React from 'react';
import FeatureCard from './FeatureCard';
import { MessageCircle, Search, AlertCircle, Heart, FileText, ShieldCheck, Scan, CreditCard, Hospital, Phone, Clock, Upload } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: MessageCircle,
      title: "AI Chatbot Support",
      description: "Get instant answers to your health queries with our 24/7 AI-powered healthcare assistant."
    },
    {
      icon: Search,
      title: "Symptom Checker",
      description: "Analyze your symptoms and get matched with the right specialists for your condition."
    },
    {
      icon: Heart,
      title: "Mental Health Support",
      description: "Track your mood patterns and access AI counseling for emotional well-being."
    },
    {
      icon: AlertCircle,
      title: "Emergency Services",
      description: "Quickly locate nearby emergency services and ambulance assistance when you need it most."
    },
    {
      icon: Scan,
      title: "Fake Medicine Scanner",
      description: "Verify the authenticity of your medications with our advanced scanning technology."
    },
    {
      icon: CreditCard,
      title: "Insurance Claims",
      description: "Process insurance claims seamlessly with one-click cashless claim processing."
    },
    {
      icon: FileText,
      title: "Report Management",
      description: "Store, access, and share your medical reports securely from anywhere."
    },
    {
      icon: ShieldCheck,
      title: "Data Security",
      description: "Your health data is protected with end-to-end encryption and strict privacy controls."
    },
    {
      icon: Hospital,
      title: "Hospital Network",
      description: "Access information about hospitals and clinics in your area with real-time availability."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-entrance">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Comprehensive Healthcare Solutions</h2>
          <p className="text-lg text-gray-600">
            Wellify brings together cutting-edge technology and healthcare expertise to provide you with a complete healthcare ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
