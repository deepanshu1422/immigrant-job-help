'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Search,
  Filter,
  Star,
  DollarSign,
  Home,
  GraduationCap,
  Shield,
  Car,
  ShoppingCart,
  TreePine,
  Users,
  Heart,
  Wifi,
  Coffee,
  Train,
  Plane,
  Camera,
  TrendingUp,
  TrendingDown,
  Minus,
  ExternalLink
} from 'lucide-react';

interface Neighborhood {
  id: string;
  name: string;
  city: string;
  province: string;
  description: string;
  averageRent: {
    oneBedroom: number;
    twoBedroom: number;
  };
  walkScore: number;
  transitScore: number;
  bikeScore: number;
  safetyScore: number;
  familyFriendliness: number;
  diversityScore: number;
  nightlife: number;
  restaurants: number;
  parks: number;
  shopping: number;
  healthcare: number;
  education: number;
  employment: number;
  highlights: string[];
  cons: string[];
  demographics: {
    averageAge: number;
    familyPercentage: number;
    studentPercentage: number;
    immigrantPercentage: number;
  };
  nearbyAttractions: string[];
  publicTransit: string[];
  image: string;
  priceRange: 'budget' | 'moderate' | 'expensive' | 'luxury';
  bestFor: string[];
}

const neighborhoods: Neighborhood[] = [
  {
    id: 'toronto-downtown',
    name: 'Downtown Toronto',
    city: 'Toronto',
    province: 'ON',
    description: 'Vibrant urban core with endless entertainment, dining, and career opportunities. Perfect for young professionals and those who want to be in the heart of the action.',
    averageRent: { oneBedroom: 2800, twoBedroom: 3800 },
    walkScore: 98,
    transitScore: 95,
    bikeScore: 85,
    safetyScore: 75,
    familyFriendliness: 60,
    diversityScore: 95,
    nightlife: 95,
    restaurants: 98,
    parks: 70,
    shopping: 95,
    healthcare: 90,
    education: 85,
    employment: 95,
    highlights: ['World-class dining', 'Excellent public transit', 'Cultural attractions', 'Job opportunities', 'Diverse community'],
    cons: ['High cost of living', 'Crowded', 'Limited parking', 'Noise'],
    demographics: { averageAge: 32, familyPercentage: 25, studentPercentage: 15, immigrantPercentage: 45 },
    nearbyAttractions: ['CN Tower', 'Royal Ontario Museum', 'Harbourfront', 'Financial District'],
    publicTransit: ['TTC Subway', 'Streetcars', 'GO Transit', 'UP Express'],
    image: '🏙️',
    priceRange: 'expensive',
    bestFor: ['Young Professionals', 'Car-free Living', 'Nightlife Enthusiasts', 'Cultural Enthusiasts']
  },
  {
    id: 'vancouver-kitsilano',
    name: 'Kitsilano',
    city: 'Vancouver',
    province: 'BC',
    description: 'Trendy beachside neighborhood known for its laid-back vibe, yoga studios, health food stores, and beautiful beaches. Popular with young professionals and health-conscious residents.',
    averageRent: { oneBedroom: 2400, twoBedroom: 3200 },
    walkScore: 88,
    transitScore: 80,
    bikeScore: 90,
    safetyScore: 85,
    familyFriendliness: 80,
    diversityScore: 75,
    nightlife: 70,
    restaurants: 85,
    parks: 95,
    shopping: 80,
    healthcare: 85,
    education: 80,
    employment: 75,
    highlights: ['Kitsilano Beach', 'Healthy lifestyle', 'Great cycling', 'Yoga studios', 'Local cafes'],
    cons: ['Expensive', 'Limited nightlife', 'Parking challenges', 'Tourist crowds in summer'],
    demographics: { averageAge: 29, familyPercentage: 35, studentPercentage: 20, immigrantPercentage: 30 },
    nearbyAttractions: ['Kitsilano Beach', 'VanDusen Botanical Garden', 'Queen Elizabeth Park', 'Granville Island'],
    publicTransit: ['Bus routes', 'Canada Line nearby', 'Aquabus'],
    image: '🏖️',
    priceRange: 'expensive',
    bestFor: ['Beach Lovers', 'Health Enthusiasts', 'Young Families', 'Cyclists']
  },
  {
    id: 'montreal-plateau',
    name: 'Plateau-Mont-Royal',
    city: 'Montreal',
    province: 'QC',
    description: 'Bohemian neighborhood with colorful houses, artistic culture, and vibrant nightlife. Known for its French charm, cafes, and creative community.',
    averageRent: { oneBedroom: 1200, twoBedroom: 1600 },
    walkScore: 92,
    transitScore: 85,
    bikeScore: 95,
    safetyScore: 80,
    familyFriendliness: 70,
    diversityScore: 85,
    nightlife: 90,
    restaurants: 90,
    parks: 85,
    shopping: 85,
    healthcare: 80,
    education: 75,
    employment: 70,
    highlights: ['Affordable living', 'Artistic community', 'Great nightlife', 'Bike-friendly', 'French culture'],
    cons: ['Language barrier', 'Winter weather', 'Some areas need renovation', 'Limited job market'],
    demographics: { averageAge: 28, familyPercentage: 30, studentPercentage: 25, immigrantPercentage: 40 },
    nearbyAttractions: ['Mount Royal Park', 'Saint-Laurent Boulevard', 'Old Montreal', 'McGill University'],
    publicTransit: ['Metro Orange Line', 'Bus network', 'Bixi bike sharing'],
    image: '🎨',
    priceRange: 'moderate',
    bestFor: ['Artists', 'Students', 'French Speakers', 'Budget-Conscious']
  },
  {
    id: 'calgary-kensington',
    name: 'Kensington',
    city: 'Calgary',
    province: 'AB',
    description: 'Hip neighborhood across the Bow River from downtown Calgary. Known for its unique shops, restaurants, and close proximity to Prince\'s Island Park.',
    averageRent: { oneBedroom: 1800, twoBedroom: 2400 },
    walkScore: 85,
    transitScore: 75,
    bikeScore: 80,
    safetyScore: 90,
    familyFriendliness: 75,
    diversityScore: 70,
    nightlife: 75,
    restaurants: 80,
    parks: 90,
    shopping: 75,
    healthcare: 75,
    education: 70,
    employment: 80,
    highlights: ['Close to downtown', 'Prince\'s Island Park', 'Bow River pathway', 'Local boutiques', 'Safe area'],
    cons: ['Limited transit options', 'Can be quiet at night', 'Winter weather', 'Limited diversity'],
    demographics: { averageAge: 35, familyPercentage: 45, studentPercentage: 10, immigrantPercentage: 25 },
    nearbyAttractions: ['Prince\'s Island Park', 'Bow River', 'Downtown Calgary', 'Hillhurst-Sunnyside'],
    publicTransit: ['CTrain nearby', 'Bus routes', 'Bike paths'],
    image: '🌲',
    priceRange: 'moderate',
    bestFor: ['Families', 'Outdoor Enthusiasts', 'Professionals', 'Dog Owners']
  },
  {
    id: 'ottawa-byward',
    name: 'ByWard Market',
    city: 'Ottawa',
    province: 'ON',
    description: 'Historic market area in downtown Ottawa with cobblestone streets, outdoor patios, and a mix of tourist attractions and local living.',
    averageRent: { oneBedroom: 2000, twoBedroom: 2800 },
    walkScore: 95,
    transitScore: 90,
    bikeScore: 85,
    safetyScore: 70,
    familyFriendliness: 60,
    diversityScore: 80,
    nightlife: 85,
    restaurants: 90,
    parks: 75,
    shopping: 85,
    healthcare: 85,
    education: 80,
    employment: 85,
    highlights: ['Historic charm', 'Market atmosphere', 'Government jobs nearby', 'Bilingual environment', 'Cultural events'],
    cons: ['Tourist crowds', 'Night noise', 'Expensive dining', 'Government-dependent economy'],
    demographics: { averageAge: 30, familyPercentage: 25, studentPercentage: 15, immigrantPercentage: 35 },
    nearbyAttractions: ['Parliament Hill', 'Rideau Canal', 'National Gallery', 'Chateau Laurier'],
    publicTransit: ['O-Train', 'OC Transpo buses', 'Bike sharing'],
    image: '🏛️',
    priceRange: 'expensive',
    bestFor: ['Government Workers', 'History Buffs', 'Bilingual Residents', 'Urban Explorers']
  },
  {
    id: 'edmonton-whyte',
    name: 'Whyte Avenue (Old Strathcona)',
    city: 'Edmonton',
    province: 'AB',
    description: 'Vibrant arts and entertainment district south of the North Saskatchewan River. Known for its festivals, vintage shops, and university proximity.',
    averageRent: { oneBedroom: 1400, twoBedroom: 1900 },
    walkScore: 80,
    transitScore: 70,
    bikeScore: 75,
    safetyScore: 75,
    familyFriendliness: 65,
    diversityScore: 80,
    nightlife: 85,
    restaurants: 80,
    parks: 80,
    shopping: 75,
    healthcare: 70,
    education: 85,
    employment: 70,
    highlights: ['Affordable rent', 'University of Alberta nearby', 'Arts scene', 'Festivals', 'Vintage shopping'],
    cons: ['Parking challenges', 'Student party area', 'Limited luxury amenities', 'Cold winters'],
    demographics: { averageAge: 26, familyPercentage: 20, studentPercentage: 40, immigrantPercentage: 30 },
    nearbyAttractions: ['University of Alberta', 'Saskatchewan River Valley', 'Fringe Festival venues', 'Farmers Market'],
    publicTransit: ['ETS buses', 'LRT extension planned', 'Bike lanes'],
    image: '🎭',
    priceRange: 'budget',
    bestFor: ['Students', 'Artists', 'Young Adults', 'Festival Goers']
  }
];

