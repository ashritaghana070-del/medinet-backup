import React from 'react';

const WomenHealthPage = () => {
  return (
    <div className="min-h-screen bg-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-pink-800 mb-2">Women's Health</h1>
          <p className="text-pink-600">Comprehensive care for every life stage</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {/* Reproductive Health */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-pink-700 mb-3">Reproductive Health</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Menstrual health and disorders</li>
              <li>Contraception options</li>
              <li>Fertility awareness</li>
              <li>STI prevention</li>
            </ul>
          </div>
          
          {/* Breast Health */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-pink-700 mb-3">Breast Health</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Self-examination techniques</li>
              <li>Mammogram guidelines</li>
              <li>Common breast conditions</li>
              <li>Lactation support</li>
            </ul>
          </div>
          
          {/* Pregnancy */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-pink-700 mb-3">Pregnancy & Postpartum</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Prenatal care timeline</li>
              <li>Nutrition during pregnancy</li>
              <li>Postpartum recovery</li>
              <li>Postpartum depression awareness</li>
            </ul>
          </div>
          
          {/* Menopause */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-pink-700 mb-3">Menopause Management</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Symptom relief strategies</li>
              <li>Hormone therapy options</li>
              <li>Bone health considerations</li>
              <li>Cardiovascular changes</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-pink-700 mb-3">Preventive Screenings</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-medium text-pink-600">Recommended Tests</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 mt-2">
                <li>Pap smears (21-65 years)</li>
                <li>Mammograms (40+ years)</li>
                <li>Bone density (65+ years)</li>
                <li>Cholesterol checks (20+ years)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-pink-600">Mental Health</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 mt-2">
                <li>Anxiety and depression screening</li>
                <li>Stress management techniques</li>
                <li>Work-life balance strategies</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WomenHealthPage;