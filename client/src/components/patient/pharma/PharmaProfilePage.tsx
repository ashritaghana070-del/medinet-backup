import { useState } from 'react';
import { FiUser, FiPackage, FiClock, FiMapPin, FiCreditCard, FiHeart, FiSettings, FiLogOut } from 'react-icons/fi';
import { BsCheckCircleFill, BsTruck } from 'react-icons/bs';
import { MdMedicalServices, MdLocalPharmacy } from 'react-icons/md';
import Header from '../pharma/header';
import Footer from '../pharma/Footer';

const PharmacyProfilePage = () => {
  const [activeTab, setActiveTab] = useState('orders');
  const [prescriptionUploaded, setPrescriptionUploaded] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Sample data
  const user = {
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 43210",
    membership: "Gold Member",
    points: 1250,
    joinedDate: "15 Jan 2021"
  };

  const orders = [
    {
      id: "#ORD-78945",
      date: "12 May 2023",
      status: "Delivered",
      items: [
        { name: "Paracetamol 500mg", quantity: 2, price: 25 },
        { name: "Azithromycin 250mg", quantity: 1, price: 120 },
        { name: "Vitamin C 500mg", quantity: 1, price: 45 }
      ],
      total: 215,
      deliveryDate: "15 May 2023",
      trackingId: "TRK-784512"
    },
    {
      id: "#ORD-78412",
      date: "5 May 2023",
      status: "In Transit",
      items: [
        { name: "Cetirizine 10mg", quantity: 3, price: 30 },
        { name: "Omeprazole 20mg", quantity: 1, price: 55 }
      ],
      total: 145,
      deliveryDate: "8 May 2023",
      trackingId: "TRK-784512"
    },
    {
      id: "#ORD-77896",
      date: "28 Apr 2023",
      status: "Processing",
      items: [
        { name: "Atorvastatin 20mg", quantity: 1, price: 85 },
        { name: "Metformin 500mg", quantity: 2, price: 60 }
      ],
      total: 205,
      deliveryDate: "30 Apr 2023",
      trackingId: "TRK-778451"
    }
  ];

  const prescriptions = [
    {
      id: "RX-45678",
      doctor: "Dr. Anjali Mehta",
      date: "10 May 2023",
      items: ["Paracetamol 500mg", "Azithromycin 250mg"],
      status: "Filled"
    },
    {
      id: "RX-45231",
      doctor: "Dr. Rajiv Malhotra",
      date: "3 May 2023",
      items: ["Cetirizine 10mg", "Omeprazole 20mg"],
      status: "Pending"
    }
  ];

  const addresses = [
    {
      id: 1,
      type: "Home",
      address: "12-B, Green Park Apartments, MG Road, Bangalore - 560001",
      isDefault: true
    },
    {
      id: 2,
      type: "Work",
      address: "Tech Park, Tower B, Floor 8, Whitefield, Bangalore - 560066",
      isDefault: false
    }
  ];

  const handlePrescriptionUpload = (e) => {
    // Simulate upload progress
    const file = e.target.files[0];
    if (file) {
      setPrescriptionUploaded(false);
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setPrescriptionUploaded(true);
        }
      }, 200);
    }
  };

  const renderOrderStatus = (status) => {
    switch (status) {
      case "Delivered":
        return <span className="flex items-center text-green-600"><BsCheckCircleFill className="mr-1" /> Delivered</span>;
      case "In Transit":
        return <span className="flex items-center text-blue-600"><BsTruck className="mr-1" /> In Transit</span>;
      case "Processing":
        return <span className="flex items-center text-yellow-600"><FiClock className="mr-1" /> Processing</span>;
      default:
        return <span>{status}</span>;
    }
  };

  return (
    <>
      <Header onCartCheckout={() => {}} />
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <FiUser className="text-3xl text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-gray-600 text-sm">{user.email}</p>
                <div className="mt-2 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                  {user.membership}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-between mb-3">
                  <span className="text-gray-600">Reward Points:</span>
                  <span className="font-medium">{user.points} pts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Member Since:</span>
                  <span className="font-medium">{user.joinedDate}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center w-full px-4 py-3 rounded-lg ${activeTab === 'orders' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <FiPackage className="mr-3" />
                  My Orders
                </button>
                <button
                  onClick={() => setActiveTab('prescriptions')}
                  className={`flex items-center w-full px-4 py-3 rounded-lg ${activeTab === 'prescriptions' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <MdMedicalServices className="mr-3" />
                  My Prescriptions
                </button>
                <button
                  onClick={() => setActiveTab('addresses')}
                  className={`flex items-center w-full px-4 py-3 rounded-lg ${activeTab === 'addresses' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <FiMapPin className="mr-3" />
                  My Addresses
                </button>
                <button
                  onClick={() => setActiveTab('payments')}
                  className={`flex items-center w-full px-4 py-3 rounded-lg ${activeTab === 'payments' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <FiCreditCard className="mr-3" />
                  Payment Methods
                </button>
               
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="md:w-3/4">
            {activeTab === 'orders' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">My Orders</h2>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View All Orders
                  </button>
                </div>

                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                        <div>
                          <h3 className="font-medium text-gray-800">Order {order.id}</h3>
                          <p className="text-sm text-gray-500">Placed on {order.date}</p>
                        </div>
                        <div className="mt-2 sm:mt-0">
                          {renderOrderStatus(order.status)}
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-3">Medicines Ordered:</h4>
                        <ul className="space-y-2 mb-4">
                          {order.items.map((item, index) => (
                            <li key={index} className="flex justify-between">
                              <span>{item.name} × {item.quantity}</span>
                              <span>₹{item.price * item.quantity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-gray-600">Estimated Delivery: {order.deliveryDate}</p>
                            <p className="text-sm text-gray-600">Tracking ID: {order.trackingId}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Total Amount</p>
                            <p className="font-bold text-gray-800">₹{order.total}</p>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-4 mt-4 flex justify-end space-x-3">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                          Track Order
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                          Reorder
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'prescriptions' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">My Prescriptions</h2>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                    Upload Prescription
                  </button>
                </div>

                {/* Prescription Upload Box */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-8">
                  <input 
                    type="file" 
                    id="prescription-upload" 
                    className="hidden" 
                    onChange={handlePrescriptionUpload}
                    accept="image/*,.pdf"
                  />
                  {!prescriptionUploaded ? (
                    <>
                      <MdMedicalServices className="mx-auto text-4xl text-gray-400 mb-3" />
                      <label htmlFor="prescription-upload" className="cursor-pointer">
                        <p className="text-gray-600 mb-2">Drag & drop your prescription here or click to browse</p>
                        <p className="text-sm text-gray-500 mb-4">Supports JPG, PNG, PDF (Max 5MB)</p>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                          Select File
                        </button>
                      </label>
                      {uploadProgress > 0 && uploadProgress < 100 && (
                        <div className="mt-4">
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div 
                              className="bg-blue-600 h-2.5 rounded-full" 
                              style={{ width: `${uploadProgress}%` }}
                            ></div>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">Uploading... {uploadProgress}%</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center">
                      <BsCheckCircleFill className="mx-auto text-4xl text-green-500 mb-3" />
                      <p className="text-gray-800 font-medium mb-1">Prescription Uploaded Successfully!</p>
                      <p className="text-gray-600 text-sm">Our team will verify your prescription and contact you shortly.</p>
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-medium text-gray-800 mb-4">Recent Prescriptions</h3>
                <div className="space-y-4">
                  {prescriptions.map((prescription) => (
                    <div key={prescription.id} className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-800">Prescription {prescription.id}</h4>
                          <p className="text-sm text-gray-600">From {prescription.doctor}</p>
                          <p className="text-sm text-gray-600">Date: {prescription.date}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs ${
                          prescription.status === 'Filled' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {prescription.status}
                        </span>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <h5 className="text-sm font-medium text-gray-700 mb-2">Medicines:</h5>
                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                          {prescription.items.map((item, index) => (
                            <li key={index}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                          Order Medicines
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">My Addresses</h2>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                    Add New Address
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {addresses.map((address) => (
                    <div 
                      key={address.id} 
                      className={`border rounded-lg p-5 hover:shadow-md transition-shadow ${
                        address.isDefault ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-medium text-gray-800 flex items-center">
                            {address.type} 
                            {address.isDefault && (
                              <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">
                                Default
                              </span>
                            )}
                          </h3>
                          <p className="text-gray-600 mt-2">{address.address}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex space-x-3">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">
                          Edit
                        </button>
                        {!address.isDefault && (
                          <button className="text-blue-600 hover:text-blue-800 text-sm">
                            Set as Default
                          </button>
                        )}
                        <button className="text-red-600 hover:text-red-800 text-sm">
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Payment Methods</h2>
                <div className="border border-gray-200 rounded-lg p-5 mb-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                        <FiCreditCard className="text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">Credit/Debit Card</h3>
                        <p className="text-sm text-gray-600">VISA •••• •••• •••• 4242</p>
                      </div>
                    </div>
                    <button className="text-red-600 hover:text-red-800 text-sm">
                      Remove
                    </button>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-5 mb-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                          <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">UPI</h3>
                        <p className="text-sm text-gray-600">rahul.sharma@upi</p>
                      </div>
                    </div>
                    <button className="text-red-600 hover:text-red-800 text-sm">
                      Remove
                    </button>
                  </div>
                </div>

                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
                  </svg>
                  Add New Payment Method
                </button>
              </div>
            )}

            
            
        
      

          </div>
        </div>
      </div>
    </div>
      <Footer/>
    </>
  );
};

export default PharmacyProfilePage;