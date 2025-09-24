
import React, { useState } from 'react';
import { Layout } from '../pages/Layout';
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  X, 
  Calendar,
  Shield,
  FileUp
} from 'lucide-react';
import { Button } from '../../../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../ui/card';
import { Label } from '../../../ui/label';
import { Input } from '../../../ui/input';
import { useToast } from "../../../hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";

const ReportUpload = () => {
  const { toast } = useToast();
  const [uploadedFiles, setUploadedFiles] = useState<
    { name: string; size: string; type: string; date: string }[]
  >([]);
  const [uploadedCount, setUploadedCount] = useState<number>(0);
  
  // Sample data for previously uploaded reports
  const previousReports = [
    { name: "Blood Test Results.pdf", date: "April 12, 2023", doctor: "Dr. Sarah Johnson", type: "Laboratory" },
    { name: "MRI Scan Report.pdf", date: "March 3, 2023", doctor: "Dr. Robert Williams", type: "Radiology" },
    { name: "Annual Physical Results.pdf", date: "January 15, 2023", doctor: "Dr. John Smith", type: "General" },
    { name: "Cardiology Assessment.pdf", date: "December 2, 2022", doctor: "Dr. Emily Chen", type: "Specialist" }
  ];
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(file => {
        // Format file size
        const sizeInKB = file.size / 1024;
        const sizeString = sizeInKB < 1024 
          ? `${Math.round(sizeInKB)} KB` 
          : `${(sizeInKB / 1024).toFixed(2)} MB`;
          
        return {
          name: file.name,
          size: sizeString,
          type: file.type.split('/')[1]?.toUpperCase() || 'Unknown',
          date: new Date().toLocaleDateString()
        };
      });
      
      setUploadedFiles([...uploadedFiles, ...newFiles]);
      setUploadedCount(prev => prev + e.target.files.length);
      
      toast({
        title: "Files Added",
        description: `${e.target.files.length} file(s) ready for upload.`
      });
      
      // Reset file input
      e.target.value = '';
    }
  };
  
  const handleRemoveFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadedFiles.length === 0) {
      toast({
        title: "No Files",
        description: "Please add files to upload",
        variant: "destructive"
      });
      return;
    }
    
    // Simulate upload process
    toast({
      title: "Upload Successful",
      description: `${uploadedFiles.length} file(s) uploaded successfully.`
    });
    
    // Reset form
    setUploadedFiles([]);
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-wellify-700 to-accent-600 bg-clip-text text-transparent mb-4">
            Medical Reports & Records
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Securely upload, store, and share your medical reports and test results with your healthcare providers.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="upload" className="w-full">
            <TabsList className="grid grid-cols-2 mb-8">
              <TabsTrigger value="upload" className="text-lg py-3">Upload Reports</TabsTrigger>
              <TabsTrigger value="view" className="text-lg py-3">View My Reports</TabsTrigger>
            </TabsList>
            
            <TabsContent value="upload" className="mt-4">
              <Card className="mb-8 border shadow-md">
                <CardHeader className="bg-wellify-50">
                  <CardTitle className="flex items-center">
                    <FileUp className="mr-2 h-5 w-5 text-wellify-600" />
                    Upload Medical Documents
                  </CardTitle>
                  <CardDescription>
                    Upload your medical reports, test results, or any health-related documents
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50 transition-colors">
                      <input
                        type="file"
                        id="file-upload"
                        multiple
                        className="hidden"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={handleFileChange}
                      />
                      <Label htmlFor="file-upload" className="cursor-pointer">
                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-lg font-medium mb-1">Drag and drop files here or click to browse</p>
                        <p className="text-gray-500 text-sm">
                          Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB per file)
                        </p>
                      </Label>
                    </div>
                    
                    {uploadedFiles.length > 0 && (
                      <div className="mt-6">
                        <h3 className="font-medium text-gray-700 mb-3">Selected Files ({uploadedFiles.length})</h3>
                        <div className="space-y-2 max-h-72 overflow-y-auto p-2">
                          {uploadedFiles.map((file, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                              <div className="flex items-center">
                                <FileText className="h-5 w-5 text-wellify-600 mr-3" />
                                <div>
                                  <p className="font-medium text-sm text-gray-700">{file.name}</p>
                                  <p className="text-xs text-gray-500">{file.type} • {file.size}</p>
                                </div>
                              </div>
                              <button 
                                type="button"
                                onClick={() => handleRemoveFile(index)}
                                className="p-1 rounded-full hover:bg-gray-200"
                              >
                                <X className="h-4 w-4 text-gray-500" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="flex flex-col space-y-4">
                      <div>
                        <Label htmlFor="report-type">Report Type</Label>
                        <select 
                          id="report-type" 
                          className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wellify-500"
                        >
                          <option value="">Select report type</option>
                          <option value="lab">Laboratory Results</option>
                          <option value="imaging">Medical Imaging</option>
                          <option value="prescription">Prescription</option>
                          <option value="discharge">Discharge Summary</option>
                          <option value="other">Other Documents</option>
                        </select>
                      </div>
                      
                      <div>
                        <Label htmlFor="report-date">Report Date</Label>
                        <Input 
                          id="report-date" 
                          type="date" 
                          className="mt-1" 
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="doctor-name">Doctor/Provider Name (Optional)</Label>
                        <Input 
                          id="doctor-name" 
                          placeholder="e.g. Dr. Sarah Johnson" 
                          className="mt-1" 
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="notes">Additional Notes (Optional)</Label>
                        <textarea 
                          id="notes" 
                          placeholder="Add any relevant information about these documents..." 
                          className="w-full p-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-wellify-500"
                          rows={3}
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        type="submit"
                        className="bg-gradient-to-r from-wellify-600 to-accent-600 hover:from-wellify-700 hover:to-accent-700"
                      >
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Files
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
              
              <div className="bg-wellify-50 p-6 rounded-lg mb-8">
                <div className="flex items-start">
                  <Shield className="h-10 w-10 text-wellify-700 mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-wellify-800 mb-2">Your Data Privacy & Security</h3>
                    <p className="text-gray-700">
                      All your medical reports are encrypted and securely stored. Only you and the healthcare 
                      providers you explicitly grant access to can view your documents. We comply with all 
                      healthcare data protection regulations.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="view">
              <Card className="border shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="mr-2 h-5 w-5 text-wellify-600" />
                    My Medical Reports
                  </CardTitle>
                  <CardDescription>
                    View and manage all your uploaded medical documents
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-medium text-gray-800">All Documents ({previousReports.length + uploadedCount})</h3>
                      <div className="flex items-center">
                        <Input 
                          placeholder="Search documents..." 
                          className="max-w-xs mr-2" 
                        />
                        <Button variant="outline">
                          <FileUp className="h-4 w-4 mr-1" />
                          Export
                        </Button>
                      </div>
                    </div>
                    
                    <div className="bg-white rounded-md border">
                      <div className="grid grid-cols-12 gap-3 p-3 font-medium text-sm text-gray-500 border-b">
                        <div className="col-span-5">Document Name</div>
                        <div className="col-span-2">Type</div>
                        <div className="col-span-3">Date</div>
                        <div className="col-span-2">Actions</div>
                      </div>
                      
                      <div className="divide-y">
                        {previousReports.map((report, index) => (
                          <div key={index} className="grid grid-cols-12 gap-3 p-3 text-sm items-center hover:bg-gray-50">
                            <div className="col-span-5 flex items-center">
                              <FileText className="h-4 w-4 text-wellify-600 mr-2" />
                              <span className="font-medium text-gray-800">{report.name}</span>
                            </div>
                            <div className="col-span-2">{report.type}</div>
                            <div className="col-span-3 text-gray-600">
                              <div className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {report.date}
                              </div>
                            </div>
                            <div className="col-span-2 flex space-x-2">
                              <Button variant="outline" size="sm" className="text-xs h-8 px-2">View</Button>
                              <Button variant="outline" size="sm" className="text-xs h-8 px-2">Share</Button>
                            </div>
                          </div>
                        ))}
                        
                        {/* Show recently uploaded files for demo purposes */}
                        {uploadedFiles.map((file, index) => (
                          <div key={`new-${index}`} className="grid grid-cols-12 gap-3 p-3 text-sm items-center bg-wellify-50">
                            <div className="col-span-5 flex items-center">
                              <FileText className="h-4 w-4 text-wellify-600 mr-2" />
                              <span className="font-medium text-gray-800">{file.name}</span>
                              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">New</span>
                            </div>
                            <div className="col-span-2">{file.type}</div>
                            <div className="col-span-3 text-gray-600">
                              <div className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                {file.date}
                              </div>
                            </div>
                            <div className="col-span-2 flex space-x-2">
                              <Button variant="outline" size="sm" className="text-xs h-8 px-2">View</Button>
                              <Button variant="outline" size="sm" className="text-xs h-8 px-2">Share</Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default ReportUpload;
