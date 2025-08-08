import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  Globe, 
  Users, 
  Heart, 
  Shield, 
  Target, 
  Award,
  ArrowRight
} from 'lucide-react';

export default function AboutPage() {
  const team = [
    {
      name: 'Sarah Chen',
      role: 'Founder & CEO',
      background: 'Former immigrant from China, now helping others navigate their journey',
      image: '/team/sarah.jpg',
    },
    {
      name: 'Ahmed Hassan',
      role: 'Head of Content',
      background: 'Immigration lawyer with 10+ years of experience',
      image: '/team/ahmed.jpg',
    },
    {
      name: 'Maria Rodriguez',
      role: 'Community Manager',
      background: 'Social worker specializing in immigrant services',
      image: '/team/maria.jpg',
    },
    {
      name: 'David Kim',
      role: 'Head of Technology',
      background: 'Software engineer passionate about social impact',
      image: '/team/david.jpg',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Empathy First',
      description: 'We understand the challenges because many of us have been there ourselves.',
    },
    {
      icon: Shield,
      title: 'Trusted Information',
      description: 'All our content is verified by experts and updated regularly.',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'We believe in the power of immigrants helping each other succeed.',
    },
    {
      icon: Globe,
      title: 'Inclusive & Global',
      description: 'We welcome immigrants from all backgrounds and countries.',
    },
  ];

  const stats = [
    { number: '50,000+', label: 'Immigrants Helped' },
    { number: '200+', label: 'Expert-Verified Guides' },
    { number: '95%', label: 'User Satisfaction Rate' },
    { number: '24/7', label: 'Community Support' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Globe className="h-16 w-16 mx-auto mb-6 text-blue-200" />
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Our Mission: Making Immigration Easier
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            We're building the world's most comprehensive immigration support platform 
            because we believe every immigrant deserves the tools and community to thrive 
            in their new home.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Our Story</h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p>
                ImmigrantJobHelp was born from a simple observation: immigration information 
                is scattered, outdated, and often overwhelming. As immigrants ourselves, we 
                experienced firsthand the frustration of searching dozens of websites, forums, 
                and government pages just to find basic information about settling in a new country.
              </p>
              <p>
                In 2023, our founder Sarah Chen decided to do something about it. After successfully 
                navigating her own immigration journey from China to Canada, she realized that the 
                knowledge she gained could help thousands of others facing the same challenges.
              </p>
              <p>
                What started as a simple blog evolved into a comprehensive platform with interactive 
                tools, expert-verified guides, and a thriving community of immigrants supporting 
                each other. Today, we're proud to serve immigrants from over 100 countries as they 
                build new lives in North America.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center h-full">
                <CardContent className="p-6">
                  <value.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.background}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Recognition & Awards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Best Immigration Resource 2024</h3>
                <p className="text-gray-600">Canadian Immigration Awards</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Target className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Social Impact Startup</h3>
                <p className="text-gray-600">TechStars Social Impact Program</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Community Choice Award</h3>
                <p className="text-gray-600">Immigration Support Networks</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you're an immigrant seeking support or someone who wants to help others, 
            there's a place for you in our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/community">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
                Join Our Community
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-700">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