const scoreCategories = [
  { key: 'walkScore', label: 'Walk Score', icon: Users, description: 'How walkable the neighborhood is' },
  { key: 'transitScore', label: 'Transit', icon: Train, description: 'Public transportation access' },
  { key: 'bikeScore', label: 'Bike Score', icon: Car, description: 'Bike-friendly infrastructure' },
  { key: 'safetyScore', label: 'Safety', icon: Shield, description: 'Crime rates and safety perception' },
  { key: 'familyFriendliness', label: 'Family Friendly', icon: Users, description: 'Suitable for families with children' },
  { key: 'diversityScore', label: 'Diversity', icon: Users, description: 'Cultural and demographic diversity' },
  { key: 'restaurants', label: 'Dining', icon: Coffee, description: 'Restaurant and cafe options' },
  { key: 'nightlife', label: 'Nightlife', icon: Coffee, description: 'Bars, clubs, and evening entertainment' },
  { key: 'parks', label: 'Parks & Nature', icon: TreePine, description: 'Green spaces and outdoor activities' },
  { key: 'shopping', label: 'Shopping', icon: ShoppingCart, description: 'Retail and shopping options' },
  { key: 'healthcare', label: 'Healthcare', icon: Heart, description: 'Medical facilities and services' },
  { key: 'education', label: 'Education', icon: GraduationCap, description: 'Schools and educational facilities' },
  { key: 'employment', label: 'Employment', icon: TrendingUp, description: 'Job opportunities in the area' }
];

