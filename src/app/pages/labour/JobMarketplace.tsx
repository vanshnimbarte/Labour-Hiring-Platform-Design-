import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../../components/layouts/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Slider } from '../../components/ui/slider';
import { Checkbox } from '../../components/ui/checkbox';
import { Label } from '../../components/ui/label';
import {
  Search, SlidersHorizontal, MapPin, DollarSign, Calendar, Clock,
  Bookmark, Star, Briefcase, Heart, TrendingUp, Filter
} from 'lucide-react';

const jobs = [
  {
    id: '1',
    title: 'Emergency Plumbing Repair',
    employer: 'John Smith',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john1',
    rating: 4.8,
    reviews: 45,
    location: '123 Main Street, Downtown',
    distance: '1.2 km',
    rate: '$25-30/hour',
    duration: '2-3 hours',
    date: 'Today, 2:00 PM',
    skills: ['Plumbing', 'Emergency'],
    urgent: true,
    verified: true,
    saved: false
  },
  {
    id: '2',
    title: 'Kitchen Renovation - Carpentry Work',
    employer: 'ABC Construction Ltd.',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abc1',
    rating: 4.9,
    reviews: 120,
    location: '456 Oak Avenue',
    distance: '3.5 km',
    rate: '$35/hour',
    duration: '5 days',
    date: 'Feb 10, 8:00 AM',
    skills: ['Carpentry', 'Renovation'],
    urgent: false,
    verified: true,
    saved: true
  },
  {
    id: '3',
    title: 'Bathroom Tile Installation',
    employer: 'Sarah Johnson',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah1',
    rating: 4.7,
    reviews: 32,
    location: '789 Pine Street',
    distance: '2.8 km',
    rate: '$28/hour',
    duration: '2 days',
    date: 'Feb 12, 9:00 AM',
    skills: ['Tiling', 'Masonry'],
    urgent: false,
    verified: true,
    saved: false
  },
  {
    id: '4',
    title: 'Electrical Panel Upgrade',
    employer: 'Mike Davis',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike1',
    rating: 4.9,
    reviews: 78,
    location: '321 Elm Road',
    distance: '4.1 km',
    rate: '$40-45/hour',
    duration: '1 day',
    date: 'Feb 11, 10:00 AM',
    skills: ['Electrical', 'Licensed'],
    urgent: true,
    verified: true,
    saved: false
  },
  {
    id: '5',
    title: 'Interior House Painting',
    employer: 'Lisa Brown',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisa1',
    rating: 4.6,
    reviews: 25,
    location: '555 Maple Drive',
    distance: '5.2 km',
    rate: '$22/hour',
    duration: '3 days',
    date: 'Feb 15, 8:00 AM',
    skills: ['Painting', 'Interior'],
    urgent: false,
    verified: false,
    saved: false
  },
  {
    id: '6',
    title: 'Garden Landscaping',
    employer: 'Green Spaces Inc.',
    employerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=green1',
    rating: 4.8,
    reviews: 92,
    location: '888 Cedar Lane',
    distance: '6.7 km',
    rate: '$20-25/hour',
    duration: '4 days',
    date: 'Feb 13, 7:00 AM',
    skills: ['Landscaping', 'Gardening'],
    urgent: false,
    verified: true,
    saved: true
  },
];

const skills = ['Plumbing', 'Carpentry', 'Electrical', 'Painting', 'Masonry', 'Tiling'];

export const JobMarketplace: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([15, 50]);
  const [distance, setDistance] = useState([10]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Job Marketplace</h1>
          <p className="text-gray-600">Find jobs that match your skills and location</p>
        </div>

        {/* Search and Filter Bar */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search jobs by title, skill, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              {/* Filter Toggle */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:w-auto"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
                {(selectedSkills.length > 0 || priceRange[0] > 15 || priceRange[1] < 50) && (
                  <Badge className="ml-2 text-white" style={{ backgroundColor: '#2563EB' }}>
                    {selectedSkills.length + (priceRange[0] > 15 || priceRange[1] < 50 ? 1 : 0)}
                  </Badge>
                )}
              </Button>

              {/* Sort */}
              <select className="px-4 py-2 border rounded-lg">
                <option>Most Relevant</option>
                <option>Highest Pay</option>
                <option>Nearest</option>
                <option>Most Recent</option>
              </select>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="mt-6 pt-6 border-t grid md:grid-cols-3 gap-6">
                {/* Skills Filter */}
                <div>
                  <h4 className="font-semibold mb-3">Skills Required</h4>
                  <div className="space-y-2">
                    {skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-2">
                        <Checkbox
                          id={skill}
                          checked={selectedSkills.includes(skill)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedSkills([...selectedSkills, skill]);
                            } else {
                              setSelectedSkills(selectedSkills.filter(s => s !== skill));
                            }
                          }}
                        />
                        <Label htmlFor={skill} className="cursor-pointer">{skill}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="font-semibold mb-3">Hourly Rate</h4>
                  <div className="space-y-4">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      min={15}
                      max={50}
                      step={5}
                      className="mt-2"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}/hr</span>
                      <span>${priceRange[1]}/hr</span>
                    </div>
                  </div>
                </div>

                {/* Distance */}
                <div>
                  <h4 className="font-semibold mb-3">Distance</h4>
                  <div className="space-y-4">
                    <Slider
                      value={distance}
                      onValueChange={setDistance}
                      min={1}
                      max={20}
                      step={1}
                      className="mt-2"
                    />
                    <div className="text-sm text-gray-600">
                      Within {distance[0]} km
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Filters */}
        {selectedSkills.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-600">Active filters:</span>
            {selectedSkills.map((skill) => (
              <Badge
                key={skill}
                variant="secondary"
                className="cursor-pointer hover:bg-gray-300"
                onClick={() => setSelectedSkills(selectedSkills.filter(s => s !== skill))}
              >
                {skill} ×
              </Badge>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedSkills([]);
                setPriceRange([15, 50]);
                setDistance([10]);
              }}
              className="text-sm"
            >
              Clear all
            </Button>
          </div>
        )}

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-gray-600">{jobs.length} jobs found</p>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">
              <Bookmark className="w-4 h-4 mr-1" />
              Saved Jobs (2)
            </Button>
          </div>
        </div>

        {/* Job Cards */}
        <div className="grid gap-4">
          {jobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <Avatar className="w-14 h-14">
                    <AvatarImage src={job.employerAvatar} alt={job.employer} />
                    <AvatarFallback>{job.employer.charAt(0)}</AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{job.title}</h3>
                          {job.urgent && (
                            <Badge className="text-white" style={{ backgroundColor: '#EF4444' }}>
                              Urgent
                            </Badge>
                          )}
                          {job.verified && (
                            <Badge className="text-white" style={{ backgroundColor: '#10B981' }}>
                              Verified
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
                          <span className="font-medium">{job.employer}</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-current" style={{ color: '#F59E0B' }} />
                            <span>{job.rating}</span>
                            <span className="text-gray-400">({job.reviews})</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Heart
                            className={`w-5 h-5 ${job.saved ? 'fill-current text-red-500' : ''}`}
                          />
                        </Button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" style={{ color: '#10B981' }} />
                        <span className="font-semibold" style={{ color: '#10B981' }}>{job.rate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{job.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{job.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{job.distance}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                      <MapPin className="w-4 h-4" />
                      <span>{job.location}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-2 flex-wrap">
                        {job.skills.map((skill) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button size="sm" className="text-white" style={{ backgroundColor: '#2563EB' }}>
                          <Briefcase className="w-4 h-4 mr-1" />
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2">
          <Button variant="outline" disabled>Previous</Button>
          <Button variant="outline" className="text-white" style={{ backgroundColor: '#2563EB' }}>1</Button>
          <Button variant="outline">2</Button>
          <Button variant="outline">3</Button>
          <Button variant="outline">Next</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};
