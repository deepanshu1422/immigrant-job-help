'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  BookOpen, 
  Calculator, 
  Home, 
  Heart, 
  FileText, 
  MessageSquare, 
  Award,
  ArrowRight,
  CheckCircle,
  Globe,
  Briefcase,
  Code,
  Target,
  TrendingUp
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Briefcase,
      title: 'Job Search Support',
      description: 'Tech-focused resume optimization, interview prep, and job application strategies.',
      href: '/tools/resume-builder',
    },
    {
      icon: Code,
      title: 'Tech Career Guidance',
      description: 'Industry insights, skill assessments, and career pathways for software engineers.',
      href: '/guides/tech-careers',
    },
    {
      icon: Target,
      title: 'Application Tracking',
      description: 'Track job applications, interview schedules, and follow-up reminders.',
      href: '/tools/application-tracker',
    },
    {
      icon: Calculator,
      title: 'Salary Calculator',
      description: 'Compare tech salaries across cities and negotiate competitive compensation.',
      href: '/tools/salary-calculator',
    },
    {
      icon: Users,
      title: 'Tech Community',
      description: 'Connect with tech professionals, find mentors, and share job opportunities.',
      href: '/community',
    },
    {
      icon: FileText,
      title: 'Visa & Work Auth',
      description: 'Navigate H1B, TN, O1 visas and work authorization for tech professionals.',
      href: '/tools/visa-checker',
    },
  ];

  const stats = [
    { number: '50,000+', label: 'Tech Jobs Secured' },
    { number: '87%', label: 'Job Success Rate' },
    { number: '3 months', label: 'Average Time to Land Job' },
    { number: '24/7', label: 'Community Support' },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      country: 'Software Engineer - China to Toronto',
      text: 'ImmigrantJobHelp helped me land my first Canadian tech job within 2 months! The resume optimization and interview prep were game-changers.',
      avatar: '/testimonials/sarah.jpg',
    },
    {
      name: 'Ahmed Hassan',
      country: 'Data Scientist - Egypt to Silicon Valley',
      text: 'The salary calculator helped me negotiate a 30% higher offer. The visa guidance was invaluable for my H1B transfer.',
      avatar: '/testimonials/ahmed.jpg',
    },
    {
      name: 'Maria Rodriguez',
      country: 'DevOps Engineer - Mexico to Seattle',
      text: 'Connected with amazing tech mentors through the platform. Got 3 job offers within 6 weeks of arriving in the US!',
      avatar: '/testimonials/maria.jpg',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background-primary to-primary-50">
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <h1 className="text-large-title sm:text-5xl lg:text-6xl font-display font-semibold leading-tight mb-6 tracking-tight text-text-primary">
              Land Your Dream 
              <span className="text-primary-600"> Tech Job</span> in North America
            </h1>
            <p className="text-title-3 text-text-secondary mb-10 max-w-3xl leading-relaxed">
              From visa guidance to interview prep - everything tech immigrants need to secure 
              high-paying jobs in the US and Canada. Join 50,000+ engineers who found success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-callout px-8 h-12">
                <Link href="/tools/resume-builder" className="flex items-center">
                  Start Job Search
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-callout px-8 h-12"
              >
                <Link href="/tools/salary-calculator">
                  Check Salaries
                </Link>
              </Button>
            </div>
            
            {/* Trust indicators */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-start gap-8 text-text-tertiary">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success-600" />
                <span className="text-footnote">50K+ tech jobs secured</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success-600" />
                <span className="text-footnote">87% job success rate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success-600" />
                <span className="text-footnote">Free career tools</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-accent-50 to-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-title-1 lg:text-4xl font-display font-semibold text-primary-700 mb-2 tracking-tight">
                  {stat.number}
                </div>
                <div className="text-subheadline text-text-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background-primary to-background-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-title-1 font-display font-semibold text-text-primary mb-4 tracking-tight">
              Everything You Need to Land Your Tech Job
            </h2>
            <p className="text-title-3 text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Comprehensive tools and resources specifically designed for tech professionals 
              to accelerate their job search and career growth in North America.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const backgroundColors = [
                'bg-primary-500 group-hover:bg-primary-600',
                'bg-success-500 group-hover:bg-success-600', 
                'bg-accent-500 group-hover:bg-accent-600',
                'bg-info-500 group-hover:bg-info-600',
                'bg-warning-500 group-hover:bg-warning-600',
                'bg-primary-400 group-hover:bg-primary-500'
              ];
              const textColors = [
                'text-white group-hover:text-white',
                'text-white group-hover:text-white',
                'text-white group-hover:text-white', 
                'text-white group-hover:text-white',
                'text-white group-hover:text-white',
                'text-white group-hover:text-white'
              ];
              return (
                <Card key={index} className="h-full hover:shadow-large transition-all duration-300 group bg-background-tertiary border border-neutral-200">
                  <CardHeader>
                    <div className={`mb-4 p-3 ${backgroundColors[index % backgroundColors.length]} ${textColors[index % textColors.length]} rounded-xl w-fit transition-all duration-300`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-headline text-text-primary">{feature.title}</CardTitle>
                    <CardDescription className="text-text-secondary leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link 
                      href={feature.href}
                      className="inline-flex items-center text-callout text-primary-600 hover:text-primary-700 font-medium transition-colors"
                    >
                      Learn More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-success-50 via-background-secondary to-accent-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-title-1 font-display font-semibold text-text-primary mb-4 tracking-tight">
              How to Land Your Tech Job in 3 Steps
            </h2>
            <p className="text-title-3 text-text-secondary max-w-2xl mx-auto leading-relaxed">
              A proven process that has helped thousands of tech immigrants secure high-paying jobs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-500 text-white rounded-xl w-16 h-16 flex items-center justify-center text-title-2 font-semibold mx-auto mb-6 shadow-supportive">
                1
              </div>
              <h3 className="text-headline font-semibold mb-4 text-text-primary">Optimize Your Profile</h3>
              <p className="text-callout text-text-secondary leading-relaxed">
                Build a compelling tech resume, optimize your LinkedIn, and prepare for technical interviews.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-success-500 text-white rounded-xl w-16 h-16 flex items-center justify-center text-title-2 font-semibold mx-auto mb-6 shadow-medium">
                2
              </div>
              <h3 className="text-headline font-semibold mb-4 text-text-primary">Apply Strategically</h3>
              <p className="text-callout text-text-secondary leading-relaxed">
                Use our job tracker, salary insights, and application strategies to target the right opportunities.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-accent-500 text-white rounded-xl w-16 h-16 flex items-center justify-center text-title-2 font-semibold mx-auto mb-6 shadow-warm">
                3
              </div>
              <h3 className="text-headline font-semibold mb-4 text-text-primary">Land & Negotiate</h3>
              <p className="text-callout text-text-secondary leading-relaxed">
                Ace interviews with our prep guides and negotiate competitive offers using market data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-background-secondary to-background-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-title-1 font-display font-semibold text-text-primary mb-4 tracking-tight">
              Success Stories from Tech Professionals
            </h2>
            <p className="text-title-3 text-text-secondary leading-relaxed">
              Real stories from software engineers, data scientists, and tech professionals who landed their dream jobs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full hover:shadow-large transition-all duration-300 bg-background-tertiary border border-neutral-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-accent-500 text-white rounded-full flex items-center justify-center mr-4">
                      <span className="text-callout font-semibold">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="text-callout font-semibold text-text-primary">{testimonial.name}</div>
                      <div className="text-footnote text-text-tertiary font-medium">{testimonial.country}</div>
                    </div>
                  </div>
                  <p className="text-callout text-text-secondary italic leading-relaxed">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-accent-600 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl mx-auto mb-6">
            <Globe className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-title-1 font-display font-semibold mb-6 tracking-tight text-white">
            Ready to Land Your Tech Job?
          </h2>
          <p className="text-title-3 mb-10 max-w-2xl mx-auto leading-relaxed text-white/90">
            Join 50,000+ tech professionals who have successfully secured high-paying jobs 
            in North America with our proven tools and guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-background-tertiary text-primary-700 hover:bg-neutral-100 text-callout px-8 h-12 font-semibold shadow-large">
              <Link href="/tools/resume-builder">
                Start Building Resume
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="border-white/30 border-2 text-white hover:bg-white/10 backdrop-blur-sm text-callout px-8 h-12 font-semibold">
              <Link href="/tools/salary-calculator">
                Explore Salaries
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}