export default function NeighborhoodExplorerPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<Neighborhood | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [compareList, setCompareList] = useState<Neighborhood[]>([]);

  const cities = Array.from(new Set(neighborhoods.map(n => n.city)));
  
  const filteredNeighborhoods = neighborhoods.filter(neighborhood => {
    const matchesSearch = neighborhood.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         neighborhood.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         neighborhood.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCity = selectedCity === 'all' || neighborhood.city === selectedCity;
    const matchesPrice = priceFilter === 'all' || neighborhood.priceRange === priceFilter;
    
    return matchesSearch && matchesCity && matchesPrice;
  });

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success-600 bg-success-100';
    if (score >= 60) return 'text-warning-600 bg-warning-100';
    return 'text-error-600 bg-error-100';
  };

  const getPriceColor = (priceRange: string) => {
    switch (priceRange) {
      case 'budget': return 'text-success-600 bg-success-100';
      case 'moderate': return 'text-warning-600 bg-warning-100';
      case 'expensive': return 'text-error-600 bg-error-100';
      case 'luxury': return 'text-purple-600 bg-purple-100';
      default: return 'text-neutral-600 bg-neutral-100';
    }
  };

  const addToCompare = (neighborhood: Neighborhood) => {
    if (compareList.length < 3 && !compareList.find(n => n.id === neighborhood.id)) {
      setCompareList([...compareList, neighborhood]);
    }
  };

  const removeFromCompare = (neighborhoodId: string) => {
    setCompareList(compareList.filter(n => n.id !== neighborhoodId));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (selectedNeighborhood) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Button 
            variant="outline" 
            onClick={() => setSelectedNeighborhood(null)}
            className="mb-6"
          >
            ← Back to Search
          </Button>

          {/* Neighborhood Header */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-text-primary mb-2">
                    {selectedNeighborhood.name}
                  </h1>
                  <p className="text-lg text-text-tertiary">
                    {selectedNeighborhood.city}, {selectedNeighborhood.province}
                  </p>
                </div>
                <div className="text-6xl">{selectedNeighborhood.image}</div>
              </div>
              <p className="text-text-tertiary leading-relaxed mb-6">
                {selectedNeighborhood.description}
              </p>
              
              {/* Key Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Card>
                  <CardContent className="p-4 text-center">
                    <DollarSign className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                    <p className="text-sm text-text-muted">1BR Rent</p>
                    <p className="font-bold text-text-primary">
                      {formatCurrency(selectedNeighborhood.averageRent.oneBedroom)}
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Users className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                    <p className="text-sm text-text-muted">Walk Score</p>
                    <p className="font-bold text-text-primary">
                      {selectedNeighborhood.walkScore}/100
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Shield className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                    <p className="text-sm text-text-muted">Safety</p>
                    <p className="font-bold text-text-primary">
                      {selectedNeighborhood.safetyScore}/100
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Train className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                    <p className="text-sm text-text-muted">Transit</p>
                    <p className="font-bold text-text-primary">
                      {selectedNeighborhood.transitScore}/100
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Quick Info Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Price Range:</span>
                    <Badge className={getPriceColor(selectedNeighborhood.priceRange)}>
                      {selectedNeighborhood.priceRange}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Average Age:</span>
                    <span className="font-medium">{selectedNeighborhood.demographics.averageAge}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Families:</span>
                    <span className="font-medium">{selectedNeighborhood.demographics.familyPercentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Immigrants:</span>
                    <span className="font-medium">{selectedNeighborhood.demographics.immigrantPercentage}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Best For</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {selectedNeighborhood.bestFor.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Detailed Scores */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Neighborhood Scores</CardTitle>
              <CardDescription>
                Detailed breakdown of different aspects of living in this neighborhood
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {scoreCategories.map((category) => {
                  const score = selectedNeighborhood[category.key as keyof Neighborhood] as number;
                  const percentage = score;
                  
                  return (
                    <div key={category.key} className="flex items-center space-x-4">
                      <category.icon className="h-6 w-6 text-primary-600 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-text-primary">{category.label}</span>
                          <span className="text-sm font-medium">{score}/100</span>
                        </div>
                        <div className="w-full bg-neutral-200 rounded-full h-2 mb-1">
                          <div 
                            className={`h-2 rounded-full transition-all duration-500 ${
                              score >= 80 ? 'bg-success-500' : score >= 60 ? 'bg-warning-500' : 'bg-error-500'
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <p className="text-xs text-text-muted">{category.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Pros and Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-success-800">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Highlights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedNeighborhood.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-center text-success-700">
                      <span className="w-2 h-2 bg-success-500 rounded-full mr-3"></span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-warning-800">
                  <TrendingDown className="h-5 w-5 mr-2" />
                  Considerations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {selectedNeighborhood.cons.map((con, index) => (
                    <li key={index} className="flex items-center text-warning-700">
                      <span className="w-2 h-2 bg-warning-500 rounded-full mr-3"></span>
                      {con}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Nearby Attractions & Transit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Camera className="h-5 w-5 mr-2" />
                  Nearby Attractions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {selectedNeighborhood.nearbyAttractions.map((attraction, index) => (
                    <div key={index} className="flex items-center">
                      <MapPin className="h-4 w-4 text-primary-600 mr-2" />
                      <span className="text-text-tertiary">{attraction}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Train className="h-5 w-5 mr-2" />
                  Public Transit
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {selectedNeighborhood.publicTransit.map((transit, index) => (
                    <div key={index} className="flex items-center">
                      <Train className="h-4 w-4 text-primary-600 mr-2" />
                      <span className="text-text-tertiary">{transit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Housing Costs */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Home className="h-5 w-5 mr-2" />
                Average Rental Costs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-text-muted mb-2">1 Bedroom</p>
                  <p className="text-2xl font-bold text-text-primary">
                    {formatCurrency(selectedNeighborhood.averageRent.oneBedroom)}
                  </p>
                  <p className="text-sm text-text-muted">per month</p>
                </div>
                <div className="text-center">
                  <p className="text-text-muted mb-2">2 Bedroom</p>
                  <p className="text-2xl font-bold text-text-primary">
                    {formatCurrency(selectedNeighborhood.averageRent.twoBedroom)}
                  </p>
                  <p className="text-sm text-text-muted">per month</p>
                </div>
                <div className="text-center">
                  <p className="text-text-muted mb-2">Price Category</p>
                  <Badge className={`text-lg px-4 py-2 ${getPriceColor(selectedNeighborhood.priceRange)}`}>
                    {selectedNeighborhood.priceRange}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="h-10 w-10 text-primary-600 mr-3" />
            <h1 className="text-3xl font-bold text-text-primary">Neighborhood Explorer</h1>
          </div>
          <p className="text-lg text-text-tertiary max-w-3xl mx-auto">
            Discover the perfect neighborhood for your new life in Canada. Compare amenities, 
            costs, and lifestyle factors to make an informed decision.
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
                <Input
                  placeholder="Search neighborhoods, cities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">All Cities</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">All Price Ranges</option>
                <option value="budget">Budget</option>
                <option value="moderate">Moderate</option>
                <option value="expensive">Expensive</option>
                <option value="luxury">Luxury</option>
              </select>
              
              <Button
                variant={compareMode ? "default" : "outline"}
                onClick={() => setCompareMode(!compareMode)}
                className="flex items-center"
              >
                <Filter className="h-4 w-4 mr-2" />
                Compare ({compareList.length})
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Compare Bar */}
        {compareMode && compareList.length > 0 && (
          <Card className="mb-6 border-primary-300 bg-primary-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="font-medium text-primary-800">Comparing:</span>
                  {compareList.map((neighborhood) => (
                    <Badge 
                      key={neighborhood.id} 
                      variant="outline" 
                      className="border-primary-300 text-primary-800"
                    >
                      {neighborhood.name}
                      <button
                        onClick={() => removeFromCompare(neighborhood.id)}
                        className="ml-2 text-primary-600 hover:text-primary-800"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
                {compareList.length >= 2 && (
                  <Button size="sm">
                    View Comparison
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Neighborhood Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNeighborhoods.map((neighborhood) => (
            <Card 
              key={neighborhood.id} 
              className="hover:shadow-lg transition-all cursor-pointer border-2 hover:border-primary-300"
              onClick={() => setSelectedNeighborhood(neighborhood)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="text-4xl">{neighborhood.image}</div>
                  <Badge className={getPriceColor(neighborhood.priceRange)}>
                    {neighborhood.priceRange}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{neighborhood.name}</CardTitle>
                <CardDescription>
                  {neighborhood.city}, {neighborhood.province}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-tertiary mb-4 line-clamp-3">
                  {neighborhood.description}
                </p>
                
                {/* Key Scores */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Walk Score</span>
                    <Badge variant="outline" className={getScoreColor(neighborhood.walkScore)}>
                      {neighborhood.walkScore}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Safety</span>
                    <Badge variant="outline" className={getScoreColor(neighborhood.safetyScore)}>
                      {neighborhood.safetyScore}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Transit</span>
                    <Badge variant="outline" className={getScoreColor(neighborhood.transitScore)}>
                      {neighborhood.transitScore}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Family</span>
                    <Badge variant="outline" className={getScoreColor(neighborhood.familyFriendliness)}>
                      {neighborhood.familyFriendliness}
                    </Badge>
                  </div>
                </div>
                
                {/* Rent */}
                <div className="border-t pt-3">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-text-muted">1BR Rent</span>
                    <span className="font-semibold text-text-primary">
                      {formatCurrency(neighborhood.averageRent.oneBedroom)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">2BR Rent</span>
                    <span className="font-semibold text-text-primary">
                      {formatCurrency(neighborhood.averageRent.twoBedroom)}
                    </span>
                  </div>
                </div>
                
                {/* Best For Tags */}
                <div className="mt-3 pt-3 border-t">
                  <div className="flex flex-wrap gap-1">
                    {neighborhood.bestFor.slice(0, 2).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {neighborhood.bestFor.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{neighborhood.bestFor.length - 2} more
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Compare Option */}
                {compareMode && (
                  <div className="mt-3 pt-3 border-t">
                    {compareList.find(n => n.id === neighborhood.id) ? (
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromCompare(neighborhood.id);
                        }}
                        className="w-full"
                      >
                        Remove from Compare
                      </Button>
                    ) : (
                      <Button 
                        size="sm" 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCompare(neighborhood);
                        }}
                        disabled={compareList.length >= 3}
                        className="w-full"
                      >
                        Add to Compare
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredNeighborhoods.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <MapPin className="h-16 w-16 text-neutral-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                No neighborhoods found
              </h3>
              <p className="text-text-tertiary">
                Try adjusting your search criteria or filters to find neighborhoods that match your preferences.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Information Footer */}
        <Card className="mt-8 bg-primary-50 border-primary-200">
          <CardContent className="p-6">
            <div className="flex items-start">
              <Info className="h-6 w-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-primary-800 mb-2">About Our Data</h3>
                <p className="text-sm text-primary-700 mb-2">
                  Neighborhood scores and rental prices are based on publicly available data and may vary. 
                  We recommend visiting neighborhoods in person and verifying current rental prices before making decisions.
                </p>
                <p className="text-sm text-primary-700">
                  Scores are calculated based on various factors including walkability, safety statistics, 
                  amenity proximity, and demographic data from official sources.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
