import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SuperAdminDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPendingDoctors = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (!token) {
          navigate('Super-Admin-Login');
          return;
        }
        const response = await axios.get('http://localhost:4000/api/admin/doctors/pending', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDoctors(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch doctors');
        if (err.response?.status === 401) {
          navigate('Super-Admin-Login');
        }
      }
    };
    fetchPendingDoctors();
  }, [navigate]);

  const handleAction = async (doctorId, action) => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.post(
        'http://localhost:4000/api/admin/doctors/approve',
        { doctorId, action },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setDoctors(doctors.filter((doctor) => doctor._id !== doctorId));
    } catch (err) {
      setError(err.response?.data?.message || `Failed to ${action} doctor`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">Super Admin Dashboard - Pending Doctors</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {doctors.length === 0 ? (
          <p className="text-center text-gray-600">No pending doctors</p>
        ) : (
          <div className="grid gap-4">
            {doctors.map((doctor) => (
              <div key={doctor._id} className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold">
                  {doctor.firstName} {doctor.lastName}
                </h3>
                <p>Email: {doctor.email}</p>
                <p>License: {doctor.licenseNumber}</p>
                <p>Specialization: {doctor.specialization}</p>
                <p>Hospital: {doctor.hospital}</p>
                <p>Registered: {new Date(doctor.createdAt).toLocaleDateString()}</p>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => handleAction(doctor._id, 'approve')}
                    className="bg-teal-500 text-white px-4 py-2 rounded hover:bg-teal-600"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleAction(doctor._id, 'reject')}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminDashboard;