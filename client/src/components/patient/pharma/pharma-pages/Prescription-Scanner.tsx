import React, { useState, useRef } from 'react';



const PrescriptionScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [prescriptionImage, setPrescriptionImage] = useState(null);
  const [medicines, setMedicines] = useState([]);
  const [cart, setCart] = useState([]);
  const [showPharmacy, setShowPharmacy] = useState(false);
  const fileInputRef = useRef(null);

  // Mock AI-scanned medicines data
  const mockMedicines = [
    { id: 1, name: 'Amoxicillin', generic: 'Amoxicillin', dosage: '500mg', frequency: '3 times daily', brands: [
      { id: 101, name: 'Amoxil', price: 12.99, rating: 4.5, manufacturer: 'GlaxoSmithKline' },
      { id: 102, name: 'Trimox', price: 9.99, rating: 4.2, manufacturer: 'Apotex' },
      { id: 103, name: 'Moxatag', price: 15.99, rating: 4.7, manufacturer: 'Pfizer' }
    ]},
    { id: 2, name: 'Atorvastatin', generic: 'Atorvastatin Calcium', dosage: '20mg', frequency: 'once daily', brands: [
      { id: 201, name: 'Lipitor', price: 25.99, rating: 4.8, manufacturer: 'Pfizer' },
      { id: 202, name: 'Atorva', price: 18.99, rating: 4.3, manufacturer: 'Aurobindo' },
      { id: 203, name: 'Torvast', price: 21.99, rating: 4.6, manufacturer: 'Dr. Reddy' }
    ]},
    { id: 3, name: 'Metformin', generic: 'Metformin HCl', dosage: '850mg', frequency: '2 times daily', brands: [
      { id: 301, name: 'Glucophage', price: 10.99, rating: 4.4, manufacturer: 'Bristol-Myers Squibb' },
      { id: 302, name: 'Fortamet', price: 13.99, rating: 4.1, manufacturer: 'Shionogi' },
      { id: 303, name: 'Glumetza', price: 16.99, rating: 4.5, manufacturer: 'Salix' }
    ]}
  ];

  const handleScanPrescription = () => {
    setScanning(true);
    // Simulate scanning process
    setTimeout(() => {
      setScanning(false);
      setPrescriptionImage('/prescription-sample.jpg'); // This would be the actual image in a real app
      setMedicines(mockMedicines);
      setShowPharmacy(true);
    }, 2000);
  };

  const handleUploadPrescription = () => {
    fileInputRef.current.click();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPrescriptionImage(URL.createObjectURL(file));
      setScanning(true);
      // Simulate AI processing
      setTimeout(() => {
        setScanning(false);
        setMedicines(mockMedicines);
        setShowPharmacy(true);
      }, 2000);
    }
  };

  const addToCart = (medicineId, brandId) => {
    const medicine = medicines.find(m => m.id === medicineId);
    const brand = medicine.brands.find(b => b.id === brandId);
    
    const cartItem = {
      medicineId,
      brandId,
      name: medicine.name,
      brand: brand.name,
      price: brand.price,
      dosage: medicine.dosage,
      quantity: 1
    };
    
    setCart([...cart, cartItem]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-blue-800">Medinet+ Prescription Scanner</h1>
          <p className="text-gray-600">Upload or scan your prescription to get started</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Prescription Scanning */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-blue-700">Scan Your Prescription</h2>
            
            <div className="flex flex-col space-y-4 mb-6">
              <button 
                onClick={handleScanPrescription}
                disabled={scanning}
                className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center"
              >
                {scanning ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Scanning...
                  </>
                ) : 'Scan Using Camera'}
              </button>
              
              <button 
                onClick={handleUploadPrescription}
                className="border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 px-4 rounded-lg font-medium"
              >
                Upload Prescription Image
              </button>
              
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
            
            {prescriptionImage && (
              <div className="mt-6">
                <h3 className="text-lg font-medium mb-2">Your Prescription</h3>
                <div className="border rounded-lg p-2">
                  <img 
                    src={prescriptionImage} 
                    alt="Prescription" 
                    className="w-full h-64 object-contain rounded"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Pharmacy & Cart */}
          <div className="bg-white rounded-lg shadow-md p-6">
            {showPharmacy ? (
              <>
                <h2 className="text-xl font-semibold mb-4 text-green-700">AI-Scanned Medicines</h2>
                <p className="text-gray-600 mb-6">Our AI has identified these medicines from your prescription. Select your preferred brands.</p>
                
                <div className="space-y-6">
                  {medicines.map(medicine => (
                    <div key={medicine.id} className="border rounded-lg p-4">
                      <h3 className="font-medium text-lg">{medicine.name} ({medicine.dosage})</h3>
                      <p className="text-gray-600 text-sm">{medicine.generic} • {medicine.frequency}</p>
                      
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                        {medicine.brands.map(brand => (
                          <div key={brand.id} className="border rounded p-3 hover:shadow-md transition-shadow">
                            <h4 className="font-medium">{brand.name}</h4>
                            <p className="text-sm text-gray-600">{brand.manufacturer}</p>
                            <div className="flex items-center mt-1">
                              <span className="text-yellow-500">★</span>
                              <span className="text-sm ml-1">{brand.rating}</span>
                            </div>
                            <div className="flex justify-between items-center mt-3">
                              <span className="font-bold text-green-700">${brand.price}</span>
                              <button 
                                onClick={() => addToCart(medicine.id, brand.id)}
                                className="bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded text-sm"
                              >
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <h3 className="text-lg font-medium text-gray-600">Scan or upload your prescription</h3>
                <p className="text-gray-500 mt-2">Our AI will analyze it and suggest the best medication options</p>
              </div>
            )}
          </div>
        </div>

        {/* Shopping Cart */}
        {cart.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-purple-700">Your Cart</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Medicine</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dosage</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {cart.map((item, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.brand}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.dosage}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${item.price}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <button 
                          onClick={() => removeFromCart(index)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan="3" className="px-6 py-4 text-sm font-medium text-gray-900 text-right">Total:</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">${calculateTotal()}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-6 rounded-lg font-medium">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrescriptionScanner;