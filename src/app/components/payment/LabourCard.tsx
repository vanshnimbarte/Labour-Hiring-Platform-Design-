import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Phone, MapPin, Star } from 'lucide-react';

export interface LabourData {
  id: string;
  name: string;
  labourId: string;
  phone: string;
  primarySkill: string;
  rating: number;
  location: string;
  distance: string;
  profilePhoto: string;
  verified: boolean;
  available: boolean;
}

interface LabourCardProps {
  labour: LabourData;
  onQuickPay?: (labour: LabourData) => void;
  compact?: boolean;
}

export const LabourCard: React.FC<LabourCardProps> = ({ labour, onQuickPay, compact = false }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4">
        <Avatar className="w-16 h-16 flex-shrink-0">
          <AvatarImage src={labour.profilePhoto} alt={labour.name} />
          <AvatarFallback>{labour.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg truncate">{labour.name}</h3>
              <p className="text-xs text-gray-500">{labour.labourId}</p>
            </div>
            {labour.verified && (
              <Badge className="bg-green-100 text-green-700 text-xs flex-shrink-0">Verified</Badge>
            )}
          </div>
          
          <p className="text-sm font-medium text-gray-700 mb-2">{labour.primarySkill}</p>
          
          <div className="flex items-center gap-3 text-sm text-gray-600 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{labour.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              <span className="text-xs">{labour.location} • {labour.distance}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 mb-3">
            <Phone className="w-3 h-3 text-gray-400" />
            <a href={`tel:${labour.phone}`} className="text-sm text-blue-600 hover:underline">
              {labour.phone}
            </a>
          </div>
          
          <div className="flex gap-2">
            <Link to={`/payment/labour/${labour.id}`} className="flex-1">
              <Button variant="outline" className="w-full">View Profile</Button>
            </Link>
            <Button 
              className="flex-1 text-white" 
              style={{ backgroundColor: '#10B981' }}
              onClick={() => onQuickPay?.(labour)}
            >
              <span className="mr-1">₹</span> Quick Pay
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
