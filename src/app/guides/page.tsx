'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Clock, Search, Eye, ArrowRight, Filter } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Guide {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  country: string;
  tags: string[];
  author: string;
  readTime: number;
  views: number;
  createdAt: string;
}

const categories = [
  { value: 'all', label: 'All Categories' },
  { value: 'visa-immigration', label: 'Visa & Immigration' },
  { value: 'employment', label: 'Employment' },
  { value: 'housing', label: 'Housing' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'education', label: 'Education' },
  { value: 'legal', label: 'Legal & Admin' },
  { value: 'community', label: 'Community' },
  { value: 'mental-health', label: 'Mental Health' },
  { value: 'language', label: 'Language' },
];

const countries = [
  { value: 'ALL', label: 'All Countries' },
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'AU', label: 'Australia' },
];

export default function GuidesPage() {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [country, setCountry] = useState('ALL');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    pages: 0,
    hasNext: false,
    hasPrev: false,
  });

  const fetchGuides = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12',
        ...(category !== 'all' && { category }),
        ...(country !== 'ALL' && { country }),
        ...(search && { search }),
      });

      const response = await fetch(`/api/guides?${params}`);
      const data = await response.json();
      
      setGuides(data.guides || []);
      setPagination(data.pagination || {});
    } catch (error) {
      console.error('Error fetching guides:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuides();
  }, [page, category, country, search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchGuides();
  };

  const getCategoryColor = (cat: string) => {
    const colors: Record<string, string> = {
      'visa-immigration': 'bg-blue-100 text-blue-800',
      'employment': 'bg-green-100 text-green-800',
      'housing': 'bg-purple-100 text-purple-800',
      'healthcare': 'bg-red-100 text-red-800',
      'education': 'bg-yellow-100 text-yellow-800',
      'legal': 'bg-gray-100 text-gray-800',
      'community': 'bg-pink-100 text-pink-800',
      'mental-health': 'bg-indigo-100 text-indigo-800',
      'language': 'bg-orange-100 text-orange-800',
    };
    return colors[cat] || 'bg-gray-100 text-gray-800';
  };

  if (loading && guides.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading guides...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Immigration Guides
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive step-by-step guides to help you navigate every aspect of 
          your immigration journey, from visas to community integration.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              placeholder="Search guides..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" size="sm">
              <Search className="h-4 w-4" />
            </Button>
          </form>
          
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
          
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {countries.map((country) => (
              <option key={country.value} value={country.value}>
                {country.label}
              </option>
            ))}
          </select>
          
          <div className="flex items-center text-sm text-gray-600">
            <Filter className="h-4 w-4 mr-1" />
            {pagination.total} guides found
          </div>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {guides.map((guide) => (
          <Card key={guide._id} className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <Badge className={getCategoryColor(guide.category)}>
                  {categories.find(c => c.value === guide.category)?.label || guide.category}
                </Badge>
                <Badge variant="outline">{guide.country}</Badge>
              </div>
              <CardTitle className="text-xl leading-tight">{guide.title}</CardTitle>
              <CardDescription className="text-gray-600">
                {guide.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between">
              <div className="mb-4">
                <div className="flex flex-wrap gap-1 mb-3">
                  {guide.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {guide.tags.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{guide.tags.length - 3}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {guide.readTime} min read
                  </div>
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {guide.views} views
                  </div>
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-3">
                  By {guide.author} • {formatDate(guide.createdAt)}
                </div>
                <Link href={`/guides/${guide.slug}`} className="block">
                  <Button className="w-full group">
                    Read Guide
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {guides.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No guides found matching your criteria. Try adjusting your filters.
          </p>
        </div>
      )}

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex justify-center items-center space-x-4">
          <Button
            variant="outline"
            disabled={!pagination.hasPrev}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-600">
            Page {page} of {pagination.pages}
          </span>
          <Button
            variant="outline"
            disabled={!pagination.hasNext}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
