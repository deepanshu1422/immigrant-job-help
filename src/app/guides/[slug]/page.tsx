import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Clock, 
  Eye, 
  Calendar, 
  User, 
  ArrowLeft, 
  Share2, 
  Bookmark,
  ChevronRight
} from 'lucide-react';
import { formatDate } from '@/lib/utils';
import connectDB from '@/lib/mongodb';
import Guide from '@/models/Guide';

interface GuidePageProps {
  params: { slug: string };
}

async function getGuide(slug: string) {
  try {
    await connectDB();
    const guide = await Guide.findOne({ 
      slug, 
      isPublished: true 
    }).lean();
    
    if (guide) {
      // Increment view count
      await Guide.findByIdAndUpdate(guide._id, { $inc: { views: 1 } });
    }
    
    return guide ? JSON.parse(JSON.stringify(guide)) : null;
  } catch (error) {
    console.error('Error fetching guide:', error);
    return null;
  }
}

async function getRelatedGuides(category: string, currentId: string) {
  try {
    await connectDB();
    const guides = await Guide.find({
      category,
      _id: { $ne: currentId },
      isPublished: true
    })
    .select('-content')
    .limit(3)
    .sort({ createdAt: -1 })
    .lean();
    
    return guides ? JSON.parse(JSON.stringify(guides)) : [];
  } catch (error) {
    console.error('Error fetching related guides:', error);
    return [];
  }
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const guide = await getGuide(params.slug);
  
  if (!guide) {
    return {
      title: 'Guide Not Found',
    };
  }

  return {
    title: `${guide.title} | ImmigrantJobHelp`,
    description: guide.description,
    keywords: guide.tags.join(', '),
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: 'article',
      authors: [guide.author],
      tags: guide.tags,
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = await getGuide(params.slug);
  
  if (!guide) {
    notFound();
  }

  const relatedGuides = await getRelatedGuides(guide.category, guide._id);

  const categories = {
    'visa-immigration': 'Visa & Immigration',
    'employment': 'Employment',
    'housing': 'Housing',
    'healthcare': 'Healthcare',
    'education': 'Education',
    'legal': 'Legal & Admin',
    'community': 'Community',
    'mental-health': 'Mental Health',
    'language': 'Language',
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/guides" className="hover:text-blue-600">Guides</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href={`/guides?category=${guide.category}`} className="hover:text-blue-600">
              {categories[guide.category as keyof typeof categories] || guide.category}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-gray-900 truncate">{guide.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="bg-white">
              <CardContent className="p-8">
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <Link href="/guides">
                      <Button variant="ghost" className="mb-4">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Guides
                      </Button>
                    </Link>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Share2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Bookmark className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <Badge className={getCategoryColor(guide.category)}>
                      {categories[guide.category as keyof typeof categories] || guide.category}
                    </Badge>
                    <Badge variant="outline">{guide.country}</Badge>
                  </div>
                  
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    {guide.title}
                  </h1>
                  
                  <p className="text-xl text-gray-600 mb-6">
                    {guide.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {guide.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(guide.createdAt)}
                    </div>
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

                {/* Tags */}
                {guide.tags.length > 0 && (
                  <div className="mb-8">
                    <div className="flex flex-wrap gap-2">
                      {guide.tags.map((tag: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Content */}
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline"
                  dangerouslySetInnerHTML={{ __html: guide.content }}
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Table of Contents would go here */}
              
              {/* Related Guides */}
              {relatedGuides.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Related Guides</h3>
                    <div className="space-y-4">
                      {relatedGuides.map((relatedGuide: any) => (
                        <div key={relatedGuide._id}>
                          <Link 
                            href={`/guides/${relatedGuide.slug}`}
                            className="block hover:text-blue-600"
                          >
                            <h4 className="font-medium text-sm leading-tight mb-1">
                              {relatedGuide.title}
                            </h4>
                            <p className="text-xs text-gray-600 line-clamp-2">
                              {relatedGuide.description}
                            </p>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Help Box */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">
                    Need Personal Help?
                  </h3>
                  <p className="text-sm text-blue-800 mb-4">
                    Get one-on-one support from our immigration experts.
                  </p>
                  <Link href="/services">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      Book Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
