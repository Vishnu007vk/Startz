import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  MapPin, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Eye, 
  Heart,
  Star
} from 'lucide-react';

interface CompanyCardProps {
  company: {
    id: number;
    name: string;
    industry: string;
    location: string;
    price: number;
    revenue: number;
    employees: number;
    description: string;
    image: string;
    yearEstablished: number;
    growth: string;
    seller: string;
    featured: boolean;
  };
  onSelect: (company: any) => void;
  onToggleWatchlist: (companyId: number) => void;
  isWatched: boolean;
  isAuthenticated: boolean;
}

export function CompanyCard({ 
  company, 
  onSelect, 
  onToggleWatchlist, 
  isWatched, 
  isAuthenticated 
}: CompanyCardProps) {
  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`;
    }
    return `$${(price / 1000).toFixed(0)}K`;
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200 relative">
      {company.featured && (
        <div className="absolute top-3 left-3 z-10">
          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
            <Star className="h-3 w-3 mr-1" />
            Featured
          </Badge>
        </div>
      )}
      
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={company.image}
          alt={company.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWatchlist(company.id);
            }}
            className={`bg-white/80 hover:bg-white ${isWatched ? 'text-red-500' : 'text-gray-500'}`}
          >
            <Heart className={`h-4 w-4 ${isWatched ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </div>

      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg line-clamp-1">{company.name}</CardTitle>
            <Badge variant="outline" className="mt-1">
              {company.industry}
            </Badge>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">
              {formatPrice(company.price)}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {company.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="h-4 w-4 mr-2" />
            {company.location}
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <DollarSign className="h-4 w-4 mr-2" />
            ${company.revenue.toLocaleString()} revenue
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Users className="h-4 w-4 mr-2" />
            {company.employees} employees
          </div>
          <div className="flex items-center text-sm text-green-600">
            <TrendingUp className="h-4 w-4 mr-2" />
            {company.growth} growth
          </div>
        </div>

        <Button 
          onClick={() => onSelect(company)}
          className="w-full"
        >
          <Eye className="h-4 w-4 mr-2" />
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}