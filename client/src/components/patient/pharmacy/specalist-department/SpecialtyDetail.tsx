import { DoctorCard } from "../../../../components/patient/pharmacy/specalist-department/DoctorCard";
import { Button } from "../../../../ui/button";
import { Badge } from "../../../../ui/badge";
import { Input } from "../../../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../ui/select";
import {specialties,doctors } from "../../../../components/patient/pharmacy/specalist-department/specialties";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Search, Filter } from "lucide-react";
import { useState } from "react";


const SpecialtyDetail = () => {
  const { slug } = useParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [filterBy, setFilterBy] = useState("all");

  const specialty = specialties.find(s => s.slug === slug);
  
  if (!specialty) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Specialty not found</h1>
          <Button asChild>
            <Link to="/specialties">Back to Specialties</Link>
          </Button>
        </div>
      </div>
    );
  }

  const specialtyDoctors = doctors.filter(doctor => 
    doctor.specialtySlug === specialty.slug
  );

  let filteredDoctors = specialtyDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.hospital.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Apply filters
  if (filterBy === "available") {
    filteredDoctors = filteredDoctors.filter(doctor => 
      doctor.availability.includes("today")
    );
  }

  // Apply sorting
  filteredDoctors.sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "experience":
        return parseInt(b.experience) - parseInt(a.experience);
      case "fee":
        return a.consultationFee - b.consultationFee;
      default:
        return 0;
    }
  });

  const IconComponent = specialty.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-medical-light/50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/services" className="inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Specialties
          </Link>
        </Button>

        {/* Specialty Header */}
        <div className="bg-card rounded-lg p-8 mb-8 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <IconComponent className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-card-foreground mb-2">
                {specialty.title}
              </h1>
              <Badge variant="secondary" className="mb-4">
                {specialtyDoctors.length} doctors available
              </Badge>
            </div>
          </div>
          <p className="text-muted-foreground text-lg">
            {specialty.fullDescription}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card rounded-lg p-6 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search doctors or hospitals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rating</SelectItem>
                <SelectItem value="experience">Most Experience</SelectItem>
                <SelectItem value="fee">Lowest Fee</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterBy} onValueChange={setFilterBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                <SelectItem value="available">Available Today</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredDoctors.length} of {specialtyDoctors.length} doctors
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} {...doctor} />
          ))}
        </div>

        {/* No Results */}
        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg text-muted-foreground mb-2">
              No doctors found
            </p>
            <p className="text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpecialtyDetail;