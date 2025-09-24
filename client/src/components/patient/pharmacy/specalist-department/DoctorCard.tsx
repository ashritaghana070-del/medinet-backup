import { Card, CardContent, CardHeader } from "../../../../ui/card";
import { Button } from "../../../../ui/button";
import { Badge } from "../../../../ui/badge";
import { Star, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";


interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  hospital: string;
  experience: string;
  image: string;
  availability: string;
  location: string;
}

export function DoctorCard({
  id,
  name,
  specialty,
  rating,
  reviewCount,
  hospital,
  experience,
  image,
  availability,
  location,
}: DoctorCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105">
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <img
            src={image}
            alt={name}
            className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-lg text-card-foreground">{name}</h3>
            <p className="text-primary font-medium">{specialty}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-warning text-warning" />
              <span className="text-sm font-medium">{rating}</span>
              <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span>{hospital}, {location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>{availability}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {experience} experience
          </Badge>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link to={`/doctor/${id}`}>View Profile</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to={`/book/${id}`}>Book Now</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}