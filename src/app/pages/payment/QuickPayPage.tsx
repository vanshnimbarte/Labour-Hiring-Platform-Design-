import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { LabourCard, LabourData } from '../../components/payment/LabourCard';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { usePayment } from '../../context/PaymentContext';
import { Search, MapPin, Star, TrendingUp, Users, Filter } from 'lucide-react';

const mockLabourData: LabourData[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    labourId: 'LBR-2024-001234',
    phone: '+91 98765 43210',
    primarySkill: 'Plumber',
    rating: 4.8,
    location: 'Downtown Area',
    distance: '1.2 km',
    profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rajesh',
    verified: true,
    available: true
  },
  {
    id: '2',
    name: 'Mohammed Ali',
    labourId: 'LBR-2024-002341',
    phone: '+91 98765 43211',
    primarySkill: 'Electrician',
    rating: 4.9,
    location: 'Central District',
    distance: '2.5 km',
    profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mohammed',
    verified: true,
    available: true
  },
  {
    id: '3',
    name: 'James Wilson',
    labourId: 'LBR-2024-003456',
    phone: '+91 98765 43212',
    primarySkill: 'Carpenter',
    rating: 4.7,
    location: 'Westside',
    distance: '3.8 km',
    profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=james',
    verified: true,
    available: true
  },
  {
    id: '4',
    name: 'Lisa Chen',
    labourId: 'LBR-2024-004567',
    phone: '+91 98765 43213',
    primarySkill: 'Painter',
    rating: 4.6,
    location: 'North Zone',
    distance: '4.2 km',
    profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa',
    verified: true,
    available: true
  },
  {
    id: '5',
    name: 'David Brown',
    labourId: 'LBR-2024-005678',
    phone: '+91 98765 43214',
    primarySkill: 'Mason',
    rating: 4.8,
    location: 'South Area',
    distance: '1.8 km',
    profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david',
    verified: true,
    available: true
  },
  {
    id: '6',
    name: 'Priya Sharma',
    labourId: 'LBR-2024-006789',
    phone: '+91 98765 43215',
    primarySkill: 'Cleaner',
    rating: 4.9,
    location: 'East District',
    distance: '2.1 km',
    profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=priya',
    verified: true,
    available: true
  }
];

export const QuickPayPage: React.FC = () => {
  const navigate = useNavigate();
  const { setSelectedLabour } = usePayment();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('all');

  const handleQuickPay = (labour: LabourData) => {
    setSelectedLabour(labour);
    navigate(`/payment/labour/${labour.id}`);
  };

  const skills = ['all', 'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mason', 'Cleaner'];

  const filteredLabour = mockLabourData.filter(labour => {
    const matchesSearch = labour.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         labour.labourId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         labour.primarySkill.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSkill = selectedSkill === 'all' || labour.primarySkill === selectedSkill;
    
    return matchesSearch && matchesSkill && labour.available;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Quick Pay</h1>
          <p className="text-gray-600">Make instant payments to your labour workers</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Available Workers</p>
                  <p className="text-3xl font-bold" style={{ color: '#10B981' }}>
                    {mockLabourData.filter(l => l.available).length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Average Rating</p>
                  <p className="text-3xl font-bold flex items-center gap-2">
                    <Star className="w-7 h-7 fill-yellow-400 text-yellow-400" />
                    4.8
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Verified Workers</p>
                  <p className="text-3xl font-bold" style={{ color: '#2563EB' }}>
                    {mockLabourData.filter(l => l.verified).length}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search by name, ID, or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Skill Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600 flex items-center gap-1">
                  <Filter className="w-4 h-4" />
                  Filter by skill:
                </span>
                {skills.map(skill => (
                  <Button
                    key={skill}
                    variant={selectedSkill === skill ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedSkill(skill)}
                    className={selectedSkill === skill ? 'text-white' : ''}
                    style={selectedSkill === skill ? { backgroundColor: '#2563EB' } : {}}
                  >
                    {skill === 'all' ? 'All Skills' : skill}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {filteredLabour.length} Worker{filteredLabour.length !== 1 ? 's' : ''} Available
          </h2>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            Sorted by distance
          </div>
        </div>

        {/* Labour Cards Grid */}
        {filteredLabour.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No workers found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredLabour.map((labour) => (
              <LabourCard
                key={labour.id}
                labour={labour}
                onQuickPay={handleQuickPay}
              />
            ))}
          </div>
        )}

        {/* Help Card */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-xl">💡</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Quick Pay Tips</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Payments are processed instantly and securely</li>
                  <li>• Labour workers receive payment within 24 hours after job confirmation</li>
                  <li>• You can track all transactions in the Payment History section</li>
                  <li>• Verified workers have completed background checks for your safety</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};
