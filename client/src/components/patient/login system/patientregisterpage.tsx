import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiCalendar, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheck } from 'react-icons/fi';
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
      // Backend always requires verification
      // setVerificationInfo({
      //   channel: resp.verificationChannel,
      //   masked: resp.maskedValue,
      // });
      // setResendTimer(30);
      // setMessage({ text: `OTP sent to ${resp.maskedValue}`, type: 'info' });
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

  // -------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <motion.div
              className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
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
          {/* ---------- VERIFICATION SCREEN ---------- */}
          {verificationInfo ? (
            <motion.div
              key="verify"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-md mx-auto"
            >
              <div className="p-8">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white shadow-lg">
                    <FiCheck className="text-2xl" />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
                  Verify Your {verificationInfo.channel === 'email' ? 'Email' : 'Phone'}
                </h2>
                <p className="text-center text-gray-600 mb-6">
                  We sent a 6-digit code to <span className="font-medium text-blue-600">{verificationInfo.masked}</span>
                </p>

                <div className="space-y-4">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="w-full px-4 py-3 text-center text-xl font-mono tracking-widest rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="______"
                    maxLength={6}
                  />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleVerify}
                    disabled={otp.length !== 6 || isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Verifying...' : 'Verify Account'} <FiArrowRight className="ml-2 inline" />
                  </motion.button>

                  <button
                    onClick={handleResend}
                    disabled={resendTimer > 0}
                    className={`w-full text-center font-medium py-2 ${resendTimer > 0 ? 'text-gray-400' : 'text-blue-600 hover:text-blue-800'}`}
                  >
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ---------- REGISTRATION FORM ---------- */
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white shadow-xl rounded-2xl overflow-hidden"
            >
              <div className="p-6 sm:p-8 lg:p-10">

                {/* Message */}
                {message.text && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-6 p-4 rounded ${message.type === 'error' ? 'bg-red-50 border-l-4 border-red-500 text-red-700' :
                      message.type === 'success' ? 'bg-green-50 border-l-4 border-green-500 text-green-700' :
                        'bg-blue-50 border-l-4 border-blue-500 text-blue-700'}`}
                  >
                    {message.text}
                  </motion.div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                  {/* ==== PERSONAL ==== */}
                  <div className="border-b border-gray-200 pb-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                      <span className="bg-blue-100 text-blue-800 p-2 rounded-full mr-3"><FiUser className="h-5 w-5" /></span>
                      Personal Information
                    </h2>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {/* Full Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            {...formRegister('fullName', {
                              required: 'Full name is required',
                              minLength: { value: 2, message: 'Minimum 2 characters' },
                            })}
                            className={`pl-10 w-full rounded-lg border ${errors.fullName ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} shadow-sm`}
                          />
                          <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                        {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>}
                      </div>

                      {/* DOB */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date of Birth <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            {...formRegister('dateOfBirth', {
                              required: 'DOB required',
                              validate: v => new Date(v) <= new Date() || 'Cannot be future',
                            })}
                            max={new Date().toISOString().split('T')[0]}
                            className={`pl-10 w-full rounded-lg border ${errors.dateOfBirth ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} shadow-sm`}
                          />
                          <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                        {errors.dateOfBirth && <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth.message}</p>}
                      </div>

                      {/* Gender */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Gender <span className="text-red-500">*</span>
                        </label>
                        <select
                          {...formRegister('gender', { required: 'Gender required' })}
                          className={`w-full rounded-lg border ${errors.gender ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} shadow-sm`}
                        >
                          <option value="">Select</option>
                          <option>Male</option>
                          <option>Female</option>
                          <option>Non-binary</option>
                          <option>Other</option>
                          <option>Prefer not to say</option>
                        </select>
                        {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>}
                      </div>
                    </div>
                  </div>

                  {/* ==== CONTACT ==== */}
                  <div className="border-b border-gray-200 pb-8">
                    <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                      <span className="bg-blue-100 text-blue-800 p-2 rounded-full mr-3"><FiMail className="h-5 w-5" /></span>
                      Contact Information
                    </h2>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <div className="relative">
                          <input
                            type="email"
                            {...formRegister('email', {
                              pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' },
                            })}
                            className={`pl-10 w-full rounded-lg border ${errors.email ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} shadow-sm`}
                          />
                          <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <div className="relative">
                          <input
                            type="tel"
                            {...formRegister('phone', {
                              pattern: { value: /^[0-9]{10,15}$/, message: '10-15 digits' },
                            })}
                            className={`pl-10 w-full rounded-lg border ${errors.phone ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} shadow-sm`}
                          />
                          <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        </div>
                        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
                      </div>

                      {/* Password */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            {...formRegister('password', {
                              required: 'Password required',
                              minLength: { value: 8, message: '≥8 chars' },
                              pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                message: 'Upper, lower, digit, special char',
                              },
                            })}
                            className={`pl-10 pr-10 w-full rounded-lg border ${errors.password ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} shadow-sm`}
                          />
                          <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                          </button>
                        </div>
                        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Confirm Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            {...formRegister('confirmPassword', {
                              required: 'Confirm password',
                              validate: v => v === watchPassword || 'Passwords do not match',
                            })}
                            className={`pl-10 pr-10 w-full rounded-lg border ${errors.confirmPassword ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'} shadow-sm`}
                          />
                          <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                          </button>
                        </div>
                        {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>}
                      </div>
                    </div>

                    {/* Email-or-Phone warning */}
                    {!watchEmail?.trim() && !watchPhone?.trim() && (
                      <p className="mt-2 text-sm text-red-600">Either email or phone is required</p>
                    )}
                  </div>

                  {/* ==== SUBMIT ==== */}
                  <div className="pt-6 flex flex-col sm:flex-row justify-between gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting || !isValid || (!watchEmail?.trim() && !watchPhone?.trim())}
                      className="order-2 sm:order-1 w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium py-3 px-6 rounded-lg shadow-md hover:shadow-lg disabled:opacity-50"
                    >
                      {isSubmitting ? 'Creating…' : 'Complete Registration'} <FiArrowRight className="ml-2 inline" />
                    </motion.button>

                    <motion.a
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      href="/patient/login"
                      className="order-1 sm:order-2 w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50"
                    >
                      Already have an account? Login
                    </motion.a>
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