import React, { useState } from 'react';
import { Plus, Search, Filter, FileText, Clock, CheckCircle, XCircle, AlertCircle, Calendar, DollarSign } from 'lucide-react';

const Claims = () => {
  const [activeTab, setActiveTab] = useState('active');

  const claims = [
    {
      id: 'CLM-2024-001',
      provider: 'Apollo Munich',
      type: 'Hospitalization',
      amount: '₹85,000',
      claimedAmount: '₹78,500',
      date: '2024-01-15',
      status: 'Approved',
      hospital: 'Apollo Hospital, Delhi',
      description: 'Cardiac Surgery - Angioplasty'
    },
    {
      id: 'CLM-2024-002',
      provider: 'Star Health',
      type: 'OPD Treatment',
      amount: '₹12,500',
      claimedAmount: '₹10,000',
      date: '2024-01-20',
      status: 'Pending',
      hospital: 'Max Hospital, Mumbai',
      description: 'Diabetes Treatment and Consultation'
    },
    {
      id: 'CLM-2024-003',
      provider: 'ICICI Lombard',
      type: 'Emergency',
      amount: '₹45,000',
      claimedAmount: '₹42,000',
      date: '2024-01-08',
      status: 'Processing',
      hospital: 'Fortis Hospital, Bangalore',
      description: 'Emergency Treatment - Accident'
    },
    {
      id: 'CLM-2023-045',
      provider: 'HDFC ERGO',
      type: 'Dental',
      amount: '₹8,500',
      claimedAmount: '₹0',
      date: '2023-12-28',
      status: 'Rejected',
      hospital: 'Dental Care Center',
      description: 'Cosmetic Dental Procedure'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Pending':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'Processing':
        return <AlertCircle className="w-5 h-5 text-blue-600" />;
      case 'Rejected':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredClaims = activeTab === 'active' 
    ? claims.filter(claim => ['Pending', 'Processing'].includes(claim.status))
    : claims;

  const claimStats = {
    total: claims.length,
    approved: claims.filter(c => c.status === 'Approved').length,
    pending: claims.filter(c => c.status === 'Pending').length,
    processing: claims.filter(c => c.status === 'Processing').length,
    totalClaimed: claims.reduce((sum, c) => sum + parseInt(c.claimedAmount.replace(/[₹,]/g, '')), 0)
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Claims Management</h1>
          <p className="text-gray-600 mt-1">Track and manage your insurance claims</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium">
          <Plus size={20} />
          <span>File New Claim</span>
        </button>
      </div>

      {/* Claims Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-900">{claimStats.total}</p>
              <p className="text-blue-700 text-sm font-medium">Total Claims</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-green-900">{claimStats.approved}</p>
              <p className="text-green-700 text-sm font-medium">Approved</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-900">{claimStats.pending}</p>
              <p className="text-yellow-700 text-sm font-medium">Pending</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-900">{claimStats.processing}</p>
              <p className="text-purple-700 text-sm font-medium">Processing</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-indigo-900">₹{(claimStats.totalClaimed / 100000).toFixed(1)}L</p>
              <p className="text-indigo-700 text-sm font-medium">Total Claimed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs and Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'active'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Active Claims
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === 'all'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All Claims
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search claims..."
              className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            />
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter size={16} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Claims List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Claim ID</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Provider</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Type</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Hospital</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Amount</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Date</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredClaims.map((claim) => (
                <tr key={claim.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-gray-900">{claim.id}</p>
                      <p className="text-sm text-gray-500">{claim.description}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{claim.provider}</td>
                  <td className="py-4 px-6">
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                      {claim.type}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{claim.hospital}</td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-semibold text-gray-900">{claim.amount}</p>
                      <p className="text-sm text-gray-500">Claimed: {claim.claimedAmount}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{claim.date}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(claim.status)}
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                        {claim.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                        View Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Claim Process Guide */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to File a Claim</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">1</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Inform Provider</h3>
            <p className="text-gray-600 text-sm">Notify your insurance provider within 24 hours of treatment.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">2</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Submit Documents</h3>
            <p className="text-gray-600 text-sm">Upload all required medical documents and bills.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">3</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Verification</h3>
            <p className="text-gray-600 text-sm">Insurance company verifies your claim and documents.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">4</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Settlement</h3>
            <p className="text-gray-600 text-sm">Receive claim settlement within 7-15 business days.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Claims;