'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calculator, 
  FileCheck, 
  Users, 
  FileText, 
  Heart, 
  MapPin,
  ArrowRight,
  Sparkles,
  DollarSign,
  GraduationCap,
  Award,
  Shield,
  Linkedin,
  Target,
  Mic,
  MessageSquare
} from 'lucide-react';

export default function ToolsPage() {
  const tools = [
    {
      icon: Calculator,
      title: 'Cost of Living Calculator',
      description: 'Compare living costs between cities and estimate your monthly budget for housing, food, transportation, and more.',
      href: '/tools/cost-calculator',
      category: 'Financial',
      difficulty: 'Easy',
      estimatedTime: '5 minutes',
      features: ['City comparison', 'Detailed breakdown', 'Budget planning'],
      isPopular: true,
    },
    {
      icon: FileCheck,
      title: 'Visa Eligibility Checker',
      description: 'Answer questions about your background to discover which visa categories you might be eligible for.',
      href: '/tools/visa-checker',
      category: 'Immigration',
      difficulty: 'Medium',
      estimatedTime: '10 minutes',
      features: ['Personalized results', 'Next steps guidance', 'Document checklist'],
      isPopular: true,
    },
    {
      icon: FileText,
      title: 'Resume Builder',
      description: 'Create a professional resume tailored for the North American job market with industry-specific templates.',
      href: '/tools/resume-builder',
      category: 'Employment',
      difficulty: 'Medium',
      estimatedTime: '30 minutes',
      features: ['Multiple templates', 'Real-time preview', 'ATS optimization'],
      isPopular: false,
    },
    {
      icon: Users,
      title: 'Personalized Checklist',
      description: 'Get a customized checklist of essential tasks based on your destination, visa status, and personal situation.',
      href: '/tools/checklist',
      category: 'Planning',
      difficulty: 'Easy',
      estimatedTime: '3 minutes setup',
      features: ['Location-specific', 'Progress tracking', 'Document reminders'],
      isPopular: true,
    },
    {
      icon: Heart,
      title: 'Mental Health Assessment',
      description: 'Evaluate your stress levels and get personalized recommendations for mental health resources.',
      href: '/tools/mental-health-check',
      category: 'Wellness',
      difficulty: 'Easy',
      estimatedTime: '5 minutes',
      features: ['Privacy-focused', 'Resource recommendations', 'Self-care tips'],
      isPopular: false,
    },
    {
      icon: MapPin,
      title: 'Neighborhood Explorer',
      description: 'Find the best neighborhoods based on your preferences, budget, and lifestyle needs.',
      href: '/tools/neighborhood-explorer',
      category: 'Housing',
      difficulty: 'Easy',
      estimatedTime: '8 minutes',
      features: ['Interactive maps', 'Safety ratings', 'Amenity scores'],
      isPopular: false,
    },
    {
      icon: DollarSign,
      title: 'Salary Negotiation Calculator',
      description: 'Discover fair compensation for your skills and experience level. Get data-driven insights for salary negotiations.',
      href: '/tools/salary-calculator',
      category: 'Employment',
      difficulty: 'Medium',
      estimatedTime: '10 minutes',
      features: ['Market data analysis', 'Experience adjustment', 'Negotiation tips'],
      isPopular: true,
    },
    {
      icon: GraduationCap,
      title: 'Credential Recognition Checker',
      description: 'Understand if your foreign education and certifications will be recognized in your target country.',
      href: '/tools/credential-checker',
      category: 'Employment',
      difficulty: 'Medium',
      estimatedTime: '15 minutes',
      features: ['Country-specific info', 'Recognition pathways', 'Next steps guidance'],
      isPopular: true,
    },
    {
      icon: Award,
      title: 'Professional License Tracker',
      description: 'Navigate professional licensing requirements for your field across different states and provinces.',
      href: '/tools/license-tracker',
      category: 'Employment',
      difficulty: 'Medium',
      estimatedTime: '12 minutes',
      features: ['State-specific requirements', 'Timeline planning', 'Cost estimates'],
      isPopular: false,
    },
    {
      icon: Shield,
      title: 'Work Authorization Guide',
      description: 'Understand what jobs you can legally apply for based on your current visa or immigration status.',
      href: '/tools/work-authorization',
      category: 'Immigration',
      difficulty: 'Easy',
      estimatedTime: '8 minutes',
      features: ['Visa-specific guidance', 'Job type eligibility', 'Legal requirements'],
      isPopular: true,
    },
    {
      icon: Linkedin,
      title: 'LinkedIn Profile Optimizer',
      description: 'Optimize your LinkedIn profile for North American recruiters with industry-specific recommendations.',
      href: '/tools/linkedin-optimizer',
      category: 'Employment',
      difficulty: 'Medium',
      estimatedTime: '25 minutes',
      features: ['Keyword optimization', 'Profile scoring', 'Industry best practices'],
      isPopular: false,
    },
    {
      icon: Target,
      title: 'Skill Gap Analyzer',
      description: 'Identify missing skills for your target role and get personalized learning recommendations.',
      href: '/tools/skill-gap-analyzer',
      category: 'Employment',
      difficulty: 'Medium',
      estimatedTime: '15 minutes',
      features: ['Role-specific analysis', 'Learning pathways', 'Priority ranking'],
      isPopular: false,
    },
    {
      icon: Mic,
      title: 'Professional English Assessor',
      description: 'Assess your workplace English skills and get targeted improvement recommendations.',
      href: '/tools/english-assessor',
      category: 'Employment',
      difficulty: 'Easy',
      estimatedTime: '20 minutes',
      features: ['Skill assessment', 'Industry vocabulary', 'Practice exercises'],
      isPopular: false,
    },
    {
      icon: MessageSquare,
      title: 'Interview Cultural Prep',
      description: 'Learn interview expectations and cultural norms for successful job interviews in your new country.',
      href: '/tools/interview-prep',
      category: 'Employment',
      difficulty: 'Easy',
      estimatedTime: '18 minutes',
      features: ['Cultural insights', 'Common questions', 'Do\'s and don\'ts'],
      isPopular: false,
    },
  ];

  const categories = [
    { name: 'All Tools', count: tools.length },
    { name: 'Financial', count: tools.filter(t => t.category === 'Financial').length },
    { name: 'Immigration', count: tools.filter(t => t.category === 'Immigration').length },
    { name: 'Employment', count: tools.filter(t => t.category === 'Employment').length },
    { name: 'Housing', count: tools.filter(t => t.category === 'Housing').length },
    { name: 'Wellness', count: tools.filter(t => t.category === 'Wellness').length },
    { name: 'Planning', count: tools.filter(t => t.category === 'Planning').length },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-success-100 text-success-800';
      case 'Medium': return 'bg-warning-100 text-warning-800';
      case 'Hard': return 'bg-error-100 text-error-800';
      default: return 'bg-neutral-100 text-neutral-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Interactive Immigration Tools
        </h1>
        <p className="text-xl text-text-tertiary max-w-3xl mx-auto">
          Use our smart tools to make informed decisions about your immigration journey. 
          From budget planning to visa eligibility, we've got you covered.
        </p>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {categories.map((category) => (
            <Badge 
              key={category.name} 
              variant="outline" 
              className="px-4 py-2 cursor-pointer hover:bg-primary-50 hover:text-primary-800 hover:border-primary-300"
            >
              {category.name} ({category.count})
            </Badge>
          ))}
        </div>
      </div>

      {/* Popular Tools Section */}
      <div className="mb-12">
        <div className="flex items-center mb-6">
          <Sparkles className="h-6 w-6 text-warning-500 mr-2" />
          <h2 className="text-2xl font-bold text-text-primary">Most Popular Tools</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.filter(tool => tool.isPopular).map((tool, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-primary-500">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <tool.icon className="h-8 w-8 text-primary-600" />
                  <Badge className="bg-warning-100 text-warning-800">Popular</Badge>
                </div>
                <CardTitle className="text-xl">{tool.title}</CardTitle>
                <CardDescription className="text-text-tertiary">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary">{tool.category}</Badge>
                    <Badge className={getDifficultyColor(tool.difficulty)}>
                      {tool.difficulty}
                    </Badge>
                  </div>
                  <div className="text-sm text-text-muted mb-3">
                    ⏱️ {tool.estimatedTime}
                  </div>
                  <div className="space-y-1">
                    {tool.features.map((feature, idx) => (
                      <div key={idx} className="text-sm text-text-tertiary flex items-center">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                <Link href={tool.href} className="block">
                  <Button className="w-full group">
                    Start Tool
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All Tools Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-6">All Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <tool.icon className="h-8 w-8 text-primary-600" />
                  {tool.isPopular && (
                    <Badge className="bg-warning-100 text-warning-800">Popular</Badge>
                  )}
                </div>
                <CardTitle className="text-xl">{tool.title}</CardTitle>
                <CardDescription className="text-text-tertiary">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary">{tool.category}</Badge>
                    <Badge className={getDifficultyColor(tool.difficulty)}>
                      {tool.difficulty}
                    </Badge>
                  </div>
                  <div className="text-sm text-text-muted mb-3">
                    ⏱️ {tool.estimatedTime}
                  </div>
                  <div className="space-y-1">
                    {tool.features.map((feature, idx) => (
                      <div key={idx} className="text-sm text-text-tertiary flex items-center">
                        <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                <Link href={tool.href} className="block">
                  <Button className="w-full group" variant={tool.isPopular ? "default" : "outline"}>
                    Start Tool
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-gradient-to-r from-primary-50 to-indigo-50 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-text-primary mb-4">
          Need Help Using These Tools?
        </h3>
        <p className="text-text-tertiary mb-6 max-w-2xl mx-auto">
          Our team is here to help you make the most of these tools. Book a consultation 
          for personalized guidance on your immigration journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/services">
            <Button size="lg">Book Consultation</Button>
          </Link>
          <Link href="/community">
            <Button size="lg" variant="outline">Ask Community</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
