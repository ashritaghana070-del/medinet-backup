
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Mail, Eye, EyeOff, ArrowRight, Stethoscope, Key } from "lucide-react";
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
  const [uniqueToken, setUniqueToken] = useState(""); // Add uniqueToken state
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hidden lg:block">
            <div className="space-y-8 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <Stethoscope className="h-8 w-8 text-blue-600" />
                  <span className="text-2xl font-bold text-blue-600">Medinet+</span>
                </div>
                <h1 className="mt-6 text-4xl font-bold text-gray-900">
                  Secure Access for Healthcare Professionals
                </h1>
                <p className="mt-4 text-lg text-gray-600">
                  Streamline patient care with our comprehensive medical dashboard.
                </p>
              </motion.div>
            </div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-none shadow-xl rounded-2xl overflow-hidden bg-white/90 backdrop-blur-sm">
                <CardHeader className="space-y-2 pb-4">
                  <div className="flex items-center justify-center gap-3">
                    <Stethoscope className="h-8 w-8 text-blue-600" />
                    <CardTitle className="text-3xl font-bold text-gray-900">
                      Doctor Portal
                    </CardTitle>
                  </div>
                  <CardDescription className="text-center text-gray-600">
                    Sign in to access your professional dashboard
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700 font-medium">
                          Professional Email
                        </Label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your.name@hospital.org"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10 h-12 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base"
                            required
                            aria-label="Professional Email"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="uniqueToken" className="text-gray-700 font-medium">
                          Unique ID
                        </Label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Key className="h-5 w-5 text-gray-400" />
                          </div>
                          <Input
                            id="uniqueToken"
                            type="text"
                            placeholder="Enter your unique token"
                            value={uniqueToken}
                            onChange={(e) => setUniqueToken(e.target.value)}
                            className="pl-10 h-12 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-base"
                            required
                            aria-label="Unique Token"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="password" className="text-gray-700 font-medium">
                            Password
                          </Label>
                          <button
                            type="button"
                            onClick={() => navigate("/doctor-forgot-password")}
                            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                          >
                            Forgot password?
                          </button>
                        </div>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                          </div>
                          <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10 h-12 rounded-lg border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pr-10 text-base"
                            required
                            aria-label="Password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                            ) : (
                              <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        className="w-full h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-md hover:shadow-lg transition-all group"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <svg
                              className="animate-spin mr-2 h-5 w-5 text-white"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              ></circle>
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              ></path>
                            </svg>
                            Authenticating...
                          </>
                        ) : (
                          <>
                            Access Medical Dashboard
                            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </Button>
                    </motion.div>
                  </form>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500">
                        Don't have an account?
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full h-12 rounded-lg border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700 font-medium"
                    onClick={() => navigate("/doctor-register")}
                  >
                    Register as Healthcare Provider
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DoctorLogin;