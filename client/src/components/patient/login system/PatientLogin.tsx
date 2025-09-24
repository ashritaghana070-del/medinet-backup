import { useState, useEffect } from "react";
import { login, verify, resendVerification } from "../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiLock,
  FiPhone,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiUser,
} from "react-icons/fi";
import { BiCheckShield, BiErrorCircle } from "react-icons/bi";
import { IoMdClose } from "react-icons/io";

const Login = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [loginMethod, setLoginMethod] = useState<"email" | "phone">("email");
  const [verificationStep, setVerificationStep] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [message, setMessage] = useState<{ text: string; type?: "error" | "success" | "info" }>({ text: "" });
  const navigate = useNavigate();

  // Timer for OTP resend
  useEffect(() => {
    if (timeLeft > 0 && verificationStep) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, verificationStep]);

  const validateIdentifier = (value: string, method: "email" | "phone") => {
    if (method === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    return /^[0-9]{10,15}$/.test(value.replace(/\D/g, ""));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setMessage({ text: "Please fill in all required fields", type: "error" });
      return;
    }
    if (!validateIdentifier(identifier, loginMethod)) {
      setMessage({ text: `Please enter a valid ${loginMethod === "email" ? "email address" : "phone number"}`, type: "error" });
      return;
    }
    setIsLoading(true);
    setMessage({ text: "", type: undefined });
    try {
      const loginIdentifier = loginMethod === "phone" ? identifier.replace(/\D/g, "") : identifier.trim().toLowerCase();
      const response = await login({ identifier: loginIdentifier, password });
      console.log(`[${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}] Login response:`, response.data);
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      if (response.data.patient?.isVerified) {
        setMessage({ text: "Login successful! Redirecting...", type: "success" });
        setTimeout(() => navigate("/"), 1500);
      } else {
        setVerificationStep(true);
        setTimeLeft(30); // Reset timer
        setMessage({ text: `Verification code sent to your ${loginMethod}`, type: "info" });
      }
    } catch (error: any) {
      console.error(`[${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}] Login error:`, error.response?.data || error.message);
      setMessage({ text: error.response?.data?.message || "Login failed. Please check your credentials.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verificationCode) {
      setMessage({ text: "Please enter the OTP", type: "error" });
      return;
    }
    setIsLoading(true);
    setMessage({ text: "", type: undefined });
    try {
      await verify(verificationCode);
      setMessage({ text: "Verification successful! Redirecting...", type: "success" });
      setTimeout(() => navigate("/patient-profile"), 1500);
    } catch (error: any) {
      console.error(`[${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}] Verification error:`, error.response?.data || error.message);
      setMessage({ text: error.response?.data?.message || "Verification failed. Please try again.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const resendCode = async () => {
    setIsLoading(true);
    setMessage({ text: "", type: undefined });
    try {
      const payload = loginMethod === "email" ? { email: identifier } : { phone: identifier.replace(/\D/g, "") };
      await resendVerification(payload);
      setTimeLeft(30); // Reset timer
      setMessage({ text: `New OTP sent to your ${loginMethod}`, type: "info" });
    } catch (error: any) {
      console.error(`[${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}] Resend OTP error:`, error.response?.data || error.message);
      setMessage({ text: error.response?.data?.message || "Failed to resend OTP.", type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  // Floating particles background component
  const floatingParticles = (
    <div className="absolute inset-0">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-blue-300 opacity-20"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            x: [null, Math.random() * window.innerWidth],
            y: [null, Math.random() * window.innerHeight],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? "dark bg-gray-900"
          : "bg-gradient-to-br from-blue-50 to-indigo-50"
      }`}
    >
      {/* Floating particles background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {floatingParticles}
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col lg:flex-row items-center justify-center min-h-screen">
        {/* Left side - Branding and features */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-12 px-4"
        >
          <div className="flex items-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
              <FiUser className="text-white text-2xl" />
            </div>
            <h1 className="ml-3 text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              MediNet+
            </h1>
          </div>

          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Secure
            </span>{" "}
            <span className="dark:text-white text-gray-800">Health</span>{" "}
            <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">
              Access
            </span>
          </motion.h1>

          <motion.p
            className={`text-xl mb-8 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Your personalized healthcare portal with advanced security and
            seamless experience.
          </motion.p>

          <motion.div
            className="space-y-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {[
              "End-to-end encrypted data",
              "Real-time health monitoring",
              "Multi-factor security",
            ].map((feature, index) => (
              <div key={index} className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mr-3">
                  <BiCheckShield className="text-blue-600 dark:text-blue-400" />
                </div>
                <span
                  className={isDarkMode ? "text-gray-300" : "text-gray-700"}
                >
                  {feature}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - Login form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`lg:w-1/2 max-w-md w-full ${
            isDarkMode ? "bg-gray-800" : "bg-white"
          } rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl`}
        >
          <div className="p-8">
            <AnimatePresence mode="wait">
              {!verificationStep ? (
                <motion.div
                  key="login-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-semibold dark:text-white text-gray-800">
                      Patient Login
                    </h2>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 flex items-center justify-center text-white shadow-lg">
                      <FiUser className="text-xl" />
                    </div>
                  </div>

                  {/* Message alert */}
                  {message.text && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mb-6 p-3 rounded-lg flex items-center ${
                        message.type === "error"
                          ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                          : message.type === "success"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                          : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                      }`}
                    >
                      {message.type === "error" ? (
                        <BiErrorCircle className="mr-2 text-lg" />
                      ) : (
                        <BiCheckShield className="mr-2 text-lg" />
                      )}
                      <span>{message.text}</span>
                      <button
                        onClick={() =>
                          setMessage({ text: "", type: undefined })
                        }
                        className="ml-auto text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                      >
                        <IoMdClose />
                      </button>
                    </motion.div>
                  )}

                  {/* Login method selector */}
                  <div className="flex mb-6 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 p-1">
                    {[
                      { value: "email", icon: <FiMail />, label: "Email" },
                      { value: "phone", icon: <FiPhone />, label: "Phone" },
                    ].map((method) => (
                      <button
                        key={method.value}
                        onClick={() => {
                          setLoginMethod(method.value as "email" | "phone");
                          setIdentifier(""); // Clear identifier when switching methods
                        }}
                        className={`flex-1 py-2 flex items-center justify-center space-x-2 rounded-md transition-colors ${
                          loginMethod === method.value
                            ? "bg-white dark:bg-gray-800 shadow-sm text-blue-600 dark:text-blue-400"
                            : "text-gray-600 dark:text-gray-400"
                        }`}
                      >
                        {method.icon}
                        <span>{method.label}</span>
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleLogin} className="space-y-6">
                    {/* Identifier input */}
                    <div>
                      <label
                        htmlFor="identifier"
                        className={`block text-sm font-medium mb-2 ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        {loginMethod === "email"
                          ? "Email Address"
                          : "Phone Number"}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 dark:text-gray-400">
                          {loginMethod === "email" ? <FiMail /> : <FiPhone />}
                        </div>
                        <input
                          type={loginMethod === "email" ? "email" : "tel"}
                          id="identifier"
                          value={identifier}
                          onChange={(e) => {
                            // For phone, allow only digits and limit length
                            if (loginMethod === "phone") {
                              const digitsOnly = e.target.value.replace(/\D/g, '');
                              if (digitsOnly.length <= 15) {
                                setIdentifier(digitsOnly);
                              }
                            } else {
                              setIdentifier(e.target.value);
                            }
                          }}
                          className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                            isDarkMode
                              ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-500"
                              : "border-gray-300 focus:ring-blue-500"
                          } focus:outline-none focus:ring-2 focus:border-transparent`}
                          placeholder={
                            loginMethod === "email"
                              ? "your@email.com"
                              : "1234567890 (10-15 digits)"
                          }
                          required
                        />
                      </div>
                    </div>

                    {/* Password input */}
                    <div>
                      <label
                        htmlFor="password"
                        className={`block text-sm font-medium mb-2 ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Password
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 dark:text-gray-400">
                          <FiLock />
                        </div>
                        <input
                          type={showPassword ? "text" : "password"}
                          id="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className={`w-full pl-10 pr-10 py-3 rounded-lg border ${
                            isDarkMode
                              ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-500"
                              : "border-gray-300 focus:ring-blue-500"
                          } focus:outline-none focus:ring-2 focus:border-transparent`}
                          placeholder="••••••••"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                        >
                          {showPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                      </div>
                      <div className="flex justify-end mt-2">
                        <Link
                          to="/forgot-password"
                          className="text-sm text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 font-medium"
                        >
                          Forgot Password?
                        </Link>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading || !identifier || !password}
                      className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-medium rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/30 flex items-center justify-center disabled:opacity-50"
                    >
                      <span>
                        {isLoading ? "Authenticating..." : "Continue"}
                      </span>
                      {!isLoading && <FiArrowRight className="ml-2" />}
                    </button>
                  </form>

                  <div
                    className={`text-center mt-6 ${
                      isDarkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Don't have an account?{" "}
                    <Link
                      to="/patient-register"
                      className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 font-medium"
                    >
                      Register now
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="verification-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-semibold dark:text-white text-gray-800">
                      Verify Your Identity
                    </h2>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 flex items-center justify-center text-white shadow-lg">
                      <BiCheckShield className="text-xl" />
                    </div>
                  </div>

                  <p
                    className={`text-center mb-6 ${
                      isDarkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    We've sent a 6-digit verification code to{" "}
                    <span className="font-medium text-blue-500">
                      {identifier}
                    </span>
                  </p>

                  {message.text && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mb-6 p-3 rounded-lg flex items-center ${
                        message.type === "error"
                          ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                          : message.type === "success"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                          : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                      }`}
                    >
                      {message.type === "error" ? (
                        <BiErrorCircle className="mr-2 text-lg" />
                      ) : (
                        <BiCheckShield className="mr-2 text-lg" />
                      )}
                      <span>{message.text}</span>
                      <button
                        onClick={() =>
                          setMessage({ text: "", type: undefined })
                        }
                        className="ml-auto text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                      >
                        <IoMdClose />
                      </button>
                    </motion.div>
                  )}

                  <form onSubmit={handleVerification} className="space-y-6">
                    <div>
                      <label
                        htmlFor="verificationCode"
                        className={`block text-sm font-medium mb-2 ${
                          isDarkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Verification Code
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="verificationCode"
                          value={verificationCode}
                          onChange={(e) =>
                            setVerificationCode(
                              e.target.value.replace(/\D/g, "").slice(0, 6)
                            )
                          }
                          className={`w-full px-4 py-3 rounded-lg border ${
                            isDarkMode
                              ? "bg-gray-700 border-gray-600 text-white focus:ring-blue-500"
                              : "border-gray-300 focus:ring-blue-500"
                          } focus:outline-none focus:ring-2 focus:border-transparent text-center tracking-widest font-mono text-xl`}
                          placeholder="------"
                          maxLength={6}
                          required
                        />
                      </div>
                      <div className="text-center mt-2">
                        {timeLeft > 0 ? (
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-gray-400" : "text-gray-500"
                            }`}
                          >
                            Resend code in {timeLeft}s
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={resendCode}
                            className="text-sm text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 font-medium"
                          >
                            Resend Code
                          </button>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading || verificationCode.length !== 6}
                      className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white font-medium rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/30 flex items-center justify-center disabled:opacity-50"
                    >
                      <span>
                        {isLoading ? "Verifying..." : "Verify & Continue"}
                      </span>
                      {!isLoading && <FiArrowRight className="ml-2" />}
                    </button>
                  </form>

                  <div className="text-center mt-6">
                    <button
                      onClick={() => {
                        setVerificationStep(false);
                        setVerificationCode("");
                        setTimeLeft(30);
                      }}
                      className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 font-medium"
                    >
                      Back to login
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Dark mode toggle */}
      <motion.button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className={`fixed bottom-6 right-6 p-3 rounded-full shadow-lg transition-all ${
          isDarkMode
            ? "bg-gray-700 text-yellow-300 hover:bg-gray-600"
            : "bg-gray-800 text-white hover:bg-gray-700"
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle Dark Mode"
      >
        {isDarkMode ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        )}
      </motion.button>
    </div>
  );
};

export default Login;