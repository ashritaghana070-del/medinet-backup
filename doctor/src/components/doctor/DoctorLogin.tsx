import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Mail, Eye, EyeOff, ArrowRight, Stethoscope, Key, Shield, Clock, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../../ui/card";
import axios from "axios";

const DoctorLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [uniqueToken, setUniqueToken] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";
  if (!import.meta.env.VITE_API_URL) {
    console.warn("VITE_API_URL is not defined, falling back to localhost:4000");
  }

  const api = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || !uniqueToken) {
      toast.error("Validation Error", {
        description: "Please fill in all fields",
      });
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Validation Error", {
        description: "Please enter a valid email address",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post("/api/doctors/login", { email, password, uniqueToken });
      const { token } = response.data;

      localStorage.setItem("doctorToken", token);
      setEmail("");
      setPassword("");
      setUniqueToken("");

      toast.success("Welcome back, Doctor!", {
        description: "You have successfully logged in to your dashboard.",
      });

      navigate("/doctor-landing");
    } catch (error) {
      let errorMessage = "Please check your credentials and try again.";
      if (error.code === "ERR_NETWORK") {
        errorMessage = "Network error: Unable to connect to the server. Please check your internet connection.";
      } else if (error.code === "ECONNABORTED") {
        errorMessage = "Request timed out: The server took too long to respond.";
      } else if (error.response) {
        errorMessage = error.response.data?.message || errorMessage;
        if (error.response.status === 429) {
          errorMessage = "Too many login attempts. Please try again later.";
        }
      }
      console.error("Login error:", error);
      toast.error("Login failed", {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding & Features */}
          <div className="hidden lg:block space-y-12 p-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-500/20 backdrop-blur-sm rounded-2xl border border-blue-400/30">
                  <Stethoscope className="h-8 w-8 text-blue-400" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                  Medinet+
                </span>
              </div>
              
              <h1 className="text-5xl font-bold text-white leading-tight">
                Your Trusted
                <span className="block bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                  Healthcare Partner
                </span>
              </h1>
              
              <p className="text-xl text-slate-300">
                Empowering healthcare professionals with cutting-edge technology for superior patient care.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4">
             
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-md"
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="p-8 pb-6 text-center border-b border-white/10">
                  <div className="inline-flex items-center justify-center gap-3 mb-4">
                    <div className="p-3 bg-blue-500/20 rounded-xl">
                      <Stethoscope className="h-7 w-7 text-blue-400" />
                    </div>
                    <h2 className="text-3xl font-bold text-white">
                      Doctor Portal
                    </h2>
                  </div>
                  <p className="text-slate-300">
                    Welcome back! Please sign in to continue
                  </p>
                </div>

                {/* Form */}
                <div className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email Input */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Professional Email
                      </label>
                      <div className="relative group">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="doctor@hospital.com"
                          className="w-full h-12 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    {/* Unique Token Input */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
                        <Key className="h-4 w-4" />
                        Unique ID
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          value={uniqueToken}
                          onChange={(e) => setUniqueToken(e.target.value)}
                          placeholder="Enter your unique token"
                          className="w-full h-12 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
                          <Lock className="h-4 w-4" />
                          Password
                        </label>
                        <button
                          type="button"
                          className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full h-12 px-4 pr-12 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all duration-300"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 mt-6 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Authenticating...
                        </>
                      ) : (
                        <>
                          Access Dashboard
                          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-transparent text-slate-400">
                        New to Medinet+?
                      </span>
                    </div>
                  </div>

                  {/* Register Button */}
                  <button
                    type="button"
                    onClick={() => navigate("/doctor-register")}
                    className="w-full h-12 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-blue-400/50 text-white font-medium rounded-xl transition-all duration-300"
                  >
                    Create Healthcare Account
                  </button>
                </div>
              </div>

              {/* Footer */}
              <p className="text-center text-sm text-slate-400 mt-6">
                Protected by enterprise-grade security
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;