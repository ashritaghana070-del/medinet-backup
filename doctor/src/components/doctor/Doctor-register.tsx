import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Phone, Calendar, BriefcaseMedical, Hospital, MapPin, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import axios from "axios";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  licenseNumber: string;
  specialization: string;
  yearsOfExperience: number;
  qualifications: string[];
  hospital: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  password: string;
  confirmPassword: string; // Only for client-side validation
  termsAccepted: boolean; // Only for client-side validation
}

interface Errors {
  [key: string]: string | undefined;
}

const DoctorRegister: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    licenseNumber: "",
    specialization: "",
    yearsOfExperience: 0,
    qualifications: [],
    hospital: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  const formatPhoneNumber = (value: string): string => {
    const cleaned = value.replace(/\D/g, '');
    return `+${cleaned}`;
  };

  const handleChange = (field: keyof FormData, value: string | number | boolean | string[]) => {
    let processedValue = value;
    
    if (field === 'phone' && typeof value === 'string') {
      processedValue = formatPhoneNumber(value);
    }
    
    if (field === 'qualifications' && typeof value === 'string') {
      processedValue = value.split(',').map(q => q.trim()).filter(q => q !== '');
    }

    setFormData(prev => ({
      ...prev,
      [field]: processedValue
    }));

    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Errors = {};
    const today = new Date();
    const dobDate = formData.dob ? new Date(formData.dob) : null;

    if (currentStep === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
      else if (formData.firstName.length < 2) newErrors.firstName = "Minimum 2 characters";
      
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
      else if (formData.lastName.length < 2) newErrors.lastName = "Minimum 2 characters";
      
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
        newErrors.email = "Invalid email format";
      }
      
      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      } 
      
      if (!formData.dob) {
        newErrors.dob = "Date of birth is required";
      } else if (dobDate && dobDate >= today) {
        newErrors.dob = "Date must be in the past";
      }
      
      if (!formData.gender) {
        newErrors.gender = "Gender is required";
      }
    }

    if (currentStep === 2) {
      if (!formData.licenseNumber.trim()) newErrors.licenseNumber = "License number is required";
      if (!formData.specialization) newErrors.specialization = "Specialization is required";
      
      if (formData.yearsOfExperience === 0) {
        newErrors.yearsOfExperience = "Years of experience is required";
      } else if (formData.yearsOfExperience < 0) {
        newErrors.yearsOfExperience = "Cannot be negative";
      } else if (formData.yearsOfExperience > 60) {
        newErrors.yearsOfExperience = "Please enter a valid number";
      }
      
      if (formData.qualifications.length === 0) {
        newErrors.qualifications = "At least one qualification is required";
      }
    }

    if (currentStep === 3) {
      if (!formData.hospital.trim()) newErrors.hospital = "Hospital name is required";
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.state.trim()) newErrors.state = "State is required";
      
      if (!formData.zipCode.trim()) {
        newErrors.zipCode = "Zip code is required";
      } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode)) {
        newErrors.zipCode = "Invalid zip code format";
      }
    }

    if (currentStep === 4) {
      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (formData.password.length < 8) {
        newErrors.password = "Minimum 8 characters";
      } else if (!/(?=.*\d)(?=.*[a-z])(?=.*[A-Z])/.test(formData.password)) {
        newErrors.password = "Must contain uppercase, lowercase and number";
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords don't match";
      }
      
      if (!formData.termsAccepted) {
        newErrors.termsAccepted = "You must accept the terms";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep(step)) return;

    setIsSubmitting(true);

    try {
      const api = axios.create({
        baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000",
        timeout: 15000,
        headers: { "Content-Type": "application/json" },
      });

      // Create payload without client-only fields
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone.replace(/\s/g, ''),
        dob: formData.dob,
        gender: formData.gender,
        licenseNumber: formData.licenseNumber,
        specialization: formData.specialization,
        yearsOfExperience: formData.yearsOfExperience,
        qualifications: formData.qualifications,
        hospital: formData.hospital,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        password: formData.password
      };

      const response = await api.post("/api/doctors/register", payload);

      if (response.status === 201) {
        toast.success("Registration successful!", {
          description: "Please check your email to verify your account.",
        });
        // setStep(5);
         navigate("/doctor/login");
        // Clear form after successful submission
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          dob: "",
          gender: "",
          licenseNumber: "",
          specialization: "",
          yearsOfExperience: 0,
          qualifications: [],
          hospital: "",
          address: "",
          city: "",
          state: "",
          zipCode: "",
          password: "",
          confirmPassword: "",
          termsAccepted: false,
        });
      }
    } catch (error: any) {
      console.error("Registration error:", error);
      
      let errorMessage = "Registration failed. Please try again.";
      if (error.response) {
        if (error.response.data?.errors) {
          setErrors(error.response.data.errors);
        }
        errorMessage = error.response.data?.message || errorMessage;
      }

      toast.error("Registration Error", {
        description: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // useEffect(() => {
  //   if (step === 5) {
  //     const timer = setTimeout(() => navigate("/doctor/login"), 5000);
  //     return () => clearTimeout(timer);
  //   }
  // }, [step, navigate]);

  // Render functions (unchanged except for minor styling tweaks)
  const renderPersonalInfoStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <User className="h-6 w-6 text-blue-600" />
        Personal Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="firstName">First Name*</Label>
          <Input
            id="firstName"
            type="text"
            value={formData.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            className={errors.firstName ? "border-red-500" : ""}
            required
          />
          {errors.firstName && (
            <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
          )}
        </div>
        <div>
          <Label htmlFor="lastName">Last Name*</Label>
          <Input
            id="lastName"
            type="text"
            value={formData.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            className={errors.lastName ? "border-red-500" : ""}
            required
          />
          {errors.lastName && (
            <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
          )}
        </div>
        <div>
          <Label htmlFor="email">Email*</Label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={`pl-10 ${errors.email ? "border-red-500" : ""}`}
              required
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <Label htmlFor="phone">Phone Number*</Label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={`pl-10 ${errors.phone ? "border-red-500" : ""}`}
              required
            />
          </div>
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
          )}
        </div>
        <div>
          <Label htmlFor="dob">Date of Birth*</Label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              id="dob"
              type="date"
              value={formData.dob}
              onChange={(e) => handleChange("dob", e.target.value)}
              className={`pl-10 ${errors.dob ? "border-red-500" : ""}`}
              required
            />
          </div>
          {errors.dob && (
            <p className="text-red-500 text-xs mt-1">{errors.dob}</p>
          )}
        </div>
        <div>
          <Label htmlFor="gender">Gender*</Label>
        <select
          id="gender"
          value={formData.gender}
          onChange={(e) => handleChange("gender", e.target.value)}
          className={`w-full p-2 border rounded-md ${
            errors.gender ? "border-red-500" : ""
          }`}
          required
          aria-required="true"
          aria-describedby="gender-error"
        >
          <option value="" disabled>
            Select Gender
          </option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        {errors.gender && (
          <p id="gender-error" className="text-red-500 text-xs mt-1">
            {errors.gender}
          </p>
        )}
      </div>
      </div>
    </div>
  );

  const renderProfessionalInfoStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <BriefcaseMedical className="h-6 w-6 text-blue-600" />
        Professional Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="licenseNumber">Medical License Number*</Label>
          <Input
            id="licenseNumber"
            type="text"
            value={formData.licenseNumber}
            onChange={(e) => handleChange("licenseNumber", e.target.value)}
            className={errors.licenseNumber ? "border-red-500" : ""}
            required
          />
          {errors.licenseNumber && (
            <p className="text-red-500 text-xs mt-1">{errors.licenseNumber}</p>
          )}
        </div>
        <div>
          <Label htmlFor="specialization">Specialization*</Label>
          <select
            id="specialization"
            value={formData.specialization}
            onChange={(e) => handleChange("specialization", e.target.value)}
            className={`w-full p-2 border rounded-md ${
              errors.specialization ? "border-red-500" : ""
            }`}
            required
          >
            <option value="">Select Specialization</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Neurology">Neurology</option>
            <option value="Pediatrics">Pediatrics</option>
            <option value="Other">Other</option>
          </select>
          {errors.specialization && (
            <p className="text-red-500 text-xs mt-1">{errors.specialization}</p>
          )}
        </div>
        <div>
          <Label htmlFor="yearsOfExperience">Years of Experience*</Label>
          <Input
            id="yearsOfExperience"
            type="number"
            min="0"
            value={formData.yearsOfExperience}
            onChange={(e) =>
              handleChange("yearsOfExperience", parseInt(e.target.value) || 0)
            }
            className={errors.yearsOfExperience ? "border-red-500" : ""}
            required
          />
          {errors.yearsOfExperience && (
            <p className="text-red-500 text-xs mt-1">
              {errors.yearsOfExperience}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="qualifications">
            Qualifications (comma-separated)*
          </Label>
          <Input
            id="qualifications"
            type="text"
            value={formData.qualifications}
            onChange={(e) => handleChange("qualifications", e.target.value)}
            className={errors.qualifications ? "border-red-500" : ""}
            required
          />
          {errors.qualifications && (
            <p className="text-red-500 text-xs mt-1">{errors.qualifications}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            e.g., MD, PhD, Board Certified
          </p>
        </div>
      </div>
    </div>
  );

  const renderWorkInfoStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <Hospital className="h-6 w-6 text-blue-600" />
        Work Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <Label htmlFor="hospital">Hospital/Clinic Name*</Label>
          <Input
            id="hospital"
            type="text"
            value={formData.hospital}
            onChange={(e) => handleChange("hospital", e.target.value)}
            className={errors.hospital ? "border-red-500" : ""}
            required
          />
          {errors.hospital && (
            <p className="text-red-500 text-xs mt-1">{errors.hospital}</p>
          )}
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="address">Address*</Label>
          <Input
            id="address"
            type="text"
            value={formData.address}
            onChange={(e) => handleChange("address", e.target.value)}
            className={errors.address ? "border-red-500" : ""}
            required
          />
          {errors.address && (
            <p className="text-red-500 text-xs mt-1">{errors.address}</p>
          )}
        </div>
        <div>
          <Label htmlFor="city">City*</Label>
          <Input
            id="city"
            type="text"
            value={formData.city}
            onChange={(e) => handleChange("city", e.target.value)}
            className={errors.city ? "border-red-500" : ""}
            required
          />
          {errors.city && (
            <p className="text-red-500 text-xs mt-1">{errors.city}</p>
          )}
        </div>
        <div>
          <Label htmlFor="state">State*</Label>
          <Input
            id="state"
            type="text"
            value={formData.state}
            onChange={(e) => handleChange("state", e.target.value)}
            className={errors.state ? "border-red-500" : ""}
            required
          />
          {errors.state && (
            <p className="text-red-500 text-xs mt-1">{errors.state}</p>
          )}
        </div>
        <div>
          <Label htmlFor="zipCode">Zip Code*</Label>
          <Input
            id="zipCode"
            type="text"
            value={formData.zipCode}
            onChange={(e) => handleChange("zipCode", e.target.value)}
            className={errors.zipCode ? "border-red-500" : ""}
            required
          />
          {errors.zipCode && (
            <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderAccountSetupStep = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
        <Lock className="h-6 w-6 text-blue-600" />
        Account Setup
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="password">Password*</Label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className={`pl-10 pr-10 ${
                errors.password ? "border-red-500" : ""
              }`}
              autoComplete="new-password"
              aria-describedby="password-help"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
          <p id="password-help" className="text-xs text-gray-500 mt-1">
            Minimum 8 characters
          </p>
        </div>
        <div>
          <Label htmlFor="confirmPassword">Confirm Password*</Label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className={`pl-10 pr-10 ${
                errors.confirmPassword ? "border-red-500" : ""
              }`}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              aria-pressed={showConfirmPassword}
            >
              {showConfirmPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">
              {errors.confirmPassword}
            </p>
          )}
        </div>
        <div className="md:col-span-2">
          <div className="flex items-center">
            <Input
              id="termsAccepted"
              type="checkbox"
              checked={formData.termsAccepted}
              onChange={(e) => handleChange("termsAccepted", e.target.checked)}
              className={errors.termsAccepted ? "border-red-500" : ""}
              required
            />
            <Label htmlFor="termsAccepted" className="ml-2">
              I accept the{" "}
              <a href="/terms" className="text-blue-600 hover:text-blue-500">
                Terms and Conditions
              </a>
              *
            </Label>
          </div>
          {errors.termsAccepted && (
            <p className="text-red-500 text-xs mt-1">{errors.termsAccepted}</p>
          )}
        </div>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="text-center py-12">
      <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
        <svg
          className="h-6 w-6 text-green-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h2 className="mt-4 text-2xl font-bold text-gray-800">
        Registration Successful!
      </h2>
      <p className="mt-2 text-gray-600">
        Your account has been created successfully.
      </p>
      <p className="mt-1 text-gray-600">
        We'll review your information and notify you once your account is
        approved. Redirecting to login in 5 seconds...
      </p>
      <div className="mt-8">
        <Button onClick={() => navigate("/doctor/login")} className="px-6 py-3">
          Go to Login
        </Button>
      </div>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 1:
        return renderPersonalInfoStep();
      case 2:
        return renderProfessionalInfoStep();
      case 3:
        return renderWorkInfoStep();
      case 4:
        return renderAccountSetupStep();
      case 5:
        return renderSuccessStep();
      default:
        return null;
    }
  };

  const getStepIcon = (stepNumber: number) => {
    const icons = [
      <User className="h-5 w-5" key={1} />,
      <BriefcaseMedical className="h-5 w-5" key={2} />,
      <Hospital className="h-5 w-5" key={3} />,
      <Lock className="h-5 w-5" key={4} />,
    ];
    return (
      <div
        className={`flex items-center justify-center w-10 h-10 rounded-full
        ${
          step === stepNumber
            ? "bg-blue-600 text-white"
            : step > stepNumber
            ? "bg-green-100 text-green-600"
            : "bg-gray-100 text-gray-400"
        }`}
      >
        {icons[stepNumber - 1]}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Doctor Registration
          </h1>
          <p className="mt-2 text-gray-600">
            Join our network of healthcare professionals
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-xl overflow-hidden">
          {step < 5 && (
            <div className="px-8 pt-8">
              <div className="flex justify-between items-center">
                <div className="flex flex-col items-center">
                  {getStepIcon(1)}
                  <span
                    className={`text-xs mt-2 ${
                      step >= 1 ? "text-gray-900 font-medium" : "text-gray-400"
                    }`}
                  >
                    Personal
                  </span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-gray-200">
                  <div
                    className={`h-1 ${
                      step >= 2 ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  ></div>
                </div>
                <div className="flex flex-col items-center">
                  {getStepIcon(2)}
                  <span
                    className={`text-xs mt-2 ${
                      step >= 2 ? "text-gray-900 font-medium" : "text-gray-400"
                    }`}
                  >
                    Professional
                  </span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-gray-200">
                  <div
                    className={`h-1 ${
                      step >= 3 ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  ></div>
                </div>
                <div className="flex flex-col items-center">
                  {getStepIcon(3)}
                  <span
                    className={`text-xs mt-2 ${
                      step >= 3 ? "text-gray-900 font-medium" : "text-gray-400"
                    }`}
                  >
                    Work
                  </span>
                </div>
                <div className="flex-1 h-1 mx-2 bg-gray-200">
                  <div
                    className={`h-1 ${
                      step >= 4 ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  ></div>
                </div>
                <div className="flex flex-col items-center">
                  {getStepIcon(4)}
                  <span
                    className={`text-xs mt-2 ${
                      step >= 4 ? "text-gray-900 font-medium" : "text-gray-400"
                    }`}
                  >
                    Account
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="px-8 py-8">
            <form
              onSubmit={
                step === 4
                  ? handleSubmit
                  : (e) => {
                      e.preventDefault();
                      nextStep();
                    }
              }
            >
              {renderStep()}
              {step < 5 && (
                <div className="px-0 py-6 bg-gray-50 border-t border-gray-200 flex justify-between mt-6">
                  {step > 1 ? (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={prevStep}
                      disabled={isSubmitting}
                    >
                      Back
                    </Button>
                  ) : (
                    <div />
                  )}
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting
                      ? "Submitting..."
                      : step < 4
                      ? "Next"
                      : "Submit Registration"}
                  </Button>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/doctor/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorRegister;