import React, { useState } from 'react';
import { CreditCard, Download, Calendar, Filter, Search, TrendingUp } from 'lucide-react';

const Billing = () => {
  const [filterStatus, setFilterStatus] = useState('all');

  const billingHistory = [
    {
      id: '#INV-001',
      provider: 'Apollo Munich',
      date: '2024-01-01',
      amount: '₹12,000',
      status: 'Paid',
      dueDate: '2024-01-15',
      paymentMethod: 'UPI',
      type: 'Premium'
    },
    {
      id: '#INV-002',
      provider: 'Star Health',
      date: '2023-12-15',
      amount: '₹18,500',
      status: 'Paid',
      dueDate: '2023-12-30',
      paymentMethod: 'Credit Card',
      type: 'Premium'
    },
    {
      id: '#INV-003',
      provider: 'ICICI Lombard',
      date: '2023-11-20',
      amount: '₹15,200',
      status: 'Overdue',
      dueDate: '2023-12-05',
      paymentMethod: 'Pending',
      type: 'Premium'
    },
    {
      id: '#INV-004',
      provider: 'HDFC ERGO',
      date: '2023-10-10',
      amount: '₹8,500',
      status: 'Paid',
      dueDate: '2023-10-25',
      paymentMethod: 'Net Banking',
      type: 'Premium'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'text-green-600 bg-green-100';
      case 'Pending':
        return 'text-yellow-600 bg-yellow-100';
      case 'Overdue':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const filteredBills = filterStatus === 'all' 
    ? billingHistory 
    : billingHistory.filter(bill => bill.status.toLowerCase() === filterStatus);

  const billStats = {
    totalPaid: billingHistory.filter(b => b.status === 'Paid').reduce((sum, b) => sum + parseInt(b.amount.replace(/[₹,]/g, '')), 0),
    pending: billingHistory.filter(b => b.status === 'Pending').length,
    overdue: billingHistory.filter(b => b.status === 'Overdue').length
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Billing & Payments</h1>
          <p className="text-gray-600 mt-1">View and manage your insurance payments</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center space-x-2">
          <CreditCard size={20} />
          <span>Make Payment</span>
        </button>
      </div>

      {/* Payment Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-green-700 text-sm font-medium">Total Paid</p>
              <p className="text-2xl font-bold text-green-900">₹{(billStats.totalPaid / 100000).toFixed(1)}L</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-yellow-700 text-sm font-medium">Pending Bills</p>
              <p className="text-2xl font-bold text-yellow-900">{billStats.pending}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-red-700 text-sm font-medium">Overdue</p>
              <p className="text-2xl font-bold text-red-900">{billStats.overdue}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-indigo-700 text-sm font-medium">Next Payment</p>
              <p className="text-lg font-bold text-indigo-900">Dec 15, 2024</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search billing history..."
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
            <option value="all">All Payments</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Billing History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Invoice #</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Provider</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Date</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Amount</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Due Date</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Payment Method</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredBills.map((bill) => (
                <tr key={bill.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6 font-medium text-gray-900">{bill.id}</td>
                  <td className="py-4 px-6 text-gray-700">{bill.provider}</td>
                  <td className="py-4 px-6 text-gray-700">{bill.date}</td>
                  <td className="py-4 px-6 font-semibold text-gray-900">{bill.amount}</td>
                  <td className="py-4 px-6 text-gray-700">{bill.dueDate}</td>
                  <td className="py-4 px-6 text-gray-700">{bill.paymentMethod}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(bill.status)}`}>
                      {bill.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button className="text-indigo-600 hover:text-indigo-700 font-medium">
                        View
                      </button>
                      <button className="text-gray-500 hover:text-gray-700">
                        <Download size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Accepted Payment Methods</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
              <span className="text-2xl">💳</span>
            </div>
            <p className="font-medium text-gray-900">Credit Card</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
              <span className="text-2xl">💳</span>
            </div>
            <p className="font-medium text-gray-900">Debit Card</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
              <span className="text-2xl">📱</span>
            </div>
            <p className="font-medium text-gray-900">UPI</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
              <span className="text-2xl">🏦</span>
            </div>
            <p className="font-medium text-gray-900">Net Banking</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Billing;