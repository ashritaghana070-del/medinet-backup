import { useState } from 'react';
import { Calendar, Clock, HeartPulse, Baby, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PregnancyDueDateCalculator = () => {
  const navigate = useNavigate();
  const [lastPeriodDate, setLastPeriodDate] = useState('');
  const [dueDate, setDueDate] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(null);
  const [trimester, setTrimester] = useState(null);

  const calculateDueDate = () => {
    if (!lastPeriodDate) return;

    const lastPeriod = new Date(lastPeriodDate);
    const dueDateObj = new Date(lastPeriod);
    dueDateObj.setDate(dueDateObj.getDate() + 280); // 40 weeks from LMP
    
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastPeriod.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7);
    
    setDueDate(dueDateObj.toLocaleDateString());
    setCurrentWeek(weeks > 40 ? 40 : weeks);
    setTrimester(
      weeks < 13 ? '1st' :
      weeks < 27 ? '2nd' : '3rd'
    );
  };

  return (
    <section className="w-full bg-gradient-to-br from-pink-50 to-purple-50 py-12 md:py-16 rounded-2xl shadow-sm">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button and Header */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="mr-4 p-2 rounded-full hover:bg-pink-100 transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5 text-pink-600" />
          </button>
          <div className="text-center flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Pregnancy Due Date Calculator
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Estimate your baby's due date and track your pregnancy progress
            </p>
          </div>
          {/* Empty div for balance since we have the back button on the left */}
          <div className="w-9"></div>
        </div>

        {/* Rest of the component remains the same */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Calculator Form */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-pink-500" />
                First day of last menstrual period
              </label>
              <input
                type="date"
                value={lastPeriodDate}
                onChange={(e) => setLastPeriodDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={calculateDueDate}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-pink-600 hover:to-purple-700 transition-all shadow-md"
            >
              Calculate Due Date
            </button>

            {dueDate && (
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg">
                  <div className="flex items-center">
                    <Baby className="w-5 h-5 text-pink-600 mr-3" />
                    <span className="font-medium text-gray-700">Due Date</span>
                  </div>
                  <span className="font-bold text-pink-600">{dueDate}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-purple-600 mr-3" />
                      <span className="font-medium text-gray-700">Current Week</span>
                    </div>
                    <span className="font-bold text-purple-600">{currentWeek}</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-lg">
                    <div className="flex items-center">
                      <HeartPulse className="w-5 h-5 text-indigo-600 mr-3" />
                      <span className="font-medium text-gray-700">Trimester</span>
                    </div>
                    <span className="font-bold text-indigo-600">{trimester}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center">
                <svg className="w-5 h-5 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                How It Works
              </h3>
              <p className="text-gray-600 mb-4">
                The calculator uses Naegele's rule: Due date = LMP + 280 days (40 weeks).
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-pink-500 mr-2">•</span>
                  <span>1st trimester: Weeks 1-12</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>2nd trimester: Weeks 13-26</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">•</span>
                  <span>3rd trimester: Weeks 27-40</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center">
                <svg className="w-5 h-5 text-pink-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Next Steps
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="bg-pink-100 text-pink-600 rounded-full p-1 mr-3">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  </span>
                  <span>Schedule your first prenatal visit</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-pink-100 text-pink-600 rounded-full p-1 mr-3">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  </span>
                  <span>Start taking prenatal vitamins</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-pink-100 text-pink-600 rounded-full p-1 mr-3">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                  </span>
                  <span>Download our pregnancy tracking app</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PregnancyDueDateCalculator;