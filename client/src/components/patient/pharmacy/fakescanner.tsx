import React, { useState, useEffect } from 'react';
import { Camera, Smartphone, Download, AlertTriangle, Scan, X, CheckCircle, XCircle } from 'lucide-react';

const MedicineScannerPage = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [scanAttempted, setScanAttempted] = useState(false);
  const [showAppPrompt, setShowAppPrompt] = useState(false);

  const handleScanAttempt = () => {
    setShowScanner(true);
    setScanAttempted(true);
    
    // Simulate scanning attempt and failure
    setTimeout(() => {
      setShowScanner(false);
      setShowAppPrompt(true);
    }, 2000);
  };

  const closeAppPrompt = () => {
    setShowAppPrompt(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Main Scanner Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Scan className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">MediScan</h1>
            <p className="text-white/80">Medicine Safety Scanner</p>
          </div>

          {/* Scanner Interface */}
          <div className="relative mb-8">
            <div className="bg-black/30 rounded-2xl aspect-square flex items-center justify-center border-4 border-dashed border-white/30 relative overflow-hidden">
              {showScanner ? (
                // Scanning Animation
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent animate-pulse"></div>
                  <div className="absolute w-16 h-16 border-4 border-green-400 rounded-full animate-spin"></div>
                  <Camera className="w-12 h-12 text-green-400 animate-pulse" />
                </div>
              ) : (
                // Default Camera View
                <div className="text-center">
                  <Camera className="w-16 h-16 text-white/60 mx-auto mb-4" />
                  <p className="text-white/60 text-sm">Position medicine in frame</p>
                </div>
              )}
              
              {/* Scanning Overlay */}
              <div className="absolute inset-4 border-2 border-white/40 rounded-xl">
                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-green-400 rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-green-400 rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-green-400 rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-green-400 rounded-br-lg"></div>
              </div>
            </div>
          </div>

          {/* Scan Button */}
          <button
            onClick={handleScanAttempt}
            disabled={showScanner}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {showScanner ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Scanning...
              </>
            ) : (
              <>
                <Scan className="w-5 h-5" />
                Scan Medicine
              </>
            )}
          </button>

          {/* Feature List */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-3 text-white/80">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Verify medicine authenticity</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>Check expiry dates</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <XCircle className="w-5 h-5 text-red-400" />
              <span className="line-through">Works on website</span>
            </div>
          </div>
        </div>

        {/* Website Limitation Notice */}
        <div className="mt-6 bg-amber-500/20 backdrop-blur-xl rounded-2xl p-4 border border-amber-300/30">
          <div className="flex items-center gap-3 text-amber-200">
            <AlertTriangle className="w-5 h-5" />
            <div>
              <p className="font-semibold">Limited Web Functionality</p>
              <p className="text-sm text-amber-200/80">Camera features require mobile app</p>
            </div>
          </div>
        </div>
      </div>

      {/* App Download Modal */}
      {showAppPrompt && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full relative">
            <button
              onClick={closeAppPrompt}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Website Not Supported</h3>
              <p className="text-gray-600 mb-6">
                Medicine scanning requires camera access and advanced features only available in our mobile application.
              </p>

              <div className="space-y-3">
                <button className="w-full bg-black text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                  <Download className="w-5 h-5" />
                  Download for iOS
                </button>
                <button className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors">
                  <Download className="w-5 h-5" />
                  Download for Android
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Scan QR codes, verify medicines, and ensure your safety with our mobile app.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating App Icons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 border border-white/30">
          <Smartphone className="w-6 h-6 text-white" />
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 border border-white/30 animate-bounce">
          <Download className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
};

export default MedicineScannerPage;