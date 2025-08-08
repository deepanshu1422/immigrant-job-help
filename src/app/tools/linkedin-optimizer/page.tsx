'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Linkedin, 
  User, 
  Target,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Star,
  Eye,
  MessageSquare,
  Users,
  Award
} from 'lucide-react';

interface ProfileAnalysis {
  overallScore: number;
  sections: {
    headline: { score: number; feedback: string; suggestions: string[] };
    summary: { score: number; feedback: string; suggestions: string[] };
    experience: { score: number; feedback: string; suggestions: string[] };
    skills: { score: number; feedback: string; suggestions: string[] };
    education: { score: number; feedback: string; suggestions: string[] };
  };
  keywords: {
    current: string[];
    missing: string[];
    recommended: string[];
  };
  recommendations: string[];
  industryBenchmark: number;
}

export default function LinkedInOptimizerPage() {
  const [formData, setFormData] = useState({
    targetRole: '',
    industry: '',
    experience: '',
    currentHeadline: '',
    currentSummary: '',
    currentSkills: '',
    education: '',
    location: ''
  });
  
  const [results, setResults] = useState<ProfileAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const targetRoles = [
    'Software Engineer', 'Data Scientist', 'Product Manager', 'Marketing Manager',
    'Sales Representative', 'Business Analyst', 'UX Designer', 'Project Manager',
    'Financial Analyst', 'Operations Manager', 'HR Manager', 'Consultant',
    'Account Manager', 'Research Scientist', 'Other'
  ];

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Consulting', 'Manufacturing',
    'Education', 'Retail', 'Media', 'Non-profit', 'Government',
    'Real Estate', 'Transportation', 'Energy', 'Telecommunications'
  ];

  const experienceLevels = [
    'Entry Level (0-2 years)', 'Mid Level (3-5 years)',
    'Senior Level (6-10 years)', 'Executive Level (10+ years)'
  ];

  const locations = [
    'New York, NY', 'San Francisco, CA', 'Los Angeles, CA', 'Chicago, IL',
    'Boston, MA', 'Seattle, WA', 'Austin, TX', 'Denver, CO',
    'Toronto, ON', 'Vancouver, BC', 'Remote', 'Other'
  ];

  const analyzeProfile = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const analysis = generateProfileAnalysis(formData);
    setResults(analysis);
    setLoading(false);
  };

  const generateProfileAnalysis = (data: typeof formData): ProfileAnalysis => {
    // Mock analysis based on inputs
    const headlineScore = data.currentHeadline.length > 20 ? 
      (data.currentHeadline.includes(data.targetRole) ? 85 : 70) : 45;
    
    const summaryScore = data.currentSummary.length > 100 ? 
      (data.currentSummary.includes('experience') && data.currentSummary.includes('skills') ? 80 : 65) : 40;
    
    const skillsArray = data.currentSkills.split(',').filter(s => s.trim());
    const skillsScore = skillsArray.length >= 10 ? 85 : skillsArray.length >= 5 ? 65 : 40;
    
    const experienceScore = data.experience === 'Entry Level (0-2 years)' ? 60 : 
                           data.experience === 'Mid Level (3-5 years)' ? 75 :
                           data.experience === 'Senior Level (6-10 years)' ? 85 : 90;
    
    const educationScore = data.education.includes('Bachelor') ? 75 :
                          data.education.includes('Master') ? 85 :
                          data.education.includes('PhD') ? 90 : 60;

    const overallScore = Math.round((headlineScore + summaryScore + skillsScore + experienceScore + educationScore) / 5);

    return {
      overallScore,
      sections: {
        headline: {
          score: headlineScore,
          feedback: headlineScore >= 80 ? 'Strong headline with relevant keywords' :
                   headlineScore >= 60 ? 'Good headline but could be more specific' :
                   'Headline needs improvement for better visibility',
          suggestions: headlineScore < 80 ? [
            'Include your target job title',
            'Add 1-2 key skills or specializations',
            'Keep it under 120 characters',
            'Use industry-relevant keywords'
          ] : [
            'Consider A/B testing different variations',
            'Update with latest achievements'
          ]
        },
        summary: {
          score: summaryScore,
          feedback: summaryScore >= 80 ? 'Comprehensive summary with good storytelling' :
                   summaryScore >= 60 ? 'Decent summary but could be more engaging' :
                   'Summary needs significant improvement',
          suggestions: summaryScore < 80 ? [
            'Start with a compelling hook',
            'Include specific achievements with numbers',
            'Add relevant keywords naturally',
            'End with a call-to-action',
            'Keep it 3-5 paragraphs'
          ] : [
            'Consider adding recent accomplishments',
            'Update industry keywords regularly'
          ]
        },
        experience: {
          score: experienceScore,
          feedback: experienceScore >= 80 ? 'Experience section shows strong career progression' :
                   'Experience section could highlight achievements better',
          suggestions: experienceScore < 80 ? [
            'Use action verbs to start bullet points',
            'Include quantifiable results and metrics',
            'Tailor descriptions to target role',
            'Add relevant projects and initiatives'
          ] : [
            'Keep updating with recent accomplishments',
            'Add multimedia content if relevant'
          ]
        },
        skills: {
          score: skillsScore,
          feedback: skillsScore >= 80 ? 'Good variety of relevant skills listed' :
                   skillsScore >= 60 ? 'Decent skills but could add more' :
                   'Need to add more relevant skills',
          suggestions: skillsScore < 80 ? [
            'Add 10-15 relevant skills minimum',
            'Include both hard and soft skills',
            'Prioritize skills for your target role',
            'Get endorsements from colleagues'
          ] : [
            'Regularly update with new skills',
            'Remove outdated or irrelevant skills'
          ]
        },
        education: {
          score: educationScore,
          feedback: educationScore >= 80 ? 'Education section well-documented' :
                   'Education section could include more details',
          suggestions: educationScore < 80 ? [
            'Include relevant coursework',
            'Add academic achievements',
            'List certifications and training',
            'Include study abroad experiences'
          ] : [
            'Add recent certifications',
            'Include continuing education'
          ]
        }
      },
      keywords: {
        current: data.currentSkills.split(',').map(s => s.trim()).filter(s => s),
        missing: ['leadership', 'analytics', 'problem solving', 'teamwork'],
        recommended: getRecommendedKeywords(data.targetRole, data.industry)
      },
      recommendations: [
        'Add a professional headshot photo',
        'Get recommendations from colleagues',
        'Join industry-relevant groups',
        'Post regular content in your field',
        'Engage with others\' posts through comments'
      ],
      industryBenchmark: getIndustryBenchmark(data.industry)
    };
  };

  const getRecommendedKeywords = (role: string, industry: string): string[] => {
    const baseKeywords = ['leadership', 'communication', 'problem solving', 'teamwork'];
    
    if (role.includes('Software')) {
      return [...baseKeywords, 'programming', 'agile', 'software development', 'coding'];
    } else if (role.includes('Data')) {
      return [...baseKeywords, 'analytics', 'machine learning', 'statistics', 'Python'];
    } else if (role.includes('Product')) {
      return [...baseKeywords, 'product management', 'roadmap', 'user experience', 'strategy'];
    } else if (role.includes('Marketing')) {
      return [...baseKeywords, 'digital marketing', 'campaigns', 'brand management', 'analytics'];
    }
    
    return baseKeywords;
  };

  const getIndustryBenchmark = (industry: string): number => {
    const benchmarks: { [key: string]: number } = {
      'Technology': 78,
      'Finance': 75,
      'Healthcare': 72,
      'Consulting': 80,
      'Manufacturing': 70
    };
    
    return benchmarks[industry] || 73;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success-600 bg-success-100';
    if (score >= 60) return 'text-warning-600 bg-warning-100';
    return 'text-error-600 bg-error-100';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return <CheckCircle className="h-4 w-4 text-success-600" />;
    if (score >= 60) return <AlertTriangle className="h-4 w-4 text-warning-600" />;
    return <XCircle className="h-4 w-4 text-error-600" />;
  };

  const isFormValid = formData.targetRole && formData.industry && formData.experience;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full">
            <Linkedin className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          LinkedIn Profile Optimizer
        </h1>
        <p className="text-xl text-text-tertiary max-w-3xl mx-auto">
          Optimize your LinkedIn profile for North American recruiters with industry-specific recommendations. 
          Get actionable insights to improve your professional visibility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2 text-primary-600" />
              Profile Information
            </CardTitle>
            <CardDescription>
              Provide your current profile details and target job information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="targetRole">Target Job Role</Label>
              <Select value={formData.targetRole} onValueChange={(value) => setFormData({...formData, targetRole: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your target role" />
                </SelectTrigger>
                <SelectContent>
                  {targetRoles.map((role) => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">Target Industry</Label>
              <Select value={formData.industry} onValueChange={(value) => setFormData({...formData, industry: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((industry) => (
                    <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">Experience Level</Label>
              <Select value={formData.experience} onValueChange={(value) => setFormData({...formData, experience: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select experience level" />
                </SelectTrigger>
                <SelectContent>
                  {experienceLevels.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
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
              <Label htmlFor="currentHeadline">Current LinkedIn Headline</Label>
              <Input
                id="currentHeadline"
                placeholder="e.g., Software Engineer at Tech Company"
                value={formData.currentHeadline}
                onChange={(e) => setFormData({...formData, currentHeadline: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentSummary">Current Summary/About Section</Label>
              <Textarea
                id="currentSummary"
                placeholder="Paste your current LinkedIn summary here..."
                value={formData.currentSummary}
                onChange={(e) => setFormData({...formData, currentSummary: e.target.value})}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currentSkills">Current Skills (comma-separated)</Label>
              <Textarea
                id="currentSkills"
                placeholder="e.g., JavaScript, React, Node.js, Python"
                value={formData.currentSkills}
                onChange={(e) => setFormData({...formData, currentSkills: e.target.value})}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="education">Education Background</Label>
              <Input
                id="education"
                placeholder="e.g., Bachelor's in Computer Science"
                value={formData.education}
                onChange={(e) => setFormData({...formData, education: e.target.value})}
              />
            </div>

            <Button 
              onClick={analyzeProfile} 
              disabled={!isFormValid || loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Analyzing Profile...' : 'Analyze LinkedIn Profile'}
              <Target className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {results ? (
            <>
              {/* Overall Score */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-primary-600" />
                    Profile Optimization Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className={`inline-flex items-center px-6 py-3 rounded-full text-2xl font-bold ${getScoreColor(results.overallScore)}`}>
                      {results.overallScore}/100
                    </div>
                    <p className="text-text-muted mt-2">Overall Profile Score</p>
                  </div>
                  
                  <div className="p-4 bg-neutral-50 rounded-lg">
                    <p className="text-sm">
                      <span className="font-medium">Industry Benchmark:</span> {results.industryBenchmark}/100
                    </p>
                    <p className="text-sm text-text-muted mt-1">
                      Your score vs average {formData.industry} professionals
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Section Scores */}
              <Card>
                <CardHeader>
                  <CardTitle>Section Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(results.sections).map(([section, data]) => (
                    <div key={section} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium capitalize">{section}</span>
                        <div className="flex items-center">
                          {getScoreIcon(data.score)}
                          <span className={`ml-2 px-2 py-1 rounded text-sm font-medium ${getScoreColor(data.score)}`}>
                            {data.score}/100
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-text-muted mb-3">{data.feedback}</p>
                      {data.suggestions.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2">Suggestions:</p>
                          <ul className="space-y-1">
                            {data.suggestions.slice(0, 3).map((suggestion, index) => (
                              <li key={index} className="text-xs text-text-muted flex items-start">
                                <span className="w-1 h-1 bg-primary-500 rounded-full mr-2 mt-2"></span>
                                {suggestion}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Keywords Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="h-5 w-5 mr-2 text-accent-600" />
                    Keywords Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2 flex items-center">
                      <CheckCircle className="h-4 w-4 text-success-500 mr-2" />
                      Current Keywords
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {results.keywords.current.slice(0, 8).map((keyword, index) => (
                        <Badge key={index} variant="success">{keyword}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2 flex items-center">
                      <Star className="h-4 w-4 text-warning-500 mr-2" />
                      Recommended Keywords
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {results.keywords.recommended.map((keyword, index) => (
                        <Badge key={index} variant="warning">{keyword}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-purple-600" />
                    Action Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                          {index + 1}
                        </div>
                        <p className="text-sm">{recommendation}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Profile Visibility Tips */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Eye className="h-5 w-5 mr-2 text-teal-600" />
                    Boost Profile Visibility
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center p-3 bg-teal-50 rounded-lg">
                      <Users className="h-5 w-5 text-teal-600 mr-2" />
                      <div>
                        <p className="text-sm font-medium">Network Actively</p>
                        <p className="text-xs text-text-muted">Connect with industry professionals</p>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-teal-50 rounded-lg">
                      <MessageSquare className="h-5 w-5 text-teal-600 mr-2" />
                      <div>
                        <p className="text-sm font-medium">Engage Regularly</p>
                        <p className="text-xs text-text-muted">Comment and share industry content</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <CardContent className="text-center">
                <Linkedin className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <p className="text-text-muted">
                  Fill out the form to analyze your LinkedIn profile
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Best Practices Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>LinkedIn Best Practices for Job Seekers</CardTitle>
          <CardDescription>
            Tips to maximize your LinkedIn effectiveness
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Professional Photo</h4>
              <p className="text-sm text-text-muted">Use a high-quality headshot with professional attire</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Regular Activity</h4>
              <p className="text-sm text-text-muted">Post industry insights and engage with others weekly</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Keyword Optimization</h4>
              <p className="text-sm text-text-muted">Include relevant keywords throughout your profile</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
