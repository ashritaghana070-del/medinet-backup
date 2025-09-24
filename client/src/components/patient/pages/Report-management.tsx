import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Filter, 
  Upload, 
  Share2, 
  Download, 
  TrendingUp, 
  AlertTriangle, 
  FileText, 
  Calendar,
  User,
  Shield,
  QrCode,
  Plus,
  Eye,
  Edit,
  Trash2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

// Types
interface MedicalReport {
  id: string;
  title: string;
  type: 'lab' | 'imaging' | 'consultation' | 'prescription' | 'vaccination';
  date: string;
  doctor: string;
  facility: string;
  category: 'normal' | 'abnormal' | 'critical';
  keyFindings: string[];
  abnormalValues: string[];
  fileUrl: string;
  sharedWith: string[];
}

interface EHRRecord {
  id: string;
  type: 'diagnosis' | 'prescription' | 'vaccination' | 'allergy' | 'procedure';
  date: string;
  description: string;
  provider: string;
  status: string;
}

interface TrendData {
  parameter: string;
  values: { date: string; value: number; unit: string }[];
  trend: 'improving' | 'stable' | 'deteriorating';
}

const ReportManagementPage: React.FC = () => {
  // State management
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [ehrRecords, setEhrRecords] = useState<EHRRecord[]>([]);
  const [trends, setTrends] = useState<TrendData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<'reports' | 'ehr' | 'trends'>('reports');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Load mock reports
    const mockReports: MedicalReport[] = [
      {
        id: '1',
        title: 'Blood Test Results',
        type: 'lab',
        date: '2024-01-15',
        doctor: 'Dr. Smith',
        facility: 'City Medical Lab',
        category: 'abnormal',
        keyFindings: ['Elevated cholesterol levels', 'Low vitamin D'],
        abnormalValues: ['Cholesterol: 240 mg/dL', 'Vitamin D: 18 ng/mL'],
        fileUrl: '/reports/blood-test-1.pdf',
        sharedWith: ['Dr. Johnson']
      },
      {
        id: '2',
        title: 'MRI Scan - Brain',
        type: 'imaging',
        date: '2024-01-10',
        doctor: 'Dr. Wilson',
        facility: 'Advanced Imaging Center',
        category: 'normal',
        keyFindings: ['No significant abnormalities detected'],
        abnormalValues: [],
        fileUrl: '/reports/mri-brain.pdf',
        sharedWith: []
      }
    ];

    const mockEHRRecords: EHRRecord[] = [
      {
        id: 'e1',
        type: 'diagnosis',
        date: '2024-01-15',
        description: 'Hypertension Stage 1',
        provider: 'Dr. Smith',
        status: 'Active'
      },
      {
        id: 'e2',
        type: 'prescription',
        date: '2024-01-15',
        description: 'Lisinopril 10mg - Once daily',
        provider: 'Dr. Smith',
        status: 'Current'
      }
    ];

    const mockTrends: TrendData[] = [
      {
        parameter: 'Blood Pressure',
        values: [
          { date: '2024-01-01', value: 140, unit: 'mmHg' },
          { date: '2024-01-15', value: 135, unit: 'mmHg' },
          { date: '2024-02-01', value: 130, unit: 'mmHg' }
        ],
        trend: 'improving'
      }
    ];

    setReports(mockReports);
    setEhrRecords(mockEHRRecords);
    setTrends(mockTrends);
  }, []);

  // Filter reports based on search and filters
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || report.type === filterType;
    const matchesCategory = filterCategory === 'all' || report.category === filterCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  // File upload handler
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Here you would typically upload to your backend
      console.log('File selected for upload:', file.name);
    }
  };

  // Share report handler
  const handleShareReport = (reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    setSelectedReport(report || null);
    setIsShareModalOpen(true);
  };

  // Toggle section expansion
  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  // Report type colors
  const getTypeColor = (type: string) => {
    const colors = {
      lab: 'bg-blue-100 text-blue-800',
      imaging: 'bg-green-100 text-green-800',
      consultation: 'bg-purple-100 text-purple-800',
      prescription: 'bg-orange-100 text-orange-800',
      vaccination: 'bg-teal-100 text-teal-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  // Category badge colors
  const getCategoryColor = (category: string) => {
    const colors = {
      normal: 'bg-green-100 text-green-800',
      abnormal: 'bg-yellow-100 text-yellow-800',
      critical: 'bg-red-100 text-red-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Medical Report Management</h1>
          <p className="text-gray-600 mt-2">Comprehensive digital health history and analysis</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'reports', label: 'Medical Reports', count: reports.length },
                { id: 'ehr', label: 'Health Records', count: ehrRecords.length },
                { id: 'trends', label: 'Trend Analysis', count: trends.length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="bg-gray-200 text-gray-700 rounded-full px-2 py-1 text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search reports, doctors, facilities..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="lab">Lab Reports</option>
              <option value="imaging">Imaging</option>
              <option value="consultation">Consultation</option>
              <option value="prescription">Prescriptions</option>
              <option value="vaccination">Vaccinations</option>
            </select>

            <select
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">All Results</option>
              <option value="normal">Normal</option>
              <option value="abnormal">Abnormal</option>
              <option value="critical">Critical</option>
            </select>

            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <Upload className="h-4 w-4" />
              <span>Upload Report</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Reports List */}
          <div className="lg:col-span-2 space-y-4">
            {filteredReports.map((report) => (
              <div key={report.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                        <FileText className="h-5 w-5 text-blue-500" />
                        <span>{report.title}</span>
                      </h3>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{report.date}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{report.doctor}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(report.type)}`}>
                        {report.type}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(report.category)}`}>
                        {report.category}
                      </span>
                    </div>
                  </div>

                  {/* Key Findings */}
                  {report.keyFindings.length > 0 && (
                    <div className="mb-3">
                      <div 
                        className="flex items-center justify-between cursor-pointer"
                        onClick={() => toggleSection(`findings-${report.id}`)}
                      >
                        <h4 className="font-medium text-gray-900">Key Findings</h4>
                        {expandedSections.has(`findings-${report.id}`) ? 
                          <ChevronUp className="h-4 w-4" /> : 
                          <ChevronDown className="h-4 w-4" />
                        }
                      </div>
                      {expandedSections.has(`findings-${report.id}`) && (
                        <ul className="mt-2 space-y-1">
                          {report.keyFindings.map((finding, index) => (
                            <li key={index} className="text-sm text-gray-700 flex items-start space-x-2">
                              <span className="text-blue-500 mt-0.5">•</span>
                              <span>{finding}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Abnormal Values */}
                  {report.abnormalValues.length > 0 && (
                    <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <h4 className="font-medium text-yellow-800">Abnormal Values</h4>
                      </div>
                      <ul className="space-y-1">
                        {report.abnormalValues.map((value, index) => (
                          <li key={index} className="text-sm text-yellow-700">{value}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 flex items-center space-x-1 text-sm">
                        <Eye className="h-4 w-4" />
                        <span>View</span>
                      </button>
                      <button 
                        onClick={() => handleShareReport(report.id)}
                        className="text-green-600 hover:text-green-800 flex items-center space-x-1 text-sm"
                      >
                        <Share2 className="h-4 w-4" />
                        <span>Share</span>
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 flex items-center space-x-1 text-sm">
                        <Download className="h-4 w-4" />
                        <span>Download</span>
                      </button>
                    </div>
                    <div className="text-xs text-gray-500">
                      {report.sharedWith.length > 0 ? (
                        <span>Shared with {report.sharedWith.length} doctor(s)</span>
                      ) : (
                        <span>Not shared</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Report Overview</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Reports</span>
                  <span className="font-semibold">{reports.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Abnormal Results</span>
                  <span className="font-semibold text-yellow-600">
                    {reports.filter(r => r.category === 'abnormal').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Critical Results</span>
                  <span className="font-semibold text-red-600">
                    {reports.filter(r => r.category === 'critical').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Recent Trends */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <span>Health Trends</span>
              </h3>
              <div className="space-y-4">
                {trends.map((trend) => (
                  <div key={trend.parameter} className="border-l-4 border-green-500 pl-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm">{trend.parameter}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        trend.trend === 'improving' ? 'bg-green-100 text-green-800' :
                        trend.trend === 'deteriorating' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {trend.trend}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      Latest: {trend.values[trend.values.length - 1].value} {trend.values[trend.values.length - 1].unit}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Status */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-500" />
                <span>Security Status</span>
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between items-center text-green-600">
                  <span>Data Encryption</span>
                  <span>Active</span>
                </div>
                <div className="flex justify-between items-center text-green-600">
                  <span>Secure Storage</span>
                  <span>Enabled</span>
                </div>
                <div className="flex justify-between items-center text-blue-600">
                  <span>Shared Access</span>
                  <span>Limited</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">Upload Medical Report</h3>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 mb-2">Drag and drop your report or click to browse</p>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 cursor-pointer inline-block"
                >
                  Choose File
                </label>
                {uploadedFile && (
                  <p className="text-sm text-green-600 mt-2">{uploadedFile.name} selected</p>
                )}
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle upload logic here
                    setIsUploadModalOpen(false);
                    setUploadedFile(null);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  disabled={!uploadedFile}
                >
                  Upload Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {isShareModalOpen && selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">Share Report</h3>
              <p className="text-gray-600 mb-4">Share "{selectedReport.title}" securely with healthcare providers</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Share via Link
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={`https://medinetplus.com/share/${selectedReport.id}`}
                      readOnly
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    />
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm">
                      Copy Link
                    </button>
                  </div>
                </div>

                <div className="text-center">
                  <div className="bg-white p-4 inline-block rounded-lg">
                    <QrCode className="h-24 w-24 mx-auto" />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Scan QR code to access report</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Share with specific doctor
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="email"
                      placeholder="doctor@hospital.com"
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    />
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm">
                      Send
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setIsShareModalOpen(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportManagementPage;