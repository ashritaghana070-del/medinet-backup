import React, { useState } from 'react';
import { Search, Plus, Filter, Calendar, Shield, AlertTriangle } from 'lucide-react';
import InsuranceCard from '../../../components/patient/Insurance/Insurancecard';

const Policies = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  const myPolicies = [
    {
      id: 1,
      provider: 'Apollo Munich',
      logo: 'AM',
      coverage: '₹5,00,000',
      premium: '₹12,000/year',
      expiry: 'Dec 15, 2024',
      status: 'Active' as const,
      members: 4
    },
    {
      id: 2,
      provider: 'Star Health',
      logo: 'SH',
      coverage: '₹10,00,000',
      premium: '₹18,500/year',
      expiry: 'Mar 22, 2024',
      status: 'Claimed' as const,
      members: 3
    },
    {
      id: 3,
      provider: 'HDFC ERGO',
      logo: 'HE',
      coverage: '₹3,00,000',
      premium: '₹8,500/year',
      expiry: 'Jan 10, 2024',
      status: 'Expired' as const,
      members: 2
    },
    {
      id: 4,
      provider: 'ICICI Lombard',
      logo: 'IL',
      coverage: '₹7,50,000',
      premium: '₹15,200/year',
      expiry: 'Nov 30, 2024',
      status: 'Active' as const,
      members: 5
    }
  ];

  const filteredPolicies = filterStatus === 'all' 
    ? myPolicies 
    : myPolicies.filter(policy => policy.status.toLowerCase() === filterStatus);

  const handlePolicyClick = (policy: any) => {
    console.log('Policy clicked:', policy);
  };

  const statusCounts = {
    active: myPolicies.filter(p => p.status === 'Active').length,
    claimed: myPolicies.filter(p => p.status === 'Claimed').length,
    expired: myPolicies.filter(p => p.status === 'Expired').length,
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Policies</h1>
          <p className="text-gray-600 mt-1">Manage your confirmed and continuing insurance policies.</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium">
            <Plus size={20} />
            <span>Add New Policy</span>
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search your policies..."
            className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
          >
            <option value="all">All Policies</option>
            <option value="active">Active</option>
            <option value="claimed">Claimed</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {/* Policy Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-900">{myPolicies.length}</p>
              <p className="text-blue-700 font-medium">Total Policies</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-green-900">{statusCounts.active}</p>
              <p className="text-green-700 font-medium">Active Policies</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-900">{statusCounts.claimed}</p>
              <p className="text-yellow-700 font-medium">Claimed Policies</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-900">{statusCounts.expired}</p>
              <p className="text-red-700 font-medium">Expired Policies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Policies Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {filterStatus === 'all' ? 'All Policies' : `${filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)} Policies`}
            <span className="ml-2 text-gray-500">({filteredPolicies.length})</span>
          </h2>
        </div>

        {filteredPolicies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPolicies.map((policy) => (
              <InsuranceCard
                key={policy.id}
                provider={policy.provider}
                logo={policy.logo}
                coverage={policy.coverage}
                premium={policy.premium}
                expiry={policy.expiry}
                status={policy.status}
                members={policy.members}
                onClick={() => handlePolicyClick(policy)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No {filterStatus !== 'all' ? filterStatus : ''} policies found
            </h3>
            <p className="text-gray-600 mb-6">
              {filterStatus === 'all' 
                ? "You don't have any insurance policies yet." 
                : `You don't have any ${filterStatus} policies.`
              }
            </p>
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              Browse Insurance Options
            </button>
          </div>
        )}
      </div>

      {/* Policy Management Tips */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Policy Management Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="text-white w-8 h-8" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Renewal Reminders</h3>
            <p className="text-gray-600 text-sm">Keep track of your policy renewal dates to avoid coverage gaps.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-white w-8 h-8" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Document Storage</h3>
            <p className="text-gray-600 text-sm">Keep digital copies of all your policy documents safe and accessible.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="text-white w-8 h-8" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Network Hospitals</h3>
            <p className="text-gray-600 text-sm">Stay updated with your insurance provider's network hospital list.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Policies;