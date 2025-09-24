import { SpecialtyCard } from "../../../../components/patient/pharmacy/specalist-department/SpecialtyCard";
import { Button } from "../../../../ui/button";
import {specialties} from "../../../../components/patient/pharmacy/specalist-department/specialties";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Specialties = () => {
  return (
    <div className="relative py-16 md:py-24 bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc] overflow-hidden">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Find Specialists by Department
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with the right healthcare professionals for your specific needs
          </p>
        </div>

        {/* Specialty Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {specialties.slice(0, 10).map((specialty) => {
            const IconComponent = specialty.icon;
            return (
              <SpecialtyCard
                key={specialty.id}
                title={specialty.title}
                description={specialty.description}
                slug={specialty.slug}
                icon={<IconComponent className="w-6 h-6 text-primary" />}
              />
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link to="/all-specialties" className="inline-flex items-center gap-2">
              View All Specialties
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
export default Specialties;