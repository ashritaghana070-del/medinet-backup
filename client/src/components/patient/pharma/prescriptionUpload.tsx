import React, { useState, useRef } from 'react';
import { Card, CardContent } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { Input } from '../../../ui/input';
import { Label } from '../../../ui/label';
import { Textarea } from '../../../ui/textarea';
import { 
  Upload, 
  FileText, 
  Camera, 
  Shield, 
  CheckCircle, 
  Clock,
  Phone,
  User,
  AlertCircle,
  X,
  MapPin,
  Search,
  Truck,
  Store,
  Home,
  Navigation
} from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  file: File;
}

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  distance: string;
  rating: number;
  deliveryTime: string;
  open: boolean;
  image: string;
}

const PrescriptionUpload = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);
  const [deliveryOption, setDeliveryOption] = useState<'home' | 'pickup' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock pharmacy data
  const pharmacies: Pharmacy[] = [
    {
      id: '1',
      name: 'Wellify Central Pharmacy',
      address: '123 Main Street, Downtown',
      distance: '0.8 km',
      rating: 4.8,
      deliveryTime: '30-45 min',
      open: true,
      image: '/api/placeholder/80/80'
    },
    {
      id: '2',
      name: 'MediCare Plus',
      address: '456 Healthcare Ave, Medical District',
      distance: '1.2 km',
      rating: 4.6,
      deliveryTime: '45-60 min',
      open: true,
      image: '/api/placeholder/80/80'
    },
    {
      id: '3',
      name: '24/7 Pharmacy',
      address: '789 Emergency Lane',
      distance: '2.1 km',
      rating: 4.9,
      deliveryTime: '60-75 min',
      open: true,
      image: '/api/placeholder/80/80'
    },
    {
      id: '4',
      name: 'Family Care Pharmacy',
      address: '321 Community Road',
      distance: '3.5 km',
      rating: 4.7,
      deliveryTime: '75-90 min',
      open: false,
      image: '/api/placeholder/80/80'
    }
  ];

  const filteredPharmacies = pharmacies.filter(pharmacy =>
    pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const newFiles: UploadedFile[] = Array.from(files).map((file: File) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file
    }));
    setUploadedFiles([...uploadedFiles, ...newFiles]);
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(uploadedFiles.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleLocationSelect = () => {
    // In real implementation, this would use geolocation API
    setUserLocation('Current Location');
    setStep(2);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-blue-200/20 rounded-full filter blur-2xl"></div>
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-green-200/20 rounded-full filter blur-2xl"></div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-blue-50 to-green-50 rounded-full px-6 py-3 mb-6">
            <FileText className="h-5 w-5 text-blue-600 mr-2" />
            <span className="text-blue-600 font-semibold">Prescription Service</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Upload Your <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Prescription</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose your pharmacy, upload prescription, and get medicines delivered to your doorstep
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Main Process Card */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-xl">
            <CardContent className="p-8">
              {/* Progress Indicator */}
              <div className="flex items-center space-x-4 mb-8">
                {[1, 2, 3, 4].map((stepNumber) => (
                  <React.Fragment key={stepNumber}>
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                        step >= stepNumber 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        {stepNumber}
                      </div>
                      <span className={`font-medium hidden sm:block ${
                        step >= stepNumber ? 'text-blue-600' : 'text-gray-500'
                      }`}>
                        {stepNumber === 1 && 'Location'}
                        {stepNumber === 2 && 'Pharmacy'}
                        {stepNumber === 3 && 'Upload'}
                        {stepNumber === 4 && 'Delivery'}
                      </span>
                    </div>
                    {stepNumber < 4 && <div className="flex-1 h-px bg-gray-200"></div>}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1: Location Selection */}
              {step === 1 && (
                <div className="space-y-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Location</h3>

                  <div className="space-y-6">
                    {/* Current Location */}
                    <div 
                      className="border-2 border-dashed border-blue-300 rounded-2xl p-6 text-center cursor-pointer hover:bg-blue-50 transition-all"
                      onClick={handleLocationSelect}
                    >
                      <Navigation className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="text-xl font-semibold text-gray-900 mb-2">
                        Use Current Location
                      </h4>
                      <p className="text-gray-600">
                        We'll find pharmacies near you automatically
                      </p>
                    </div>

                    {/* Manual Location Input */}
                    <div className="space-y-4">
                      <Label htmlFor="manualLocation" className="text-lg">Or Enter Location Manually</Label>
                      <div className="flex space-x-4">
                        <Input
                          id="manualLocation"
                          placeholder="Enter your area, city, or zip code"
                          value={userLocation}
                          onChange={(e) => setUserLocation(e.target.value)}
                          className="flex-1"
                        />
                        <Button 
                          onClick={() => userLocation && setStep(2)}
                          disabled={!userLocation}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <MapPin className="h-4 w-4 mr-2" />
                          Search
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Pharmacy Selection */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900">Choose Pharmacy</h3>
                    <button 
                      onClick={() => setStep(1)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Change Location
                    </button>
                  </div>

                  {/* Search Bar */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search pharmacies by name or address..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {/* Pharmacy List */}
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {filteredPharmacies.map((pharmacy) => (
                      <div
                        key={pharmacy.id}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          selectedPharmacy?.id === pharmacy.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        } ${!pharmacy.open ? 'opacity-60' : ''}`}
                        onClick={() => pharmacy.open && setSelectedPharmacy(pharmacy)}
                      >
                        <div className="flex items-center space-x-4">
                          <img
                            src={pharmacy.image}
                            alt={pharmacy.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold text-gray-900">{pharmacy.name}</h4>
                              {!pharmacy.open && (
                                <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">
                                  Closed
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{pharmacy.address}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center">
                                <MapPin className="h-3 w-3 mr-1" />
                                {pharmacy.distance}
                              </span>
                              <span>⭐ {pharmacy.rating}</span>
                              <span>🚚 {pharmacy.deliveryTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => setStep(3)}
                    disabled={!selectedPharmacy}
                    className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-lg font-semibold"
                  >
                    Continue to Upload
                  </Button>
                </div>
              )}

              {/* Step 3: Prescription Upload */}
              {step === 3 && (
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900">Upload Prescription</h3>
                    <button 
                      onClick={() => setStep(2)}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Change Pharmacy
                    </button>
                  </div>

                  {/* Selected Pharmacy Info */}
                  {selectedPharmacy && (
                    <div className="bg-blue-50 rounded-xl p-4">
                      <div className="flex items-center space-x-3">
                        <Store className="h-5 w-5 text-blue-600" />
                        <div>
                          <h5 className="font-semibold text-blue-800">{selectedPharmacy.name}</h5>
                          <p className="text-sm text-blue-700">{selectedPharmacy.address}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Drag & Drop Area */}
                  <div
                    className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                      dragActive 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => e.target.files && handleFiles(e.target.files)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    
                    <div className="space-y-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                        <Upload className="h-10 w-10 text-white" />
                      </div>
                      
                      <div>
                        <h4 className="text-xl font-semibold text-gray-900 mb-2">
                          Drop your files here, or browse
                        </h4>
                        <p className="text-gray-600">
                          Supports: PDF, JPG, PNG up to 10MB each
                        </p>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-blue-600 hover:bg-blue-700 px-6"
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          Browse Files
                        </Button>
                        <Button
                          variant="outline"
                          className="border-green-600 text-green-600 hover:bg-green-50"
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          Take Photo
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Uploaded Files */}
                  {uploadedFiles.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900">Uploaded Files ({uploadedFiles.length})</h4>
                      <div className="space-y-3">
                        {uploadedFiles.map((file) => (
                          <div key={file.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <FileText className="h-5 w-5 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{file.name}</p>
                                <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(file.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(4)}
                      disabled={uploadedFiles.length === 0}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      Continue to Delivery
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 4: Delivery Options */}
              {step === 4 && (
                <div className="space-y-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Choose Delivery Option</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Home Delivery */}
                    <div
                      className={`border-2 rounded-2xl p-6 cursor-pointer transition-all ${
                        deliveryOption === 'home'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                      onClick={() => setDeliveryOption('home')}
                    >
                      <div className="text-center">
                        <Truck className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                        <h4 className="font-semibold text-gray-900 mb-2">Home Delivery</h4>
                        <p className="text-gray-600 text-sm mb-4">
                          Get medicines delivered to your doorstep
                        </p>
                        <div className="text-green-600 font-semibold">
                          {selectedPharmacy?.deliveryTime} • $2.99
                        </div>
                      </div>
                    </div>

                    {/* Store Pickup */}
                    <div
                      className={`border-2 rounded-2xl p-6 cursor-pointer transition-all ${
                        deliveryOption === 'pickup'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                      onClick={() => setDeliveryOption('pickup')}
                    >
                      <div className="text-center">
                        <Store className="h-12 w-12 text-green-600 mx-auto mb-4" />
                        <h4 className="font-semibold text-gray-900 mb-2">Store Pickup</h4>
                        <p className="text-gray-600 text-sm mb-4">
                          Pick up from pharmacy personally
                        </p>
                        <div className="text-green-600 font-semibold">
                          Ready in 30 min • Free
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Patient Information */}
                  {deliveryOption && (
                    <div className="space-y-6">
                      <h4 className="font-semibold text-gray-900">Patient Information</h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="patientName">Patient Name *</Label>
                          <Input id="patientName" placeholder="Enter patient name" className="mt-2" />
                        </div>
                        <div>
                          <Label htmlFor="patientAge">Age</Label>
                          <Input id="patientAge" type="number" placeholder="Enter age" className="mt-2" />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="contactNumber">Contact Number *</Label>
                        <Input id="contactNumber" placeholder="Enter contact number" className="mt-2" />
                      </div>

                      {deliveryOption === 'home' && (
                        <div>
                          <Label htmlFor="deliveryAddress">Delivery Address *</Label>
                          <Textarea 
                            id="deliveryAddress" 
                            placeholder="Enter complete delivery address"
                            className="mt-2"
                            rows={3}
                          />
                        </div>
                      )}

                      <div>
                        <Label htmlFor="specialInstructions">Special Instructions</Label>
                        <Textarea 
                          id="specialInstructions" 
                          placeholder="Any special instructions or allergies"
                          className="mt-2"
                          rows={3}
                        />
                      </div>

                      <Button
                        className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-lg font-semibold"
                      >
                        Submit Prescription
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Information Panel */}
          <div className="space-y-8">
            {/* Selected Pharmacy Summary */}
            {selectedPharmacy && (
              <Card className="bg-gradient-to-br from-green-50 to-blue-50 border border-green-200">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Selected Pharmacy</h3>
                  <div className="flex items-center space-x-4">
                    <img
                      src={selectedPharmacy.image}
                      alt={selectedPharmacy.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{selectedPharmacy.name}</h4>
                      <p className="text-sm text-gray-600">{selectedPharmacy.address}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-sm text-gray-500">⭐ {selectedPharmacy.rating}</span>
                        <span className="text-sm text-gray-500">•</span>
                        <span className="text-sm text-gray-500">{selectedPharmacy.distance}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Process Steps */}
            <Card className="bg-gradient-to-br from-blue-600 to-purple-700 text-white border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">How It Works</h3>
                <div className="space-y-6">
                  {[
                    {
                      step: 1,
                      title: 'Choose Location',
                      description: 'Select your current location or enter manually'
                    },
                    {
                      step: 2,
                      title: 'Select Pharmacy',
                      description: 'Choose from nearby trusted pharmacies'
                    },
                    {
                      step: 3,
                      title: 'Upload Prescription',
                      description: 'Upload clear photos or PDF of your prescription'
                    },
                    {
                      step: 4,
                      title: 'Choose Delivery',
                      description: 'Home delivery or personal pickup'
                    },
                    {
                      step: 5,
                      title: 'Receive Medicines',
                      description: 'Get billed and receive your medications'
                    }
                  ].map((item) => (
                    <div key={item.step} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-sm">{item.step}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm opacity-90">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Important Notes */}
            <Card className="border border-orange-200 bg-orange-50">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-6 w-6 text-orange-600 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-orange-800 mb-3">Important Guidelines</h4>
                    <ul className="space-y-2 text-sm text-orange-700">
                      <li>• Ensure prescription is clearly visible and readable</li>
                      <li>• Include doctor's signature and date</li>
                      <li>• Prescription should be less than 6 months old</li>
                      <li>• Patient name must match the delivery address</li>
                      <li>• Controlled substances require additional verification</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrescriptionUpload;