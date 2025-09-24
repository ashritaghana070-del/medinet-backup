import React from 'react';

const MenHealthPage = () => {
  return (
    <div className="min-h-screen bg-green-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-green-800 mb-2">Men's Health</h1>
          <p className="text-green-600">Proactive care for lifelong wellness</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          {/* Heart Health */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-green-700 mb-3">Heart Disease Prevention</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Blood pressure monitoring</li>
              <li>Cholesterol management</li>
              <li>Exercise recommendations</li>
              <li>Smoking cessation</li>
            </ul>
          </div>
          
          {/* Prostate Health */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-green-700 mb-3">Prostate Health</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>PSA testing guidelines</li>
              <li>Benign prostatic hyperplasia</li>
              <li>Prostate cancer screening</li>
              <li>Dietary considerations</li>
            </ul>
          </div>
          
          {/* Testosterone */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-green-700 mb-3">Testosterone & Aging</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Signs of low testosterone</li>
              <li>Treatment options</li>
              <li>Natural boosting strategies</li>
              <li>Impact on mental health</li>
            </ul>
          </div>
          
          {/* Cancer Screenings */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-green-700 mb-3">Cancer Screenings</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Colonoscopy (45+ years)</li>
              <li>Skin cancer checks</li>
              <li>Lung cancer screening (smokers)</li>
              <li>Testicular self-exams</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-green-700 mb-3">Mental Health & Wellness</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-medium text-green-600">Breaking the Stigma</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 mt-2">
                <li>Recognizing depression</li>
                <li>Seeking help is strength</li>
                <li>Workplace stress management</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-green-600">Fitness & Nutrition</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 mt-2">
                <li>Strength training benefits</li>
                <li>Protein requirements</li>
                <li>Heart-healthy diets</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenHealthPage;