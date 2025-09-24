import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BMICalculator = () => {
  const navigate = useNavigate();
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [bmiCategory, setBmiCategory] = useState({ text: '', color: '' });
  const [unitSystem, setUnitSystem] = useState('metric');

  const calculateBMI = () => {
    if ((unitSystem === 'metric' && height && weight) || 
        (unitSystem === 'imperial' && height && weight)) {
      
      let bmiValue;
      
      if (unitSystem === 'metric') {
        const heightNum = parseFloat(height);
        const weightNum = parseFloat(weight);
        const heightInMeters = heightNum / 100;
        bmiValue = (weightNum / (heightInMeters * heightInMeters)).toFixed(1);
      } else {
        // Imperial: weight in pounds, height in inches
        const heightNum = parseFloat(height);
        const weightNum = parseFloat(weight);
        bmiValue = ((weightNum / (heightNum * heightNum)) * 703).toFixed(1);
      }
      
      setBmi(bmiValue);
      determineCategory(bmiValue);
    }
  };

  const determineCategory = (bmiValue) => {
    const value = parseFloat(bmiValue);
    if (value < 18.5) {
      setBmiCategory({ text: 'Underweight', color: 'bg-blue-500' });
    } else if (value >= 18.5 && value < 25) {
      setBmiCategory({ text: 'Normal weight', color: 'bg-green-500' });
    } else if (value >= 25 && value < 30) {
      setBmiCategory({ text: 'Overweight', color: 'bg-yellow-500' });
    } else {
      setBmiCategory({ text: 'Obese', color: 'bg-red-500' });
    }
  };

  const resetCalculator = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setBmiCategory({ text: '', color: '' });
  };

  const toggleUnitSystem = () => {
    setUnitSystem(unitSystem === 'metric' ? 'imperial' : 'metric');
    resetCalculator();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4"
    >
      <motion.div 
        initial={{ y: -20, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
      >
        {/* Header with Back Button */}
        <div className="bg-indigo-600 p-4 flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-indigo-700 transition-colors mr-2"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <h1 className="text-xl font-bold text-white">BMI Calculator</h1>
        </div>

        <div className="p-6">
          {/* Unit Toggle */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex justify-center mb-6"
          >
            <button
              onClick={toggleUnitSystem}
              className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-medium shadow-sm hover:bg-indigo-200 transition-colors"
            >
              Switch to {unitSystem === 'metric' ? 'Imperial' : 'Metric'} Units
            </button>
          </motion.div>
          
          {/* Input Fields */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <label className="block text-gray-700 mb-2 font-medium">
                {unitSystem === 'metric' ? 'Height (cm)' : 'Height (inches)'}
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={unitSystem === 'metric' ? 'Enter height in cm' : 'Enter height in inches'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-gray-700 mb-2 font-medium">
                {unitSystem === 'metric' ? 'Weight (kg)' : 'Weight (lbs)'}
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={unitSystem === 'metric' ? 'Enter weight in kg' : 'Enter weight in lbs'}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </motion.div>
            
            <motion.div 
              className="flex space-x-4 pt-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <button
                onClick={calculateBMI}
                className="flex-1 bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-all font-medium shadow-md hover:shadow-lg"
              >
                Calculate BMI
              </button>
              <button
                onClick={resetCalculator}
                className="flex-1 bg-gray-200 text-gray-800 py-3 px-4 rounded-lg hover:bg-gray-300 transition-all font-medium"
              >
                Reset
              </button>
            </motion.div>
          </div>
          
          {/* Results */}
          <AnimatePresence>
            {bmi && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-8 overflow-hidden"
              >
                <motion.div 
                  className={`p-6 rounded-lg ${bmiCategory.color} text-white text-center mb-4 shadow-md`}
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <h2 className="text-xl font-bold">Your BMI</h2>
                  <p className="text-5xl font-bold my-3">{bmi}</p>
                  <p className="text-lg font-medium">{bmiCategory.text}</p>
                </motion.div>
                
                <motion.div 
                  className="bg-gray-50 p-5 rounded-lg border border-gray-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="font-medium text-gray-800 mb-3 text-lg">BMI Categories:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <span className="w-4 h-4 bg-blue-500 rounded-full mr-3"></span>
                      <span>Underweight: BMI less than 18.5</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-4 h-4 bg-green-500 rounded-full mr-3"></span>
                      <span>Normal weight: BMI 18.5–24.9</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-4 h-4 bg-yellow-500 rounded-full mr-3"></span>
                      <span>Overweight: BMI 25–29.9</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-4 h-4 bg-red-500 rounded-full mr-3"></span>
                      <span>Obese: BMI 30 or greater</span>
                    </li>
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <motion.div 
            className="mt-6 text-sm text-gray-500 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p>BMI is a screening tool but not a diagnostic of body fatness or health.</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BMICalculator;