
// components/patient/pharmacy/HospitalDetail.tsx
import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { 
  ArrowLeft, Phone, MapPin, Star, Users, Calendar, Stethoscope, Clock, Shield, 
  Navigation, MessageCircle, ThumbsUp, ThumbsDown, Send, Map
} from "lucide-react";
import { hospitals } from "../pharmacy/hospitalData.js";

const HospitalDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [newComment, setNewComment] = useState("");
  const [userRating, setUserRating] = useState(0);

  // Clean the slug (remove leading slash if present)
  const cleanSlug = slug?.startsWith('/') ? slug.slice(1) : slug;
  
  // Find the hospital by slug (try both with and without slash)
  const hospital = hospitals.find(h => 
    h.slug === slug || h.slug === `/${slug}` || h.slug === cleanSlug || h.slug === `/${cleanSlug}`
  );

  // Sample user comments data
  const [comments, setComments] = useState([
    {
      id: 1,
      user: "Rahul Sharma",
      rating: 5,
      comment: "Excellent service and caring staff. The doctors were very professional.",
      date: "2024-01-15",
      likes: 12,
      dislikes: 2
    },
    {
      id: 2,
      user: "Priya Patel",
      rating: 4,
      comment: "Good facilities but waiting time was a bit long. Overall satisfied.",
      date: "2024-01-10",
      likes: 8,
      dislikes: 1
    },
    {
      id: 3,
      user: "Amit Kumar",
      rating: 5,
      comment: "Emergency services saved my father's life. Thank you to the entire team!",
      date: "2024-01-05",
      likes: 25,
      dislikes: 0
    }
  ]);

  // Function to handle new comment submission
  const handleAddComment = () => {
    if (newComment.trim() && userRating > 0) {
      const newCommentObj = {
        id: comments.length + 1,
        user: "Current User",
        rating: userRating,
        comment: newComment,
        date: new Date().toISOString().split('T')[0],
        likes: 0,
        dislikes: 0
      };
      setComments([newCommentObj, ...comments]);
      setNewComment("");
      setUserRating(0);
    }
  };

  // Function to open Google Maps navigation
  const openGoogleMaps = () => {
    const address = encodeURIComponent(hospital.address);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
  };

  // Function to open Google Maps location
  const openGoogleMapsLocation = () => {
    const { latitude, longitude } = hospital;
    window.open(`https://www.google.com/maps?q=${latitude},${longitude}`, '_blank');
  };

  // If hospital not found, show 404
  if (!hospital) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Hospital Not Found</h1>
          <p className="text-gray-600 mb-6">The hospital you're looking for doesn't exist.</p>
          <Link 
            to="/hospital-info"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Back to Hospitals
          </Link>
        </div>
      </div>
    );
  }

  // Function to get dashboard route
  const getDashboardRoute = () => {
    if (hospital.slug) {
      // return hospital.slug;
      return `/${hospital.slug}`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            
            <div className="flex items-center gap-4">
              <Link
                to="/my-appointments"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                <Calendar className="h-4 w-4" />
                <span>My Appointments</span>
              </Link>
              
              <Link 
                to={getDashboardRoute()}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                <Shield className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hospital Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="relative h-80">
            <img
              src={hospital.imageUrl}
              alt={hospital.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h1 className="text-4xl font-bold mb-2">{hospital.name}</h1>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2 bg-black bg-opacity-50 px-3 py-1 rounded-full">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{hospital.rating}</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  hospital.type === "Government" 
                    ? "bg-green-600 text-white" 
                    : "bg-purple-600 text-white"
                }`}>
                  {hospital.type}
                </span>
                {hospital.emergency && (
                  <span className="bg-red-600 px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                    24/7 Emergency
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-indigo-600 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-700 mt-1">{hospital.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-green-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Phone</h3>
                      <p className="text-gray-700 mt-1">{hospital.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-blue-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Capacity</h3>
                      <p className="text-gray-700 mt-1">{hospital.beds} beds</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Stethoscope className="h-5 w-5 text-purple-600" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Specialty</h3>
                      <p className="text-gray-700 mt-1">{hospital.specialty}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps Navigation */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={openGoogleMaps}
                  className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  <Navigation className="h-5 w-5" />
                  Get Directions
                </button>
                <button
                  onClick={openGoogleMapsLocation}
                  className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-4 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  <Map className="h-5 w-5" />
                  View on Map
                </button>
              </div>
            </div>

            {/* Departments */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Departments & Services</h2>
              <div className="flex flex-wrap gap-3">
                {hospital.departments.map((dept, index) => (
                  <span 
                    key={index}
                    className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-200 transition-colors"
                  >
                    {dept}
                  </span>
                ))}
              </div>
            </div>

            {/* User Reviews and Ratings Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="h-6 w-6 text-indigo-600" />
                <h2 className="text-2xl font-bold text-gray-900">Patient Reviews</h2>
              </div>

              {/* Add Review Section */}
              <div className="mb-8 p-4 bg-gray-50 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Share Your Experience</h3>
                
                {/* Star Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-gray-700">Your Rating:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setUserRating(star)}
                        className="text-2xl focus:outline-none"
                      >
                        {star <= userRating ? (
                          <Star className="h-6 w-6 text-yellow-400 fill-current" />
                        ) : (
                          <Star className="h-6 w-6 text-gray-300" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Comment Input */}
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Share your experience with this hospital..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleAddComment}
                    disabled={!newComment.trim() || userRating === 0}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    <Send className="h-4 w-4" />
                    Post
                  </button>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-6">
                {comments.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.user}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating
                                    ? "text-yellow-400 fill-current"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-3">{review.comment}</p>
                    
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 text-gray-500 hover:text-green-600 transition-colors">
                        <ThumbsUp className="h-4 w-4" />
                        <span className="text-sm">{review.likes}</span>
                      </button>
                      <button className="flex items-center gap-1 text-gray-500 hover:text-red-600 transition-colors">
                        <ThumbsDown className="h-4 w-4" />
                        <span className="text-sm">{review.dislikes}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-white text-indigo-600 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                  Book Appointment
                </button>
                <button className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors">
                  Emergency Call
                </button>
                <button
                  onClick={openGoogleMaps}
                  className="w-full bg-white text-indigo-600 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </button>
              </div>
            </div>

            {/* Hospital Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Hospital Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Type</span>
                  <span className="font-semibold">{hospital.type}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rating</span>
                  <span className="font-semibold flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    {hospital.rating}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Distance</span>
                  <span className="font-semibold">{hospital.distance}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">State</span>
                  <span className="font-semibold">{hospital.state}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Beds</span>
                  <span className="font-semibold">{hospital.beds}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Emergency</span>
                  <span className={`font-semibold ${hospital.emergency ? 'text-green-600' : 'text-red-600'}`}>
                    {hospital.emergency ? "Available" : "Not Available"}
                  </span>
                </div>
              </div>
            </div>

            {/* Emergency Info */}
            {hospital.emergency && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="h-6 w-6 text-red-600" />
                  <h3 className="text-lg font-semibold text-red-900">Emergency Services</h3>
                </div>
                <p className="text-red-700 mb-4">
                  24/7 emergency care available at {hospital.name}
                </p>
                <a 
                  href={`tel:${hospital.phone}`}
                  className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors text-center block"
                >
                  Call Emergency: {hospital.phone}
                </a>
              </div>
            )}

            {/* Location Actions */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">Location</h3>
              <div className="space-y-3">
                <button
                  onClick={openGoogleMaps}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Navigation className="h-4 w-4" />
                  Navigate with Google Maps
                </button>
                <button
                  onClick={openGoogleMapsLocation}
                  className="w-full bg-white text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-100 transition-colors flex items-center justify-center gap-2 border border-blue-200"
                >
                  <Map className="h-4 w-4" />
                  View Hospital Location
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalDetail;