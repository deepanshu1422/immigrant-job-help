'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileCheck, 
  ArrowRight, 
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Info,
  Clock,
  DollarSign,
  GraduationCap,
  Users,
  Briefcase
} from 'lucide-react';

interface Question {
  id: string;
  question: string;
  type: 'single' | 'multiple' | 'boolean';
  options: string[];
  required: boolean;
}

interface VisaCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  processingTime: string;
  cost: string;
  requirements: string[];
  nextSteps: string[];
  eligibilityScore: number;
  icon: React.ComponentType<any>;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const questions: Question[] = [
  {
    id: 'purpose',
    question: 'What is your primary purpose for coming to Canada/US?',
    type: 'single',
    options: ['Work', 'Study', 'Visit/Tourism', 'Join Family', 'Business/Investment', 'Refugee/Asylum'],
    required: true
  },
  {
    id: 'education',
    question: 'What is your highest level of education?',
    type: 'single',
    options: ['High School', 'College Diploma', 'Bachelor\'s Degree', 'Master\'s Degree', 'Doctorate/PhD', 'Trade Certificate'],
    required: true
  },
  {
    id: 'experience',
    question: 'How many years of skilled work experience do you have?',
    type: 'single',
    options: ['Less than 1 year', '1-2 years', '3-4 years', '5-6 years', '7+ years'],
    required: true
  },
  {
    id: 'language',
    question: 'What are your English/French language skills?',
    type: 'single',
    options: ['Native/Fluent', 'Advanced', 'Intermediate', 'Basic', 'Beginner'],
    required: true
  },
  {
    id: 'age',
    question: 'What is your age range?',
    type: 'single',
    options: ['18-29', '30-35', '36-40', '41-45', '46+'],
    required: true
  },
  {
    id: 'funds',
    question: 'Do you have sufficient funds for your immigration journey?',
    type: 'single',
    options: ['Yes, well above requirements', 'Yes, meet minimum requirements', 'Close to requirements', 'Need more savings'],
    required: true
  },
  {
    id: 'family',
    question: 'Do you have family in Canada/US?',
    type: 'boolean',
    options: ['Yes', 'No'],
    required: true
  },
  {
    id: 'job_offer',
    question: 'Do you have a job offer?',
    type: 'boolean',
    options: ['Yes', 'No'],
    required: true
  }
];

const visaCategories: VisaCategory[] = [
  {
    id: 'express_entry',
    name: 'Express Entry (Canada)',
    shortName: 'Express Entry',
    description: 'Federal skilled worker program for permanent residence in Canada',
    processingTime: '6-8 months',
    cost: '$1,325 CAD',
    requirements: ['Language proficiency', 'Educational credentials', 'Work experience', 'Funds proof'],
    nextSteps: ['Take language test', 'Get educational credential assessment', 'Create Express Entry profile', 'Submit application'],
    eligibilityScore: 0,
    icon: Briefcase,
    difficulty: 'Medium'
  },
  {
    id: 'study_permit',
    name: 'Study Permit (Canada)',
    shortName: 'Study Permit',
    description: 'Temporary residence permit for international students',
    processingTime: '4-12 weeks',
    cost: '$150 CAD',
    requirements: ['Letter of acceptance', 'Proof of funds', 'Language proficiency', 'Medical exam'],
    nextSteps: ['Apply to Canadian institutions', 'Gather financial documents', 'Submit application', 'Attend visa interview'],
    eligibilityScore: 0,
    icon: GraduationCap,
    difficulty: 'Easy'
  },
  {
    id: 'visitor_visa',
    name: 'Visitor Visa',
    shortName: 'Visitor',
    description: 'Temporary visa for tourism or business visits',
    processingTime: '2-4 weeks',
    cost: '$100 CAD',
    requirements: ['Valid passport', 'Proof of funds', 'Travel itinerary', 'Ties to home country'],
    nextSteps: ['Prepare travel documents', 'Show financial support', 'Submit online application', 'Attend interview if required'],
    eligibilityScore: 0,
    icon: Users,
    difficulty: 'Easy'
  },
  {
    id: 'family_sponsorship',
    name: 'Family Sponsorship',
    shortName: 'Family',
    description: 'Sponsorship by Canadian citizen or permanent resident family member',
    processingTime: '12-24 months',
    cost: '$1,080 CAD',
    requirements: ['Eligible sponsor', 'Relationship proof', 'Financial support', 'Background checks'],
    nextSteps: ['Confirm sponsor eligibility', 'Gather relationship documents', 'Submit sponsorship application', 'Complete medical exams'],
    eligibilityScore: 0,
    icon: Users,
    difficulty: 'Medium'
  },
  {
    id: 'h1b_visa',
    name: 'H-1B Work Visa (US)',
    shortName: 'H-1B',
    description: 'US work visa for specialized occupations',
    processingTime: '3-6 months',
    cost: '$2,000+ USD',
    requirements: ['Bachelor\'s degree', 'Job offer', 'Employer sponsorship', 'Specialty occupation'],
    nextSteps: ['Find sponsoring employer', 'Prepare degree equivalency', 'File H-1B petition', 'Attend visa interview'],
    eligibilityScore: 0,
    icon: Briefcase,
    difficulty: 'Hard'
  },
  {
    id: 'f1_visa',
    name: 'F-1 Student Visa (US)',
    shortName: 'F-1',
    description: 'US student visa for academic programs',
    processingTime: '2-8 weeks',
    cost: '$350 USD',
    requirements: ['I-20 form', 'School acceptance', 'Financial proof', 'Academic records'],
    nextSteps: ['Get accepted to US school', 'Pay SEVIS fee', 'Schedule visa interview', 'Prepare for interview'],
    eligibilityScore: 0,
    icon: GraduationCap,
    difficulty: 'Medium'
  }
];

