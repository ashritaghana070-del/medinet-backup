import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiCalendar, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheck, FiHeart, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { register, verify, resendVerification } from '../services/authService';

interface RegisterPayload {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Other' | 'Prefer not to say';
}

type FormData = {
  fullName: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
};

type VerificationInfo = {
  channel: 'email' | 'phone';
  masked: string;
};

const PatientRegistration = () => {
  const {
    register: formRegister,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<FormData>({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      dateOfBirth: '',
      gender: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificationInfo, setVerificationInfo] = useState<VerificationInfo | null>(null);
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'error' | 'info' | 'success' }>({ text: '', type: 'info' });
  const [resendTimer, setResendTimer] = useState(0);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const navigate = useNavigate();
  const watchEmail = watch('email');
  const watchPhone = watch('phone');
  const watchPassword = watch('password');

  // ---- Resend timer -------------------------------------------------
  useEffect(() => {
    if (resendTimer > 0) {
      const id = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [resendTimer]);

  // ---- Form submit --------------------------------------------------
  const onSubmit = async (data: FormData) => {
    console.log('Submitting', data);
    if (!data.email?.trim() && !data.phone?.trim()) {
      setMessage({ text: 'Either email or phone is required', type: 'error' });
      return;
    }

    setIsSubmitting(true);
    setMessage({ text: '', type: 'info' });

    const payload: RegisterPayload = {
      fullName: data.fullName.trim(),
      email: data.email?.trim() || undefined,
      phone: data.phone?.trim() || undefined,
      password: data.password,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender as RegisterPayload['gender'],
    };
    console.log("payload", payload);

    try {
      const { data: resp } = await register(payload);
      console.log("response", data);
      
      // Show success popup and redirect to login
      setShowSuccessPopup(true);
      setTimeout(() => {
        setShowSuccessPopup(false);
        navigate('/patient/login');
      }, 3000);
      
    } catch (err: any) {
      setMessage({
        text: err.response?.data?.message || 'Registration failed',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---- OTP verification --------------------------------------------
  const handleVerify = async () => {
    if (otp.length !== 6) {
      setMessage({ text: 'Enter a 6-digit OTP', type: 'error' });
      return;
    }
    setIsSubmitting(true);
    try {
      await verify(otp);
      setMessage({ text: 'Account verified! Redirecting…', type: 'success' });
      setTimeout(() => navigate('/patient-login'), 1500);
    } catch (err: any) {
      setMessage({
        text: err.response?.data?.message || 'Invalid OTP',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---- Resend OTP ---------------------------------------------------
  const handleResend = async () => {
    if (resendTimer > 0) return;
    try {
      const payload = verificationInfo?.channel === 'email'
        ? { email: watchEmail }
        : { phone: watchPhone };
      await resendVerification(payload);
      setResendTimer(30);
      setMessage({ text: 'New OTP sent', type: 'info' });
    } catch (err: any) {
      setMessage({
        text: err.response?.data?.message || 'Resend failed',
        type: 'error',
      });
    }
  };

  // ---- Close success popup ------------------------------------------
  const handleCloseSuccessPopup = () => {
    setShowSuccessPopup(false);
    navigate('/patient-login');
  };

  // -------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Success Popup */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full mx-auto shadow-2xl"
            >
              <div className="text-center">
                <motion.div
                  className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white shadow-lg mx-auto mb-6"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <FiCheck className="text-2xl" />
                </motion.div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Registration Successful!
                </h3>
                
                <p className="text-gray-600 mb-6">
                  Your account has been created successfully. You will be redirected to the login page shortly.
                </p>
                
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCloseSuccessPopup}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    Go to Login
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowSuccessPopup(false)}
                    className="flex-1 border-2 border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Stay Here
                  </motion.button>
                </div>
                
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="bg-green-500 h-2 rounded-full"
                      initial={{ width: '100%' }}
                      animate={{ width: '0%' }}
                      transition={{ duration: 3, ease: 'linear' }}
                      onAnimationComplete={handleCloseSuccessPopup}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto">
        
        {/* Enhanced Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              className="relative"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <FiHeart className="text-white text-2xl" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center shadow-lg">
                <FiUser className="text-white text-sm" />
              </div>
            </motion.div>
          </div>
          
          <motion.h1 
            className="text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Join Medinet+
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Begin your journey to better healthcare with our secure digital platform
          </motion.p>
          
          <motion.div 
            className="flex justify-center mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex space-x-2">
              {[1, 2, 3].map((item) => (
                <motion.div
                  key={item}
                  className="w-2 h-2 bg-blue-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: item * 0.3 }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Reduced Benefits Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-2xl h-full">
              <h3 className="text-xl font-bold mb-4">Why Join Medinet+?</h3>
              
              <div className="space-y-4">
                {[
                  { icon: '👨‍⚕️', title: '24/7 Doctor Access' },
                  { icon: '📱', title: 'Digital Records' },
                  { icon: '💊', title: 'Smart Reminders' },
                  { icon: '🔒', title: 'HIPAA Compliant' },
                  { icon: '🏥', title: '100+ Specialties' }
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <div className="text-xl flex-shrink-0">{benefit.icon}</div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">{benefit.title}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.div
                className="mt-6 p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <p className="text-blue-100 text-xs text-center">
                  "Transformative healthcare experience for my family"
                </p>
                <p className="text-white text-xs text-center mt-1 font-medium">- Sarah Chen</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Main Form - Increased width */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {/* ---------- VERIFICATION SCREEN ---------- */}
              {verificationInfo ? (
                <motion.div
                  key="verify"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
                >
                  <div className="p-8">
                    <div className="text-center mb-8">
                      <motion.div
                        className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white shadow-lg mx-auto mb-4"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <FiCheck className="text-2xl" />
                      </motion.div>
                      
                      <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        Verify Your Account
                      </h2>
                      <p className="text-gray-600">
                        We sent a 6-digit code to{' '}
                        <span className="font-semibold text-blue-600">{verificationInfo.masked}</span>
                      </p>
                    </div>

                    <div className="space-y-6 max-w-sm mx-auto">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
                          Enter Verification Code
                        </label>
                        <input
                          type="text"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          className="w-full px-4 py-4 text-center text-2xl font-mono tracking-widest rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                          placeholder="000000"
                          maxLength={6}
                        />
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleVerify}
                        disabled={otp.length !== 6 || isSubmitting}
                        className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                            />
                            Verifying...
                          </span>
                        ) : (
                          'Verify Account'
                        )}
                      </motion.button>

                      <div className="text-center">
                        <button
                          onClick={handleResend}
                          disabled={resendTimer > 0}
                          className={`font-medium py-2 px-4 rounded-lg transition-all ${resendTimer > 0 
                            ? 'text-gray-400 bg-gray-100' 
                            : 'text-blue-600 bg-blue-50 hover:bg-blue-100'}`}
                        >
                          {resendTimer > 0 ? `Resend code in ${resendTimer}s` : 'Resend verification code'}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* ---------- REGISTRATION FORM ---------- */
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
                >
                  <div className="p-8">
                    {/* Progress Steps */}
                    <div className="flex justify-center mb-8">
                      <div className="flex items-center space-x-4">
                        {['Personal', 'Contact', 'Security'].map((step, index) => (
                          <div key={step} className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-blue-500 flex items-center justify-center text-blue-600 font-semibold">
                              {index + 1}
                            </div>
                            <span className="ml-2 text-sm font-medium text-gray-700">{step}</span>
                            {index < 2 && <div className="w-12 h-0.5 bg-blue-200 mx-4" />}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    {message.text && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`mb-6 p-4 rounded-xl border-l-4 ${
                          message.type === 'error' 
                            ? 'bg-red-50 border-red-500 text-red-700' 
                            : message.type === 'success' 
                            ? 'bg-green-50 border-green-500 text-green-700' 
                            : 'bg-blue-50 border-blue-500 text-blue-700'
                        }`}
                      >
                        <div className="flex items-center">
                          <div className={`w-3 h-3 rounded-full mr-3 ${
                            message.type === 'error' ? 'bg-red-500' :
                            message.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                          }`} />
                          {message.text}
                        </div>
                      </motion.div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                      {/* ==== PERSONAL INFORMATION ==== */}
                      <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
                          <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                          {/* Full Name */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <input
                                type="text"
                                {...formRegister('fullName', {
                                  required: 'Full name is required',
                                  minLength: { value: 2, message: 'Minimum 2 characters' },
                                })}
                                className={`pl-11 w-full rounded-xl border-2 ${
                                  errors.fullName 
                                    ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-500' 
                                    : 'border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
                                } py-3 transition-all`}
                                placeholder="Enter your full name"
                              />
                              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                            </div>
                            {errors.fullName && (
                              <p className="text-sm text-red-600 flex items-center">
                                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                {errors.fullName.message}
                              </p>
                            )}
                          </div>

                          {/* Date of Birth */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Date of Birth <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <input
                                type="date"
                                {...formRegister('dateOfBirth', {
                                  required: 'Date of birth is required',
                                  validate: v => new Date(v) <= new Date() || 'Cannot be future date',
                                })}
                                max={new Date().toISOString().split('T')[0]}
                                className={`pl-11 w-full rounded-xl border-2 ${
                                  errors.dateOfBirth 
                                    ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-500' 
                                    : 'border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
                                } py-3 transition-all`}
                              />
                              <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                            </div>
                            {errors.dateOfBirth && (
                              <p className="text-sm text-red-600 flex items-center">
                                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                {errors.dateOfBirth.message}
                              </p>
                            )}
                          </div>

                          {/* Gender */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Gender <span className="text-red-500">*</span>
                            </label>
                            <select
                              {...formRegister('gender', { required: 'Please select your gender' })}
                              className={`w-full rounded-xl border-2 ${
                                errors.gender 
                                  ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-500' 
                                  : 'border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
                              } py-3 px-4 transition-all`}
                            >
                              <option value="">Select Gender</option>
                              <option>Male</option>
                              <option>Female</option>
                              <option>Non-binary</option>
                              <option>Other</option>
                              <option>Prefer not to say</option>
                            </select>
                            {errors.gender && (
                              <p className="text-sm text-red-600 flex items-center">
                                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                {errors.gender.message}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* ==== CONTACT & SECURITY ==== */}
                      <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-8 bg-gradient-to-b from-purple-500 to-indigo-600 rounded-full"></div>
                          <h2 className="text-2xl font-bold text-gray-900">Contact & Security</h2>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                          {/* Email */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                            <div className="relative">
                              <input
                                type="email"
                                {...formRegister('email', {
                                  pattern: { 
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, 
                                    message: 'Please enter a valid email address' 
                                  },
                                })}
                                className={`pl-11 w-full rounded-xl border-2 ${
                                  errors.email 
                                    ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-500' 
                                    : 'border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
                                } py-3 transition-all`}
                                placeholder="your@email.com"
                              />
                              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                            </div>
                            {errors.email && (
                              <p className="text-sm text-red-600 flex items-center">
                                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                {errors.email.message}
                              </p>
                            )}
                          </div>

                          {/* Phone */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">Phone Number</label>
                            <div className="relative">
                              <input
                                type="tel"
                                {...formRegister('phone', {
                                  pattern: { 
                                    value: /^[0-9]{10,15}$/, 
                                    message: 'Please enter 10-15 digit phone number' 
                                  },
                                })}
                                className={`pl-11 w-full rounded-xl border-2 ${
                                  errors.phone 
                                    ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-500' 
                                    : 'border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
                                } py-3 transition-all`}
                                placeholder="+1 (555) 000-0000"
                              />
                              <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                            </div>
                            {errors.phone && (
                              <p className="text-sm text-red-600 flex items-center">
                                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                {errors.phone.message}
                              </p>
                            )}
                          </div>

                          {/* Password */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <input
                                type={showPassword ? 'text' : 'password'}
                                {...formRegister('password', {
                                  required: 'Password is required',
                                  minLength: { value: 8, message: 'Minimum 8 characters' },
                                  pattern: {
                                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                    message: 'Include uppercase, lowercase, number & special character',
                                  },
                                })}
                                className={`pl-11 pr-11 w-full rounded-xl border-2 ${
                                  errors.password 
                                    ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-500' 
                                    : 'border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
                                } py-3 transition-all`}
                                placeholder="Create secure password"
                              />
                              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                              <button 
                                type="button" 
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                              >
                                {showPassword ? <FiEyeOff className="text-lg" /> : <FiEye className="text-lg" />}
                              </button>
                            </div>
                            {errors.password && (
                              <p className="text-sm text-red-600 flex items-center">
                                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                {errors.password.message}
                              </p>
                            )}
                          </div>

                          {/* Confirm Password */}
                          <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">
                              Confirm Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                {...formRegister('confirmPassword', {
                                  required: 'Please confirm your password',
                                  validate: v => v === watchPassword || 'Passwords do not match',
                                })}
                                className={`pl-11 pr-11 w-full rounded-xl border-2 ${
                                  errors.confirmPassword 
                                    ? 'border-red-300 focus:ring-2 focus:ring-red-100 focus:border-red-500' 
                                    : 'border-gray-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
                                } py-3 transition-all`}
                                placeholder="Re-enter your password"
                              />
                              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
                              <button 
                                type="button" 
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                              >
                                {showConfirmPassword ? <FiEyeOff className="text-lg" /> : <FiEye className="text-lg" />}
                              </button>
                            </div>
                            {errors.confirmPassword && (
                              <p className="text-sm text-red-600 flex items-center">
                                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                                {errors.confirmPassword.message}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Email-or-Phone warning */}
                        {!watchEmail?.trim() && !watchPhone?.trim() && (
                          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                            <p className="text-amber-700 text-sm flex items-center">
                              <span className="w-3 h-3 bg-amber-500 rounded-full mr-3"></span>
                              Please provide either an email address or phone number
                            </p>
                          </div>
                        )}
                      </div>

                      {/* ==== ACTION BUTTONS ==== */}
                      <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200">
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href="/patient/login"
                          className="order-1 sm:order-1 w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-400 transition-all font-medium"
                        >
                          Already have an account? 
                          <span className="text-blue-600 font-semibold ml-2">Sign In</span>
                        </motion.a>

                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          disabled={isSubmitting || !isValid || (!watchEmail?.trim() && !watchPhone?.trim())}
                          className="order-2 sm:order-2 w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center min-w-[200px]"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center">
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-3"
                              />
                              Creating Account...
                            </span>
                          ) : (
                            <>
                              Create Account
                              <FiArrowRight className="ml-3 text-lg" />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientRegistration;