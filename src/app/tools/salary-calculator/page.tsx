'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  DollarSign, 
  TrendingUp, 
  MapPin, 
  Briefcase,
  GraduationCap,
  Calendar,
  Info,
  CheckCircle,
  AlertTriangle,
  Target
} from 'lucide-react';

interface SalaryData {
  baseRange: { min: number; max: number };
  adjustedRange: { min: number; max: number };
  factors: {
    experience: number;
    education: number;
    location: number;
    visaStatus: number;
  };
  marketData: {
    percentile25: number;
    percentile50: number;
    percentile75: number;
  };
}

export default function SalaryCalculatorPage() {
  const [formData, setFormData] = useState({
    jobTitle: '',
    industry: '',
    location: '',
    experience: '',
    education: '',
    visaStatus: '',
    skills: ''
  });
  
  const [results, setResults] = useState<SalaryData | null>(null);
  const [loading, setLoading] = useState(false);

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Engineering', 'Education', 
    'Marketing', 'Sales', 'Operations', 'Consulting', 'Manufacturing'
  ];

  const locations = [
    'New York, NY', 'San Francisco, CA', 'Los Angeles, CA', 'Chicago, IL', 
    'Houston, TX', 'Toronto, ON', 'Vancouver, BC', 'Seattle, WA', 
    'Boston, MA', 'Austin, TX'
  ];

  const experienceLevels = [
    'Entry Level (0-2 years)', 'Mid Level (3-5 years)', 
    'Senior Level (6-10 years)', 'Executive Level (10+ years)'
  ];

  const educationLevels = [
    'High School', 'Bachelor\'s Degree', 'Master\'s Degree', 'PhD/Doctorate', 'Professional Certification'
  ];

  const visaStatuses = [
    'US Citizen', 'Permanent Resident', 'H1-B Visa', 'L1 Visa', 
    'F1 OPT/STEM OPT', 'TN Visa', 'O1 Visa', 'Other Work Visa'
  ];

  const calculateSalary = async () => {
    setLoading(true);
    
    // Simulate API call with realistic salary calculation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock calculation based on inputs
    const baseMin = getBaseSalary(formData.jobTitle, formData.industry).min;
    const baseMax = getBaseSalary(formData.jobTitle, formData.industry).max;
    
    const experienceMultiplier = getExperienceMultiplier(formData.experience);
    const educationMultiplier = getEducationMultiplier(formData.education);
    const locationMultiplier = getLocationMultiplier(formData.location);
    const visaMultiplier = getVisaMultiplier(formData.visaStatus);
    
    const adjustedMin = Math.round(baseMin * experienceMultiplier * educationMultiplier * locationMultiplier * visaMultiplier);
    const adjustedMax = Math.round(baseMax * experienceMultiplier * educationMultiplier * locationMultiplier * visaMultiplier);
    
    setResults({
      baseRange: { min: baseMin, max: baseMax },
      adjustedRange: { min: adjustedMin, max: adjustedMax },
      factors: {
        experience: experienceMultiplier,
        education: educationMultiplier,
        location: locationMultiplier,
        visaStatus: visaMultiplier
      },
      marketData: {
        percentile25: Math.round(adjustedMin * 0.9),
        percentile50: Math.round((adjustedMin + adjustedMax) / 2),
        percentile75: Math.round(adjustedMax * 1.1)
      }
    });
    
    setLoading(false);
  };

  const getBaseSalary = (title: string, industry: string) => {
    // Simplified base salary logic
    const baseSalaries: { [key: string]: { min: number; max: number } } = {
      'software': { min: 70000, max: 120000 },
      'data': { min: 75000, max: 130000 },
      'product': { min: 80000, max: 140000 },
      'marketing': { min: 50000, max: 90000 },
      'sales': { min: 45000, max: 100000 },
      'finance': { min: 60000, max: 110000 },
      'default': { min: 50000, max: 80000 }
    };
    
    const key = Object.keys(baseSalaries).find(k => 
      title.toLowerCase().includes(k) || industry.toLowerCase().includes(k)
    ) || 'default';
    
    return baseSalaries[key];
  };

  const getExperienceMultiplier = (experience: string) => {
    const multipliers: { [key: string]: number } = {
      'Entry Level (0-2 years)': 0.9,
      'Mid Level (3-5 years)': 1.1,
      'Senior Level (6-10 years)': 1.3,
      'Executive Level (10+ years)': 1.6
    };
    return multipliers[experience] || 1.0;
  };

  const getEducationMultiplier = (education: string) => {
    const multipliers: { [key: string]: number } = {
      'High School': 0.85,
      'Bachelor\'s Degree': 1.0,
      'Master\'s Degree': 1.1,
      'PhD/Doctorate': 1.2,
      'Professional Certification': 1.05
    };
    return multipliers[education] || 1.0;
  };

  const getLocationMultiplier = (location: string) => {
    const multipliers: { [key: string]: number } = {
      'San Francisco, CA': 1.4,
      'New York, NY': 1.3,
      'Seattle, WA': 1.25,
      'Boston, MA': 1.2,
      'Los Angeles, CA': 1.15,
      'Toronto, ON': 0.85,
      'Vancouver, BC': 0.8,
      'Chicago, IL': 1.0,
      'Austin, TX': 1.05,
      'Houston, TX': 0.95
    };
    return multipliers[location] || 1.0;
  };

  const getVisaMultiplier = (visaStatus: string) => {
    const multipliers: { [key: string]: number } = {
      'US Citizen': 1.0,
      'Permanent Resident': 1.0,
      'H1-B Visa': 0.95,
      'L1 Visa': 0.98,
      'F1 OPT/STEM OPT': 0.9,
      'TN Visa': 0.95,
      'O1 Visa': 1.05,
      'Other Work Visa': 0.92
    };
    return multipliers[visaStatus] || 0.9;
  };

  const isFormValid = formData.jobTitle && formData.industry && formData.location && 
                     formData.experience && formData.education && formData.visaStatus;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full">
            <DollarSign className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Salary Negotiation Calculator
        </h1>
        <p className="text-xl text-text-tertiary max-w-3xl mx-auto">
          Get data-driven insights about fair compensation for your skills and experience. 
          Understand market rates and build confidence for salary negotiations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="h-5 w-5 mr-2 text-primary-600" />
              Job Information
            </CardTitle>
            <CardDescription>
              Provide details about your role and background for accurate salary estimation.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="jobTitle">Job Title</Label>
              <Input
                id="jobTitle"
                placeholder="e.g., Software Engineer, Data Analyst"
                value={formData.jobTitle}
                onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Select value={formData.industry} onValueChange={(value) => setFormData({...formData, industry: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((industry) => (
                    <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Select value={formData.location} onValueChange={(value) => setFormData({...formData, location: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>{location}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">Experience Level</Label>
              <Select value={formData.experience} onValueChange={(value) => setFormData({...formData, experience: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your experience level" />
                </SelectTrigger>
                <SelectContent>
                  {experienceLevels.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="education">Education Level</Label>
              <Select value={formData.education} onValueChange={(value) => setFormData({...formData, education: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your education level" />
                </SelectTrigger>
                <SelectContent>
                  {educationLevels.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="visaStatus">Visa/Work Status</Label>
              <Select value={formData.visaStatus} onValueChange={(value) => setFormData({...formData, visaStatus: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your work authorization status" />
                </SelectTrigger>
                <SelectContent>
                  {visaStatuses.map((status) => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Key Skills (Optional)</Label>
              <Input
                id="skills"
                placeholder="e.g., Python, AWS, Project Management"
                value={formData.skills}
                onChange={(e) => setFormData({...formData, skills: e.target.value})}
              />
            </div>

            <Button 
              onClick={calculateSalary} 
              disabled={!isFormValid || loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Calculating...' : 'Calculate Salary Range'}
              <TrendingUp className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {results ? (
            <>
              {/* Salary Range */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2 text-success-600" />
                    Your Estimated Salary Range
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-3xl font-bold text-success-600">
                      ${results.adjustedRange.min.toLocaleString()} - ${results.adjustedRange.max.toLocaleString()}
                    </div>
                    <p className="text-text-muted mt-2">Annual base salary</p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-neutral-50 rounded-lg">
                      <div className="text-sm text-text-muted">25th Percentile</div>
                      <div className="font-semibold">${results.marketData.percentile25.toLocaleString()}</div>
                    </div>
                    <div className="p-3 bg-primary-50 rounded-lg">
                      <div className="text-sm text-text-muted">Median</div>
                      <div className="font-semibold text-primary-600">${results.marketData.percentile50.toLocaleString()}</div>
                    </div>
                    <div className="p-3 bg-neutral-50 rounded-lg">
                      <div className="text-sm text-text-muted">75th Percentile</div>
                      <div className="font-semibold">${results.marketData.percentile75.toLocaleString()}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Adjustment Factors */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Info className="h-5 w-5 mr-2 text-primary-600" />
                    Salary Adjustment Factors
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-neutral-500" />
                      Experience Level
                    </span>
                    <Badge variant={results.factors.experience >= 1 ? "success" : "secondary"}>
                      {results.factors.experience >= 1 ? '+' : ''}{((results.factors.experience - 1) * 100).toFixed(0)}%
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="flex items-center">
                      <GraduationCap className="h-4 w-4 mr-2 text-neutral-500" />
                      Education Level
                    </span>
                    <Badge variant={results.factors.education >= 1 ? "success" : "secondary"}>
                      {results.factors.education >= 1 ? '+' : ''}{((results.factors.education - 1) * 100).toFixed(0)}%
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-neutral-500" />
                      Location Premium
                    </span>
                    <Badge variant={results.factors.location >= 1 ? "success" : "secondary"}>
                      {results.factors.location >= 1 ? '+' : ''}{((results.factors.location - 1) * 100).toFixed(0)}%
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 text-neutral-500" />
                      Visa Status Impact
                    </span>
                    <Badge variant={results.factors.visaStatus >= 1 ? "success" : "warning"}>
                      {results.factors.visaStatus >= 1 ? '+' : ''}{((results.factors.visaStatus - 1) * 100).toFixed(0)}%
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Negotiation Tips */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-accent-600" />
                    Negotiation Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-3 text-success-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Research Market Rates</p>
                      <p className="text-sm text-text-muted">Use this data to support your salary expectations</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-3 text-success-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Highlight Unique Value</p>
                      <p className="text-sm text-text-muted">Emphasize skills that justify higher compensation</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-3 text-success-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Consider Total Package</p>
                      <p className="text-sm text-text-muted">Include benefits, equity, and growth opportunities</p>
                    </div>
                  </div>
                  
                  {results.factors.visaStatus < 1 && (
                    <div className="flex items-start">
                      <AlertTriangle className="h-5 w-5 mr-3 text-warning-500 mt-0.5" />
                      <div>
                        <p className="font-medium">Visa Status Consideration</p>
                        <p className="text-sm text-text-muted">Some employers may offer slightly lower initial salaries for visa sponsorship</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <CardContent className="text-center">
                <DollarSign className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <p className="text-text-muted">
                  Fill out the form to get your personalized salary estimate
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Additional Resources */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
          <CardDescription>
            Learn more about salary negotiation and career development
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Salary Research Tools</h4>
              <p className="text-sm text-text-muted">Glassdoor, PayScale, Levels.fyi for additional data points</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Negotiation Scripts</h4>
              <p className="text-sm text-text-muted">Ready-to-use templates for salary discussions</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Career Development</h4>
              <p className="text-sm text-text-muted">Skills and certifications to increase your market value</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
