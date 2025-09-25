import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiCalendar, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheck } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { register as registerUser, verify, resendVerification } from '../services/authService';

interface RegisterPayload {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Other' | 'Prefer not to say';
}

interface ResendVerificationPayload {
  email?: string;
  phone?: string;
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

type VerificationMethod = {
  type: 'email' | 'phone';
  value: string;
  sentTo: string;
};

const PatientRegistration = () => {
  const { 
    register: formRegister, 
    handleSubmit, 
    watch, 
    formState: { errors, isValid } 
  } = useForm<FormData>({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      dateOfBirth: '',
      gender: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    }
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [verificationRequired, setVerificationRequired] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState<VerificationMethod | null>(null);
  const [verificationCode, setVerificationCode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'error' | 'info' | 'success' }>({ text: '', type: 'info' });
  const [timeLeft, setTimeLeft] = useState(30);

  const navigate = useNavigate();
  const watchEmail = watch('email');
  const watchPhone = watch('phone');
  const watchPassword = watch('password');

  // Custom validation for email or phone requirement
  const validateEmailOrPhone = () => {
    const email = watchEmail?.trim();
    const phone = watchPhone?.trim();
    return !!email || !!phone;
  };

  useEffect(() => {
    if (timeLeft > 0 && verificationRequired) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, verificationRequired]);

   const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setMessage({ text: '', type: 'info' });
    
    // Validate that at least one of email or phone is provided
    if (!data.email?.trim() && !data.phone?.trim()) {
      setMessage({ text: 'Either email or phone is required', type: 'error' });
      setIsSubmitting(false);
      return;
    }

    const payload: RegisterPayload = {
      fullName: data.fullName.trim(),
      email: data.email?.trim() || undefined,
      phone: data.phone?.trim() || undefined,
      password: data.password,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender as RegisterPayload['gender'],
    };

    try {
      const response = await registerUser(payload);
      
      // Check if verification is required
      if (response.data?.patient?.isVerified) {
        setSubmitSuccess(true);
        setMessage({ text: 'Registration successful!', type: 'success' });
        setTimeout(() => navigate("/patient-login"), 1500);
      } else {
        setVerificationRequired(true);
        const verificationType = data.email ? "email" : "phone";
        const verificationValue = data.email || data.phone;
        
        setVerificationMethod({
          type: verificationType,
          value: verificationValue,
          sentTo: verificationValue // Fixed this line
        });
        
        setMessage({ 
          text: `Verification code sent to your ${verificationType}`, 
          type: 'info' 
        });
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";
      setMessage({ 
        text: errorMessage, 
        type: "error" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerification = async () => {
    if (!verificationCode || verificationCode.length !== 6) {
      setMessage({ text: 'Please enter a valid 6-digit verification code', type: 'error' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await verify(verificationCode);
      
      setSubmitSuccess(true);
      setVerificationRequired(false);
      setVerificationCode('');
      setMessage({ text: 'Verification successful!', type: 'success' });
      
      setTimeout(() => navigate("/patient/login"), 1500);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Verification successful.";
      setMessage({ 
        text: errorMessage, 
        type: "error" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    if (!verificationMethod || timeLeft > 0) return;

    try {
      const payload: ResendVerificationPayload = {};
      
      if (verificationMethod.type === "email") {
        payload.email = verificationMethod.value;
      } else {
        payload.phone = verificationMethod.value;
      }
      
      await resendVerification(payload);
      setTimeLeft(30);
      setMessage({ text: "New verification code sent", type: "info" });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Failed to resend code. Please try again.";
      setMessage({ 
        text: errorMessage, 
        type: "error" 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header with animated logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <motion.div 
              className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <FiUser className="text-white text-xl" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Patient Registration
            </span>
          </h1>
          <p className="mt-3 text-lg text-gray-600 max-w-md mx-auto">
            Join our healthcare network and take control of your medical journey
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {verificationRequired ? (
            <motion.div
              key="verification"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-md mx-auto"
            >
              <div className="p-8">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white shadow-lg">
                    <FiCheck className="text-2xl" />
                  </div>
                </div>
                
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
                  Verify Your {verificationMethod?.type}
                </h2>
                <p className="text-center text-gray-600 mb-6">
                  We've sent a 6-digit code to <span className="font-medium text-blue-600">{verificationMethod?.value}</span>
                </p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Verification Code
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="w-full px-4 py-3 text-center text-xl font-mono tracking-widest rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="______"
                        maxLength={6}
                      />
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleVerification}
                    disabled={verificationCode.length !== 6 || isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Verifying...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        Verify Account <FiArrowRight className="ml-2" />
                      </span>
                    )}
                  </motion.button>
                  
                  <button
                    onClick={handleResendVerification}
                    disabled={timeLeft > 0}
                    className={`w-full text-center ${timeLeft > 0 ? 'text-gray-400' : 'text-blue-600 hover:text-blue-800'} font-medium py-2 px-4 rounded-md transition-colors`}
                  >
                    {timeLeft > 0 ? `Resend in ${timeLeft}s` : 'Resend Code'}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="registration"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-white shadow-xl rounded-2xl overflow-hidden"
            >
              <div className="p-6 sm:p-8 lg:p-10">
                {submitSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 text-green-700 rounded"
                  >
                    <p>Registration successful! You can now log in to your account.</p>
                  </motion.div>
                )}

                {message.text && (
                  <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-6 p-4 ${message.type === 'error' ? 'bg-red-50 border-l-4 border-red-500 text-red-700' : message.type === 'success' ? 'bg-green-50 border-l-4 border-green-500 text-green-700' : 'bg-blue-50 border-l-4 border-blue-500 text-blue-700'} rounded`}
                  >
                    <p>{message.text}</p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  {/* Personal Information Section */}
                  <div className="border-b border-gray-200 pb-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                      <span className="bg-blue-100 text-blue-800 p-2 rounded-full mr-3">
                        <FiUser className="h-5 w-5" />
                      </span>
                      Personal Information
                    </h2>
                    
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            id="fullName"
                            {...formRegister("fullName", { 
                              required: "Full name is required",
                              minLength: {
                                value: 2,
                                message: "Name must be at least 2 characters"
                              },
                              maxLength: {
                                value: 50,
                                message: "Name cannot exceed 50 characters"
                              }
                            })}
                            className={`block w-full pl-10 pr-4 py-2 rounded-lg border ${errors.fullName ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} shadow-sm`}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <FiUser />
                          </div>
                        </div>
                        {errors.fullName && (
                          <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-2">
                          Date of Birth <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            id="dateOfBirth"
                            {...formRegister("dateOfBirth", { 
                              required: "Date of birth is required",
                              validate: (value) => {
                                const dob = new Date(value);
                                const today = new Date();
                                return dob <= today || "Date of birth cannot be in the future";
                              }
                            })}
                            className={`block w-full pl-10 pr-4 py-2 rounded-lg border ${errors.dateOfBirth ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} shadow-sm`}
                            max={new Date().toISOString().split('T')[0]}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <FiCalendar />
                          </div>
                        </div>
                        {errors.dateOfBirth && (
                          <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                          Gender <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="gender"
                          {...formRegister("gender", { required: "Gender is required" })}
                          className={`block w-full px-4 py-2 rounded-lg border ${errors.gender ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} shadow-sm`}
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Non-binary">Non-binary</option>
                          <option value="Other">Other</option>
                          <option value="Prefer not to say">Prefer not to say</option>
                        </select>
                        {errors.gender && (
                          <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Contact Information Section */}
                  <div className="border-b border-gray-200 pb-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                      <span className="bg-blue-100 text-blue-800 p-2 rounded-full mr-3">
                        <FiMail className="h-5 w-5" />
                      </span>
                      Contact Information
                    </h2>
                    
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            type="email"
                            id="email"
                            {...formRegister("email", { 
                              pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address"
                              }
                            })}
                            className={`block w-full pl-10 pr-4 py-2 rounded-lg border ${errors.email ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} shadow-sm`}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <FiMail />
                          </div>
                        </div>
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <div className="relative">
                          <input
                            type="tel"
                            id="phone"
                            {...formRegister("phone", { 
                              pattern: {
                                value: /^[0-9]{10,15}$/,
                                message: "Invalid phone number (10-15 digits)"
                              }
                            })}
                            className={`block w-full pl-10 pr-4 py-2 rounded-lg border ${errors.phone ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} shadow-sm`}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <FiPhone />
                          </div>
                        </div>
                        {errors.phone && (
                          <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                          Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            {...formRegister("password", {
                              required: "Password is required",
                              minLength: {
                                value: 8,
                                message: "Password must be at least 8 characters"
                              },
                              pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                message: "Must include uppercase, lowercase, number, and special character"
                              }
                            })}
                            className={`block w-full pl-10 pr-10 py-2 rounded-lg border ${errors.password ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} shadow-sm`}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <FiLock />
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                          >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                          </button>
                        </div>
                        {errors.password && (
                          <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                          Confirm Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            id="confirmPassword"
                            {...formRegister("confirmPassword", {
                              required: "Please confirm your password",
                              validate: (value) =>
                                value === watchPassword || "Passwords do not match"
                            })}
                            className={`block w-full pl-10 pr-10 py-2 rounded-lg border ${errors.confirmPassword ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'} shadow-sm`}
                          />
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            <FiLock />
                          </div>
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                          >
                            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                          </button>
                        </div>
                        {errors.confirmPassword && (
                          <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
                        )}
                      </div>
                    </div>
                    
                    {/* Email or Phone requirement validation */}
                    {!watchEmail?.trim() && !watchPhone?.trim() && (
                      <p className="mt-2 text-sm text-red-600">Either email or phone is required</p>
                    )}
                  </div>

                  {/* Form Submission */}
                  <div className="pt-6">
                    <div className="flex flex-col sm:flex-row justify-between space-y-4 sm:space-y-0 sm:space-x-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting || !isValid || (!watchEmail?.trim() && !watchPhone?.trim())}
                        className="w-full sm:w-auto order-2 sm:order-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Creating Account...
                          </span>
                        ) : (
                          <span className="flex items-center justify-center">
                            Complete Registration <FiArrowRight className="ml-2" />
                          </span>
                        )}
                      </motion.button>
                      
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href="/login"
                        className="w-full sm:w-auto order-1 sm:order-2 inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-lg shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        Already have an account? Login
                      </motion.a>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PatientRegistration;