export default function VisaCheckerPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<VisaCategory[] | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateEligibility = () => {
    const scoredCategories = visaCategories.map(category => {
      let score = 0;
      
      // Purpose scoring
      if (answers.purpose === 'Work' && (category.id === 'express_entry' || category.id === 'h1b_visa')) score += 30;
      if (answers.purpose === 'Study' && (category.id === 'study_permit' || category.id === 'f1_visa')) score += 35;
      if (answers.purpose === 'Visit/Tourism' && category.id === 'visitor_visa') score += 40;
      if (answers.purpose === 'Join Family' && category.id === 'family_sponsorship') score += 35;
      
      // Education scoring
      const educationPoints = {
        'Doctorate/PhD': 25,
        'Master\'s Degree': 23,
        'Bachelor\'s Degree': 21,
        'College Diploma': 15,
        'Trade Certificate': 13,
        'High School': 5
      };
      score += educationPoints[answers.education as keyof typeof educationPoints] || 0;
      
      // Experience scoring
      const experiencePoints = {
        '7+ years': 15,
        '5-6 years': 13,
        '3-4 years': 11,
        '1-2 years': 9,
        'Less than 1 year': 0
      };
      score += experiencePoints[answers.experience as keyof typeof experiencePoints] || 0;
      
      // Language scoring
      const languagePoints = {
        'Native/Fluent': 20,
        'Advanced': 16,
        'Intermediate': 10,
        'Basic': 4,
        'Beginner': 0
      };
      score += languagePoints[answers.language as keyof typeof languagePoints] || 0;
      
      // Age scoring
      const agePoints = {
        '18-29': 12,
        '30-35': 11,
        '36-40': 9,
        '41-45': 6,
        '46+': 0
      };
      score += agePoints[answers.age as keyof typeof agePoints] || 0;
      
      // Funds scoring
      const fundsPoints = {
        'Yes, well above requirements': 10,
        'Yes, meet minimum requirements': 8,
        'Close to requirements': 5,
        'Need more savings': 0
      };
      score += fundsPoints[answers.funds as keyof typeof fundsPoints] || 0;
      
      // Family/Job offer bonuses
      if (answers.family === 'Yes' && category.id === 'family_sponsorship') score += 20;
      if (answers.job_offer === 'Yes' && (category.id === 'express_entry' || category.id === 'h1b_visa')) score += 15;
      
      return { ...category, eligibilityScore: Math.min(score, 100) };
    });
    
    return scoredCategories.sort((a, b) => b.eligibilityScore - a.eligibilityScore);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      const calculatedResults = calculateEligibility();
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

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-success-600 bg-success-100';
    if (score >= 50) return 'text-warning-600 bg-warning-100';
    return 'text-error-600 bg-error-100';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-success-800 bg-success-100';
      case 'Medium': return 'text-warning-800 bg-warning-100';
      case 'Hard': return 'text-error-800 bg-error-100';
      default: return 'text-neutral-800 bg-neutral-100';
    }
  };

  if (isCompleted && results) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Results Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <CheckCircle className="h-12 w-12 text-success-600 mr-3" />
              <h1 className="text-3xl font-bold text-text-primary">Your Visa Eligibility Results</h1>
            </div>
            <p className="text-lg text-text-tertiary max-w-2xl mx-auto">
              Based on your responses, here are the visa categories you're most eligible for, ranked by compatibility.
            </p>
          </div>

          {/* Results Grid */}
          <div className="grid gap-6 mb-8">
            {results.map((visa, index) => (
              <Card key={visa.id} className="border-l-4 border-l-primary-500 hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center">
                      <visa.icon className="h-8 w-8 text-primary-600 mr-3" />
                      <div>
                        <CardTitle className="text-xl">{visa.name}</CardTitle>
                        <CardDescription className="mt-1">{visa.description}</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`text-lg font-bold ${getScoreColor(visa.eligibilityScore)}`}>
                        {visa.eligibilityScore}%
                      </Badge>
                      {index === 0 && visa.eligibilityScore >= 70 && (
                        <Badge className="ml-2 bg-primary-100 text-primary-800">Best Match</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-text-muted mr-2" />
                      <span className="text-sm text-text-tertiary">{visa.processingTime}</span>
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-text-muted mr-2" />
                      <span className="text-sm text-text-tertiary">{visa.cost}</span>
                    </div>
                    <div className="flex items-center">
                      <Badge className={getDifficultyColor(visa.difficulty)}>
                        {visa.difficulty}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-text-primary mb-2">Requirements</h4>
                      <ul className="space-y-1">
                        {visa.requirements.map((req, idx) => (
                          <li key={idx} className="text-sm text-text-tertiary flex items-center">
                            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary mb-2">Next Steps</h4>
                      <ol className="space-y-1">
                        {visa.nextSteps.map((step, idx) => (
                          <li key={idx} className="text-sm text-text-tertiary flex items-start">
                            <span className="bg-accent-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                              {idx + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  
                  {visa.eligibilityScore >= 70 && (
                    <div className="mt-4 p-3 bg-success-50 rounded-lg border border-success-200">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-success-600 mr-2" />
                        <span className="text-sm text-success-800 font-medium">
                          Strong eligibility - Consider starting the application process
                        </span>
                      </div>
                    </div>
                  )}
                  
                  {visa.eligibilityScore < 50 && (
                    <div className="mt-4 p-3 bg-warning-50 rounded-lg border border-warning-200">
                      <div className="flex items-center">
                        <AlertCircle className="h-4 w-4 text-warning-600 mr-2" />
                        <span className="text-sm text-warning-800">
                          Consider improving qualifications before applying
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Information */}
          <Card className="bg-primary-50 border-primary-200">
            <CardContent className="p-6">
              <div className="flex items-start">
                <Info className="h-6 w-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-primary-800 mb-2">Important Notes</h3>
                  <ul className="text-sm text-primary-700 space-y-1">
                    <li>• This assessment provides general guidance only - consult with an immigration lawyer for personalized advice</li>
                    <li>• Immigration requirements and processes change frequently - verify current information on official government websites</li>
                    <li>• Processing times and costs may vary based on your specific situation and country of residence</li>
                    <li>• Multiple applications may be possible depending on your circumstances</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-center mt-8 space-x-4">
            <Button variant="outline" onClick={restart}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Take Assessment Again
            </Button>
            <Button>
              Book Consultation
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
            <FileCheck className="h-10 w-10 text-primary-600 mr-3" />
            <h1 className="text-3xl font-bold text-text-primary">Visa Eligibility Checker</h1>
          </div>
          <p className="text-lg text-text-tertiary">
            Answer a few questions to discover which visa categories you might be eligible for
          </p>
        </div>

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
            {currentQuestion.required && (
              <Badge variant="outline" className="w-fit">Required</Badge>
            )}
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(currentQuestion.id, option)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    answers[currentQuestion.id] === option
                      ? 'border-primary-500 bg-primary-50 text-primary-800'
                      : 'border-neutral-200 hover:border-primary-300 hover:bg-primary-25'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                      answers[currentQuestion.id] === option
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-neutral-300'
                    }`}>
                      {answers[currentQuestion.id] === option && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                    {option}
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
      </div>
    </div>
  );
}
