import { DoctorCard } from "../../../../components/patient/pharmacy/specalist-department/DoctorCard";
import { Button } from "../../../../ui/button";
import { Badge } from "../../../../ui/badge";
import { Input } from "../../../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../ui/select";
import { specialties, doctors, type Doctor, type Specialty } from "../../../../components/patient/pharmacy/specalist-department/specialties";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Search, Filter, Star, Users, Clock, Sparkles } from "lucide-react";
import { useState, useMemo } from "react";


const SpecialtyDetail = () => {
  const { slug } = useParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [filterBy, setFilterBy] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");

  const specialty = specialties.find((s: Specialty) => s.slug === slug);
  
  if (!specialty) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-rose-100 to-pink-100 rounded-full flex items-center justify-center">
            <Users className="w-10 h-10 text-rose-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Specialty Not Found</h1>
          <p className="text-gray-600 max-w-md">
            The medical specialty you're looking for doesn't exist. Please check the URL or browse our available specialties.
          </p>
          <Button asChild className="mt-4">
            <Link to="/services">Browse All Specialties</Link>
          </Button>
        </div>
      </div>
    );
  }

  const specialtyDoctors = doctors.filter((doctor: Doctor) => 
    doctor.specialtySlug === specialty.slug
  );

  // Enhanced filtering and sorting with useMemo for performance
  const filteredDoctors = useMemo(() => {
    let filtered = specialtyDoctors.filter((doctor: Doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialties?.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Apply availability filter
    if (filterBy === "available") {
      filtered = filtered.filter(doctor => 
        doctor.availability.toLowerCase().includes("today") || 
        doctor.availability.toLowerCase().includes("now")
      );
    }

    // Apply gender filter
    if (genderFilter !== "all") {
      filtered = filtered.filter(doctor => {
        const name = doctor.name.toLowerCase();
        const isFemale = name.includes("dr.") && (name.includes("sarah") || name.includes("emily") || name.includes("maria") || name.includes("jennifer") || name.includes("jessica") || name.includes("lisa") || name.includes("amanda"));
        const isMale = name.includes("dr.") && (name.includes("michael") || name.includes("david") || name.includes("james") || name.includes("robert") || name.includes("christopher") || name.includes("andrew") || name.includes("thomas"));
        
        if (genderFilter === "female") return isFemale;
        if (genderFilter === "male") return isMale;
        return true;
      });
    }

    // Apply sorting
    return filtered.sort((a: Doctor, b: Doctor) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "experience":
          return parseInt(b.experience) - parseInt(a.experience);
        case "fee":
          return a.consultationFee - b.consultationFee;
        case "satisfaction":
          return (b.satisfactionRate || 0) - (a.satisfactionRate || 0);
        default:
          return 0;
      }
    });
  }, [specialtyDoctors, searchTerm, sortBy, filterBy, genderFilter]);

  const IconComponent = specialty.icon;

  // Stats for the specialty
  const specialtyStats = {
    totalDoctors: specialtyDoctors.length,
    avgRating: Number((specialtyDoctors.reduce((acc, doc) => acc + doc.rating, 0) / specialtyDoctors.length).toFixed(1)),
    avgExperience: Math.round(specialtyDoctors.reduce((acc, doc) => acc + parseInt(doc.experience), 0) / specialtyDoctors.length),
    avgFee: Math.round(specialtyDoctors.reduce((acc, doc) => acc + doc.consultationFee, 0) / specialtyDoctors.length)
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/medical-booking" className="inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Specialties
          </Link>
        </Button>

        {/* Enhanced Specialty Header */}
        <div className={`bg-gradient-to-r ${specialty.gradient} rounded-2xl p-8 mb-8 shadow-xl text-white`}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <IconComponent className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
                <h1 className="text-4xl font-bold text-white">
                  {specialty.title}
                </h1>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-sm px-3 py-1">
                  {specialtyDoctors.length} {specialtyDoctors.length === 1 ? 'Doctor' : 'Doctors'} Available
                </Badge>
              </div>
              <p className="text-white/90 text-lg max-w-3xl leading-relaxed">
                {specialty.fullDescription}
              </p>
            </div>
          </div>

          {/* Specialty Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <Users className="w-6 h-6 text-white mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{specialtyStats.totalDoctors}</div>
              <div className="text-white/80 text-sm">Specialists</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <Star className="w-6 h-6 text-white mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{specialtyStats.avgRating}</div>
              <div className="text-white/80 text-sm">Avg Rating</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <Clock className="w-6 h-6 text-white mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{specialtyStats.avgExperience}+</div>
              <div className="text-white/80 text-sm">Years Exp</div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <Sparkles className="w-6 h-6 text-white mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">${specialtyStats.avgFee}</div>
              <div className="text-white/80 text-sm">Avg Fee</div>
            </div>
          </div>
        </div>

        {/* Common Conditions */}
        {specialty.commonConditions && (
          <div className="bg-white rounded-xl p-6 mb-8 shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Common Conditions Treated</h3>
            <div className="flex flex-wrap gap-2">
              {specialty.commonConditions.slice(0, 6).map((condition, index) => (
                <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {condition}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Search and Filters */}
        <div className="bg-white rounded-xl p-6 mb-8 shadow-sm border">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-end">
            <div className="flex-1 w-full">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Search Doctors
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by doctor name, hospital, or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 h-11"
                />
              </div>
            </div>
            
            <div className="w-full lg:w-48">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Sort By
              </label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rating</SelectItem>
                  <SelectItem value="experience">Most Experience</SelectItem>
                  <SelectItem value="fee">Lowest Fee</SelectItem>
                  <SelectItem value="satisfaction">Patient Satisfaction</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="w-full lg:w-48">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Availability
              </label>
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Filter by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Doctors</SelectItem>
                  <SelectItem value="available">Available Today</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="w-full lg:w-48">
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Gender
              </label>
              <Select value={genderFilter} onValueChange={setGenderFilter}>
                <SelectTrigger className="w-full h-11">
                  <SelectValue placeholder="Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genders</SelectItem>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <div>
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredDoctors.length}</span> of{" "}
              <span className="font-semibold text-gray-900">{specialtyDoctors.length}</span> doctors
            </p>
          </div>
          {searchTerm && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchTerm("")}
              className="text-blue-600 hover:text-blue-700"
            >
              Clear search
            </Button>
          )}
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {filteredDoctors.map((doctor: Doctor) => (
            <DoctorCard key={doctor.id} {...(doctor as any)} />
          ))}
        </div>

        {/* No Results State */}
        {filteredDoctors.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border">
            <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No doctors found
            </h3>
            <p className="text-gray-600 max-w-md mx-auto mb-6">
              {searchTerm 
                ? `No doctors match "${searchTerm}". Try adjusting your search terms.`
                : "No doctors match your current filters. Try adjusting your filter criteria."
              }
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => setSearchTerm("")}>
                Clear Search
              </Button>
              <Button onClick={() => { setSearchTerm(""); setFilterBy("all"); setGenderFilter("all"); }}>
                Reset All Filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpecialtyDetail;