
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
  X
} from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  file: File;
}

const PrescriptionUpload = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [step, setStep] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
            Our licensed pharmacists will review your prescription and prepare your medications for safe delivery
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Upload Form */}
          <Card className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-xl">
            <CardContent className="p-8">
              {step === 1 && (
                <div className="space-y-8">
                  {/* Progress Indicator */}
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        1
                      </div>
                      <span className="font-medium text-blue-600">Upload</span>
                    </div>
                    <div className="flex-1 h-px bg-gray-200"></div>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-semibold text-sm">
                        2
                      </div>
                      <span className="font-medium text-gray-500">Details</span>
                    </div>
                    <div className="flex-1 h-px bg-gray-200"></div>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-semibold text-sm">
                        3
                      </div>
                      <span className="font-medium text-gray-500">Review</span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Upload Prescription Files</h3>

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

                  {/* Security Notice */}
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-start space-x-3">
                      <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <h5 className="font-semibold text-green-800 mb-1">Secure & Confidential</h5>
                        <p className="text-sm text-green-700">
                          Your prescription data is encrypted and only accessible to licensed pharmacists
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => setStep(2)}
                    disabled={uploadedFiles.length === 0}
                    className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-lg font-semibold"
                  >
                    Continue to Details
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Patient Information</h3>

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

                  <div>
                    <Label htmlFor="doctorName">Doctor's Name</Label>
                    <Input id="doctorName" placeholder="Enter prescribing doctor's name" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="specialInstructions">Special Instructions</Label>
                    <Textarea 
                      id="specialInstructions" 
                      placeholder="Any special instructions or allergies"
                      className="mt-2"
                      rows={4}
                    />
                  </div>

                  <div className="flex space-x-4">
                    <Button
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep(3)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                    >
                      Submit Prescription
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Prescription Submitted!</h3>
                    <p className="text-gray-600 mb-6">
                      Your prescription has been received and is being reviewed by our licensed pharmacists
                    </p>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-6">
                    <h4 className="font-semibold text-blue-900 mb-3">What happens next?</h4>
                    <div className="space-y-3 text-left">
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-blue-600" />
                        <span className="text-blue-800">Pharmacist review (within 2 hours)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-blue-600" />
                        <span className="text-blue-800">Confirmation call if needed</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-blue-600" />
                        <span className="text-blue-800">Order preparation & dispatch</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => setStep(1)}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    Upload Another Prescription
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Information Panel */}
          <div className="space-y-8">
            {/* Process Steps */}
            <Card className="bg-gradient-to-br from-blue-600 to-purple-700 text-white border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">How It Works</h3>
                <div className="space-y-6">
                  {[
                    {
                      step: 1,
                      title: 'Upload Prescription',
                      description: 'Take a clear photo or upload a PDF of your prescription'
                    },
                    {
                      step: 2,
                      title: 'Pharmacist Review',
                      description: 'Our licensed pharmacists verify and process your prescription'
                    },
                    {
                      step: 3,
                      title: 'Order Fulfillment',
                      description: 'We prepare your medications and arrange for delivery'
                    },
                    {
                      step: 4,
                      title: 'Safe Delivery',
                      description: 'Receive your medicines safely at your doorstep'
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

            {/* Contact Support */}
            <Card className="bg-gray-50">
              <CardContent className="p-6 text-center">
                <User className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h4 className="font-semibold text-gray-900 mb-2">Need Help?</h4>
                <p className="text-gray-600 mb-4">
                  Our pharmacy team is here to assist you
                </p>
                <Button variant="outline" className="w-full">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Support: +1-800-WELLIFY
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrescriptionUpload;
