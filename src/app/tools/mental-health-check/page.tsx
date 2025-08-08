'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Info,
  Phone,
  MessageCircle,
  Shield,
  BookOpen,
  Users,
  Activity,
  Brain,
  Smile,
  Frown,
  Meh,
  ExternalLink
} from 'lucide-react';

interface Question {
  id: string;
  question: string;
  category: 'stress' | 'anxiety' | 'social' | 'adaptation' | 'support';
  options: {
    value: number;
    label: string;
    description?: string;
  }[];
}

interface Resource {
  title: string;
  description: string;
  type: 'hotline' | 'website' | 'app' | 'service' | 'book';
  url?: string;
  phone?: string;
  free: boolean;
  language: string[];
  icon: React.ComponentType<any>;
}

const questions: Question[] = [
  {
    id: 'stress_level',
    question: 'How would you rate your overall stress level related to immigration?',
    category: 'stress',
    options: [
      { value: 1, label: 'Very Low', description: 'I feel calm and in control' },
      { value: 2, label: 'Low', description: 'Minor stress, manageable' },
      { value: 3, label: 'Moderate', description: 'Noticeable stress but coping' },
      { value: 4, label: 'High', description: 'Significant stress affecting daily life' },
      { value: 5, label: 'Very High', description: 'Overwhelming stress, hard to cope' }
    ]
  },
  {
    id: 'sleep_quality',
    question: 'How has your sleep been affected by immigration concerns?',
    category: 'stress',
    options: [
      { value: 1, label: 'No Impact', description: 'Sleeping normally' },
      { value: 2, label: 'Slight Impact', description: 'Occasionally take longer to fall asleep' },
      { value: 3, label: 'Moderate Impact', description: 'Often have trouble sleeping' },
      { value: 4, label: 'Significant Impact', description: 'Frequently wake up during the night' },
      { value: 5, label: 'Severe Impact', description: 'Major sleep disturbances most nights' }
    ]
  },
  {
    id: 'worry_frequency',
    question: 'How often do you worry about your immigration process or future?',
    category: 'anxiety',
    options: [
      { value: 1, label: 'Rarely', description: 'Less than once a week' },
      { value: 2, label: 'Sometimes', description: 'A few times a week' },
      { value: 3, label: 'Often', description: 'Most days' },
      { value: 4, label: 'Very Often', description: 'Daily, multiple times' },
      { value: 5, label: 'Constantly', description: 'Almost all the time' }
    ]
  },
  {
    id: 'concentration',
    question: 'How is your ability to concentrate on work or daily tasks?',
    category: 'anxiety',
    options: [
      { value: 1, label: 'No Issues', description: 'Concentrating normally' },
      { value: 2, label: 'Slight Difficulty', description: 'Minor distractions occasionally' },
      { value: 3, label: 'Moderate Difficulty', description: 'Noticeable impact on focus' },
      { value: 4, label: 'Significant Difficulty', description: 'Hard to stay focused on tasks' },
      { value: 5, label: 'Very Difficult', description: 'Unable to concentrate for long periods' }
    ]
  },
  {
    id: 'social_connection',
    question: 'How connected do you feel to your community or social network?',
    category: 'social',
    options: [
      { value: 5, label: 'Very Connected', description: 'Strong support network' },
      { value: 4, label: 'Connected', description: 'Good relationships and support' },
      { value: 3, label: 'Somewhat Connected', description: 'Some support but could be better' },
      { value: 2, label: 'Isolated', description: 'Limited social connections' },
      { value: 1, label: 'Very Isolated', description: 'Feel alone and disconnected' }
    ]
  },
  {
    id: 'cultural_adaptation',
    question: 'How comfortable do you feel adapting to the new culture?',
    category: 'adaptation',
    options: [
      { value: 5, label: 'Very Comfortable', description: 'Embracing the new culture easily' },
      { value: 4, label: 'Comfortable', description: 'Adapting well overall' },
      { value: 3, label: 'Neutral', description: 'Some challenges but managing' },
      { value: 2, label: 'Uncomfortable', description: 'Struggling with cultural differences' },
      { value: 1, label: 'Very Uncomfortable', description: 'Finding it very difficult to adapt' }
    ]
  },
  {
    id: 'future_optimism',
    question: 'How optimistic do you feel about your future in the new country?',
    category: 'adaptation',
    options: [
      { value: 5, label: 'Very Optimistic', description: 'Excited and confident about the future' },
      { value: 4, label: 'Optimistic', description: 'Generally positive outlook' },
      { value: 3, label: 'Neutral', description: 'Uncertain but hopeful' },
      { value: 2, label: 'Pessimistic', description: 'Worried about the future' },
      { value: 1, label: 'Very Pessimistic', description: 'Feeling hopeless about prospects' }
    ]
  },
  {
    id: 'support_access',
    question: 'How easy is it for you to access mental health support if needed?',
    category: 'support',
    options: [
      { value: 5, label: 'Very Easy', description: 'Multiple accessible options available' },
      { value: 4, label: 'Easy', description: 'Some good options available' },
      { value: 3, label: 'Moderate', description: 'Limited but manageable options' },
      { value: 2, label: 'Difficult', description: 'Few accessible options' },
      { value: 1, label: 'Very Difficult', description: 'No accessible support available' }
    ]
  }
];

const resources: Resource[] = [
  {
    title: 'Crisis Services Canada',
    description: '24/7 crisis support and suicide prevention services',
    type: 'hotline',
    phone: '1-833-456-4566',
    url: 'https://www.crisisservicescanada.ca',
    free: true,
    language: ['English', 'French'],
    icon: Phone
  },
  {
    title: 'BetterHelp Online Therapy',
    description: 'Professional online counseling with licensed therapists',
    type: 'website',
    url: 'https://www.betterhelp.com',
    free: false,
    language: ['English', 'Spanish', 'Chinese'],
    icon: MessageCircle
  },
  {
    title: 'Headspace: Meditation & Sleep',
    description: 'Guided meditation and mindfulness exercises for stress reduction',
    type: 'app',
    url: 'https://www.headspace.com',
    free: false,
    language: ['English', 'Spanish', 'French', 'German'],
    icon: Brain
  },
  {
    title: 'CAMH Mental Health Resources',
    description: 'Comprehensive mental health information and self-help tools',
    type: 'website',
    url: 'https://www.camh.ca',
    free: true,
    language: ['English', 'French'],
    icon: BookOpen
  },
  {
    title: 'Immigrant Services Association',
    description: 'Settlement services including mental health support for immigrants',
    type: 'service',
    url: 'https://www.isaofns.ca',
    free: true,
    language: ['English', 'Arabic', 'French'],
    icon: Users
  },
  {
    title: 'Calm: Sleep & Meditation',
    description: 'Sleep stories, meditation, and relaxation techniques',
    type: 'app',
    url: 'https://www.calm.com',
    free: false,
    language: ['English', 'Spanish', 'French'],
    icon: Heart
  },
  {
    title: 'Mind Beacon',
    description: 'Free online cognitive behavioral therapy program',
    type: 'website',
    url: 'https://www.mindbeacon.com',
    free: true,
    language: ['English', 'French'],
    icon: Activity
  },
  {
    title: 'Wellness Together Canada',
    description: 'Free mental health and substance use support',
    type: 'website',
    url: 'https://www.wellnesstogether.ca',
    free: true,
    language: ['English', 'French'],
    icon: Shield
  }
];

export default function MentalHealthCheckPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [results, setResults] = useState<any>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAnswer = (questionId: string, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateResults = () => {
    const categoryScores = {
      stress: 0,
      anxiety: 0,
      social: 0,
      adaptation: 0,
      support: 0
    };

    const categoryCounts = {
      stress: 0,
      anxiety: 0,
      social: 0,
      adaptation: 0,
      support: 0
    };

    // Calculate category averages
    questions.forEach(question => {
      if (answers[question.id] !== undefined) {
        categoryScores[question.category] += answers[question.id];
        categoryCounts[question.category]++;
      }
    });

    Object.keys(categoryScores).forEach(category => {
      if (categoryCounts[category as keyof typeof categoryCounts] > 0) {
        categoryScores[category as keyof typeof categoryScores] = 
          categoryScores[category as keyof typeof categoryScores] / categoryCounts[category as keyof typeof categoryCounts];
      }
    });

    // Calculate overall wellness score (1-5 scale, higher is better)
    const stressScore = 6 - categoryScores.stress; // Invert stress (lower stress = better)
    const anxietyScore = 6 - categoryScores.anxiety; // Invert anxiety (lower anxiety = better)
    const socialScore = categoryScores.social; // Higher social connection = better
    const adaptationScore = categoryScores.adaptation; // Higher adaptation = better
    const supportScore = categoryScores.support; // Higher support = better

    const overallScore = (stressScore + anxietyScore + socialScore + adaptationScore + supportScore) / 5;

    // Determine wellness level
    let wellnessLevel: 'excellent' | 'good' | 'moderate' | 'concerning' | 'critical';
    let recommendation: string;
    let priority: 'low' | 'medium' | 'high' | 'urgent';

    if (overallScore >= 4.5) {
      wellnessLevel = 'excellent';
      recommendation = 'You\'re doing great! Continue with your current self-care practices.';
      priority = 'low';
    } else if (overallScore >= 3.5) {
      wellnessLevel = 'good';
      recommendation = 'You\'re managing well. Consider some preventive wellness activities.';
      priority = 'low';
    } else if (overallScore >= 2.5) {
      wellnessLevel = 'moderate';
      recommendation = 'Some areas need attention. Consider reaching out for support.';
      priority = 'medium';
    } else if (overallScore >= 1.5) {
      wellnessLevel = 'concerning';
      recommendation = 'Multiple areas of concern. Professional support is recommended.';
      priority = 'high';
    } else {
      wellnessLevel = 'critical';
      recommendation = 'Immediate support needed. Please reach out to mental health services.';
      priority = 'urgent';
    }

    return {
      overallScore,
      categoryScores,
      wellnessLevel,
      recommendation,
      priority,
      recommendedResources: getRecommendedResources(wellnessLevel, categoryScores)
    };
  };

  const getRecommendedResources = (level: string, scores: any) => {
    let recommended = [];
    
    if (level === 'critical' || level === 'concerning') {
      recommended.push(...resources.filter(r => r.type === 'hotline' || r.type === 'service'));
    }
    
    if (scores.stress >= 3 || scores.anxiety >= 3) {
      recommended.push(...resources.filter(r => r.type === 'app' && (r.title.includes('Calm') || r.title.includes('Headspace'))));
    }
    
    if (scores.social <= 2) {
      recommended.push(...resources.filter(r => r.type === 'service'));
    }
    
    // Always include general mental health resources
    recommended.push(...resources.filter(r => r.type === 'website' && r.free));
    
    // Remove duplicates
    return recommended.filter((resource, index, self) => 
      index === self.findIndex(r => r.title === resource.title)
    ).slice(0, 6);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const calculatedResults = calculateResults();
      setResults(calculatedResults);
      setIsCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const restart = () => {
    setCurrentStep(0);
    setAnswers({});
    setResults(null);
    setIsCompleted(false);
  };

  const getWellnessIcon = (level: string) => {
    switch (level) {
      case 'excellent': case 'good': return <Smile className="h-8 w-8 text-success-600" />;
      case 'moderate': return <Meh className="h-8 w-8 text-warning-600" />;
      case 'concerning': case 'critical': return <Frown className="h-8 w-8 text-error-600" />;
      default: return <Heart className="h-8 w-8 text-neutral-600" />;
    }
  };

  const getWellnessColor = (level: string) => {
    switch (level) {
      case 'excellent': return 'border-success-300 bg-success-50';
      case 'good': return 'border-success-300 bg-success-25';
      case 'moderate': return 'border-warning-300 bg-warning-50';
      case 'concerning': return 'border-error-300 bg-error-50';
      case 'critical': return 'border-error-500 bg-error-100';
      default: return 'border-neutral-300 bg-neutral-50';
    }
  };

  if (isCompleted && results) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Results Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              {getWellnessIcon(results.wellnessLevel)}
              <h1 className="text-3xl font-bold text-text-primary ml-3">Your Mental Health Assessment</h1>
            </div>
            <p className="text-lg text-text-tertiary max-w-2xl mx-auto">
              Based on your responses, here's your personalized mental wellness report and recommendations.
            </p>
          </div>

          {/* Overall Wellness Score */}
          <Card className={`mb-8 border-2 ${getWellnessColor(results.wellnessLevel)}`}>
            <CardContent className="p-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-4">
                  {getWellnessIcon(results.wellnessLevel)}
                  <div className="ml-4">
                    <h2 className="text-2xl font-bold text-text-primary capitalize">
                      {results.wellnessLevel} Wellness Level
                    </h2>
                    <div className="text-sm text-text-muted">
                      Overall Score: {(results.overallScore * 20).toFixed(0)}/100
                    </div>
                  </div>
                </div>
                <p className="text-lg text-text-tertiary max-w-2xl mx-auto">
                  {results.recommendation}
                </p>
                
                {results.priority === 'urgent' && (
                  <div className="mt-6 p-4 bg-error-100 border border-error-300 rounded-lg">
                    <div className="flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-error-600 mr-2" />
                      <span className="font-semibold text-error-800">
                        Consider reaching out for immediate support
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Category Breakdown */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Detailed Assessment</CardTitle>
              <CardDescription>
                Breakdown of different wellness areas (lower scores in stress/anxiety are better)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(results.categoryScores).map(([category, score]) => {
                  const isInverted = category === 'stress' || category === 'anxiety';
                  const displayScore = isInverted ? 6 - (score as number) : (score as number);
                  const percentage = (displayScore / 5) * 100;
                  
                  let colorClass = 'bg-success-500';
                  if (percentage < 40) colorClass = 'bg-error-500';
                  else if (percentage < 70) colorClass = 'bg-warning-500';
                  
                  return (
                    <div key={category} className="p-4 border border-neutral-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-text-primary capitalize">
                          {category === 'social' ? 'Social Connection' : category}
                        </h4>
                        <span className="text-sm text-text-muted">
                          {percentage.toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-neutral-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${colorClass}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <p className="text-xs text-text-muted mt-1">
                        {isInverted 
                          ? (percentage >= 70 ? 'Low impact' : percentage >= 40 ? 'Moderate impact' : 'High impact')
                          : (percentage >= 70 ? 'Strong' : percentage >= 40 ? 'Moderate' : 'Needs attention')
                        }
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recommended Resources */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Recommended Resources</CardTitle>
              <CardDescription>
                Personalized mental health resources based on your assessment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.recommendedResources.map((resource: any, index: number) => (
                  <div key={index} className="p-4 border border-neutral-200 rounded-lg hover:border-primary-300 transition-colors">
                    <div className="flex items-start">
                      <resource.icon className="h-6 w-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-text-primary">{resource.title}</h4>
                          <div className="flex items-center space-x-2">
                            {resource.free && (
                              <Badge className="bg-success-100 text-success-800 text-xs">Free</Badge>
                            )}
                            <Badge variant="outline" className="text-xs">
                              {resource.type}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-sm text-text-tertiary mb-2">{resource.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-text-muted">
                            Languages: {resource.language.join(', ')}
                          </span>
                          {(resource.url || resource.phone) && (
                            <Button size="sm" variant="outline" asChild>
                              <a 
                                href={resource.url || `tel:${resource.phone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center"
                              >
                                {resource.phone ? (
                                  <>
                                    <Phone className="h-3 w-3 mr-1" />
                                    Call
                                  </>
                                ) : (
                                  <>
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    Visit
                                  </>
                                )}
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Crisis Resources */}
          {(results.priority === 'urgent' || results.priority === 'high') && (
            <Card className="mb-8 border-error-300 bg-error-50">
              <CardHeader>
                <div className="flex items-center">
                  <AlertTriangle className="h-6 w-6 text-error-600 mr-2" />
                  <CardTitle className="text-error-800">Crisis Support</CardTitle>
                </div>
                <CardDescription className="text-error-700">
                  If you're in crisis or need immediate support, please reach out:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white border border-error-200 rounded">
                    <div>
                      <h4 className="font-semibold text-error-800">Crisis Services Canada</h4>
                      <p className="text-sm text-error-600">24/7 crisis support and suicide prevention</p>
                    </div>
                    <Button asChild className="bg-error-600 hover:bg-error-700">
                      <a href="tel:1-833-456-4566">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </a>
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-white border border-error-200 rounded">
                    <div>
                      <h4 className="font-semibold text-error-800">Emergency Services</h4>
                      <p className="text-sm text-error-600">If you're in immediate danger</p>
                    </div>
                    <Button asChild className="bg-error-600 hover:bg-error-700">
                      <a href="tel:911">
                        <Phone className="h-4 w-4 mr-2" />
                        911
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Privacy Notice */}
          <Card className="mb-8 bg-primary-50 border-primary-200">
            <CardContent className="p-6">
              <div className="flex items-start">
                <Shield className="h-6 w-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary-800 mb-2">Privacy & Confidentiality</h3>
                  <p className="text-sm text-primary-700 mb-2">
                    Your responses are completely confidential and are not stored or shared with anyone. 
                    This assessment is for informational purposes only and is not a substitute for professional mental health diagnosis or treatment.
                  </p>
                  <p className="text-sm text-primary-700">
                    If you're experiencing mental health concerns, we encourage you to speak with a healthcare professional.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={restart}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Take Assessment Again
            </Button>
            <Button>
              Find Professional Support
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-10 w-10 text-primary-600 mr-3" />
            <h1 className="text-3xl font-bold text-text-primary">Mental Health Assessment</h1>
          </div>
          <p className="text-lg text-text-tertiary">
            A confidential assessment to evaluate your mental wellness during your immigration journey
          </p>
        </div>

        {/* Privacy Notice */}
        <Card className="mb-6 border-primary-200 bg-primary-50">
          <CardContent className="p-4">
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-primary-600 mr-2" />
              <span className="text-sm text-primary-800 font-medium">
                100% Private & Confidential - Your responses are not stored or shared
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-text-muted mb-2">
            <span>Question {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <Card className="border-2 border-primary-200">
          <CardHeader>
            <CardTitle className="text-xl">{currentQuestion.question}</CardTitle>
            <CardDescription>
              Select the option that best describes your current situation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(currentQuestion.id, option.value)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    answers[currentQuestion.id] === option.value
                      ? 'border-primary-500 bg-primary-50 text-primary-800'
                      : 'border-neutral-200 hover:border-primary-300 hover:bg-primary-25'
                  }`}
                >
                  <div className="flex items-start">
                    <div className={`w-5 h-5 rounded-full border-2 mr-3 mt-0.5 flex-shrink-0 ${
                      answers[currentQuestion.id] === option.value
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-neutral-300'
                    }`}>
                      {answers[currentQuestion.id] === option.value && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                    <div>
                      <div className="font-medium">{option.label}</div>
                      {option.description && (
                        <div className="text-sm text-text-muted mt-1">{option.description}</div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>
          
          <Button 
            onClick={handleNext}
            disabled={!answers[currentQuestion.id]}
          >
            {currentStep === questions.length - 1 ? 'See Results' : 'Next'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>

        {/* Disclaimer */}
        <Card className="mt-8 bg-neutral-50 border-neutral-200">
          <CardContent className="p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-neutral-600 mr-2 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-neutral-700">
                This assessment is for informational purposes only and is not a substitute for professional 
                mental health diagnosis, treatment, or advice. If you're experiencing a mental health crisis, 
                please contact emergency services or a mental health crisis line immediately.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
