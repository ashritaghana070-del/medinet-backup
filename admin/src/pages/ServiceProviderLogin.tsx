

import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useServiceAuth } from '../pages/ServiceAuthProvider';
import { Shield, Eye, EyeOff, Mail, Lock, Key, ArrowRight, Stethoscope } from 'lucide-react';

const ServiceProviderLogin = () => {
  const [loginData, setLoginData] = useState({ email: '', password: '', uniqueToken: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const { provider, login } = useServiceAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  if (provider) {
    return <Navigate to="/service-provider-dashboard" replace />;
  }

  const handleInputChange = (field, value) => {
    setLoginData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setLoginError('');

    if (!loginData.email || !loginData.password || !loginData.uniqueToken) {
      setLoginError('All fields are required.');
      setIsSubmitting(false);
      return;
    }

    const result = await login(loginData.email, loginData.password, loginData.uniqueToken);

    if (result.success) {
      navigate('/service-provider-dashboard', { replace: true });
    } else {
      setLoginError(result.error || 'Login failed. Please check your credentials.');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-300 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className={`w-full max-w-lg bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-10 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} border border-white/20`}>
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <Stethoscope className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">MediNet+</h2>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">Service Provider Portal</h1>
          <p className="text-slate-600 text-sm">Secure access for healthcare professionals</p>
        </div>

        {/* Error Message */}
        {loginError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            {loginError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email Field */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Mail className="h-4 w-4 text-blue-600" />
              Email Address
            </label>
            <div className="relative">
              <input 
                type="email" 
                placeholder="professional@medical.org" 
                value={loginData.email} 
                onChange={(e) => handleInputChange('email', e.target.value)} 
                required 
                className="w-full h-14 px-4 pl-12 border-2 border-slate-100 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-slate-50/50" 
              />
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Lock className="h-4 w-4 text-blue-600" />
              Password
            </label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="Enter your password" 
                value={loginData.password} 
                onChange={(e) => handleInputChange('password', e.target.value)} 
                required 
                className="w-full h-14 px-4 pl-12 pr-12 border-2 border-slate-100 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-slate-50/50" 
              />
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)} 
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 hover:bg-slate-100 rounded-lg transition-colors"
              >
                {showPassword ? 
                  <EyeOff className="h-5 w-5 text-slate-500" /> : 
                  <Eye className="h-5 w-5 text-slate-500" />
                }
              </button>
            </div>
          </div>

          {/* Unique Token Field */}
          <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Key className="h-4 w-4 text-blue-600" />
              Security Token
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Enter your unique token" 
                value={loginData.uniqueToken} 
                onChange={(e) => handleInputChange('uniqueToken', e.target.value)} 
                required 
                className="w-full h-14 px-4 pl-12 border-2 border-slate-100 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-slate-50/50" 
              />
              <Key className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isSubmitting} 
            className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:from-blue-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:transform-none"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Signing In...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-slate-100">
          <p className="text-slate-600 text-sm">
            New to MediNet+?{' '}
            <a 
              href="/service-provider/register" 
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200 hover:underline"
            >
              Register your practice
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServiceProviderLogin;