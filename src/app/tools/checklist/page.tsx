'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  CheckCircle2,
  Circle,
  Calendar,
  Clock,
  MapPin,
  FileText,
  AlertTriangle,
  Settings,
  Download,
  Share2,
  RotateCcw,
  Filter,
  CheckSquare
} from 'lucide-react';

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: 'documents' | 'legal' | 'housing' | 'finance' | 'health' | 'education' | 'employment';
  priority: 'high' | 'medium' | 'low';
  timeframe: 'immediate' | 'first_month' | 'first_three_months' | 'ongoing';
  estimatedTime: string;
  dependencies?: string[];
  visaTypes: string[];
  destinations: string[];
  completed: boolean;
}

interface UserProfile {
  destination: string;
  visaType: string;
  familySize: string;
  hasChildren: boolean;
  isStudent: boolean;
  isWorking: boolean;
  timeline: string;
}

const checklistData: ChecklistItem[] = [
  // Documents Category
  {
    id: 'passport',
    title: 'Valid Passport',
    description: 'Ensure your passport is valid for at least 6 months beyond your planned stay',
    category: 'documents',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '2-6 weeks',
    visaTypes: ['all'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  {
    id: 'visa_application',
    title: 'Submit Visa Application',
    description: 'Complete and submit your visa application with all required documents',
    category: 'legal',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '2-4 hours',
    dependencies: ['passport'],
    visaTypes: ['work', 'study', 'family'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  {
    id: 'medical_exam',
    title: 'Medical Examination',
    description: 'Schedule and complete required medical examinations',
    category: 'health',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '1 day',
    visaTypes: ['work', 'family', 'permanent'],
    destinations: ['canada', 'usa'],
    completed: false
  },
  {
    id: 'police_clearance',
    title: 'Police Clearance Certificate',
    description: 'Obtain police clearance certificates from all countries you\'ve lived in',
    category: 'documents',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '2-8 weeks',
    visaTypes: ['work', 'family', 'permanent'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  {
    id: 'language_test',
    title: 'Language Proficiency Test',
    description: 'Take IELTS, TEF, or other approved language tests',
    category: 'education',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '4 hours + results',
    visaTypes: ['work', 'study', 'permanent'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  
  // Financial Category
  {
    id: 'bank_statements',
    title: 'Bank Statements',
    description: 'Gather 6 months of bank statements showing sufficient funds',
    category: 'finance',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '1 hour',
    visaTypes: ['all'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  {
    id: 'proof_of_funds',
    title: 'Proof of Funds',
    description: 'Prepare certified proof of funds meeting minimum requirements',
    category: 'finance',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '2-3 days',
    visaTypes: ['work', 'study', 'family'],
    destinations: ['canada', 'usa'],
    completed: false
  },
  {
    id: 'open_bank_account',
    title: 'Open Bank Account',
    description: 'Research and open a bank account in your destination country',
    category: 'finance',
    priority: 'medium',
    timeframe: 'first_month',
    estimatedTime: '2-3 hours',
    visaTypes: ['work', 'study', 'permanent'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  
  // Housing Category
  {
    id: 'housing_research',
    title: 'Housing Research',
    description: 'Research neighborhoods and housing options in your destination city',
    category: 'housing',
    priority: 'medium',
    timeframe: 'first_month',
    estimatedTime: '10-15 hours',
    visaTypes: ['all'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  {
    id: 'temporary_accommodation',
    title: 'Book Temporary Accommodation',
    description: 'Secure temporary housing for your first few weeks',
    category: 'housing',
    priority: 'high',
    timeframe: 'first_month',
    estimatedTime: '2-3 hours',
    visaTypes: ['all'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  
  // Health Category
  {
    id: 'health_insurance',
    title: 'Health Insurance',
    description: 'Research and purchase appropriate health insurance coverage',
    category: 'health',
    priority: 'high',
    timeframe: 'first_month',
    estimatedTime: '3-4 hours',
    visaTypes: ['work', 'study', 'family'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  {
    id: 'vaccination_records',
    title: 'Vaccination Records',
    description: 'Gather vaccination records and get any required immunizations',
    category: 'health',
    priority: 'medium',
    timeframe: 'immediate',
    estimatedTime: '2-3 hours',
    visaTypes: ['study', 'work'],
    destinations: ['canada', 'usa'],
    completed: false
  },
  
  // Education Category
  {
    id: 'credential_assessment',
    title: 'Educational Credential Assessment',
    description: 'Get your foreign education credentials assessed and recognized',
    category: 'education',
    priority: 'high',
    timeframe: 'immediate',
    estimatedTime: '6-12 weeks',
    visaTypes: ['work', 'permanent'],
    destinations: ['canada', 'usa'],
    completed: false
  },
  {
    id: 'school_enrollment',
    title: 'School Enrollment (Children)',
    description: 'Research and enroll children in local schools',
    category: 'education',
    priority: 'high',
    timeframe: 'first_month',
    estimatedTime: '4-6 hours',
    visaTypes: ['family', 'work', 'permanent'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  
  // Employment Category
  {
    id: 'job_search',
    title: 'Job Search Preparation',
    description: 'Update resume, LinkedIn profile, and start networking',
    category: 'employment',
    priority: 'medium',
    timeframe: 'first_three_months',
    estimatedTime: 'Ongoing',
    visaTypes: ['work', 'permanent'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  },
  {
    id: 'professional_licensing',
    title: 'Professional Licensing',
    description: 'Research and begin process for professional licensing if required',
    category: 'employment',
    priority: 'medium',
    timeframe: 'first_three_months',
    estimatedTime: '3-12 months',
    visaTypes: ['work', 'permanent'],
    destinations: ['canada', 'usa', 'uk'],
    completed: false
  }
];

const setupQuestions = [
  {
    id: 'destination',
    question: 'Where are you planning to immigrate?',
    options: [
      { value: 'canada', label: 'Canada' },
      { value: 'usa', label: 'United States' },
      { value: 'uk', label: 'United Kingdom' }
    ]
  },
  {
    id: 'visaType',
    question: 'What type of visa/status are you applying for?',
    options: [
      { value: 'work', label: 'Work Visa' },
      { value: 'study', label: 'Study Permit' },
      { value: 'family', label: 'Family/Spouse Visa' },
      { value: 'permanent', label: 'Permanent Residence' },
      { value: 'visitor', label: 'Visitor/Tourist' }
    ]
  },
  {
    id: 'familySize',
    question: 'How many people are in your family?',
    options: [
      { value: 'single', label: 'Just me' },
      { value: 'couple', label: 'Me and my partner' },
      { value: 'family_small', label: 'Family with 1-2 children' },
      { value: 'family_large', label: 'Family with 3+ children' }
    ]
  },
  {
    id: 'timeline',
    question: 'What\'s your timeline for immigration?',
    options: [
      { value: 'immediate', label: 'Within 3 months' },
      { value: 'short_term', label: '3-6 months' },
      { value: 'medium_term', label: '6-12 months' },
      { value: 'long_term', label: 'More than 1 year' }
    ]
  }
];

export default function ChecklistPage() {
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [currentSetupStep, setCurrentSetupStep] = useState(0);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    destination: '',
    visaType: '',
    familySize: '',
    hasChildren: false,
    isStudent: false,
    isWorking: false,
    timeline: ''
  });
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<ChecklistItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [showCompleted, setShowCompleted] = useState(true);

  // Load saved data on component mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('immigration-checklist-profile');
    const savedChecklist = localStorage.getItem('immigration-checklist-items');
    
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserProfile(profile);
      setIsSetupComplete(true);
      
      if (savedChecklist) {
        const items = JSON.parse(savedChecklist);
        setChecklistItems(items);
      } else {
        generatePersonalizedChecklist(profile);
      }
    }
  }, []);

  // Filter items based on active filter
  useEffect(() => {
    let filtered = checklistItems;
    
    if (activeFilter !== 'all') {
      filtered = filtered.filter(item => item.category === activeFilter);
    }
    
    if (!showCompleted) {
      filtered = filtered.filter(item => !item.completed);
    }
    
    setFilteredItems(filtered);
  }, [checklistItems, activeFilter, showCompleted]);

  const generatePersonalizedChecklist = (profile: UserProfile) => {
    const personalizedItems = checklistData.filter(item => {
      // Filter by destination
      if (!item.destinations.includes('all') && !item.destinations.includes(profile.destination)) {
        return false;
      }
      
      // Filter by visa type
      if (!item.visaTypes.includes('all') && !item.visaTypes.includes(profile.visaType)) {
        return false;
      }
      
      // Filter by family situation
      if (item.id === 'school_enrollment' && !profile.hasChildren) {
        return false;
      }
      
      return true;
    });
    
    setChecklistItems(personalizedItems);
    localStorage.setItem('immigration-checklist-items', JSON.stringify(personalizedItems));
  };

  const handleSetupAnswer = (questionId: string, value: string) => {
    const updatedProfile = { ...userProfile, [questionId]: value };
    
    // Set derived properties
    if (questionId === 'familySize') {
      updatedProfile.hasChildren = value.includes('family');
    }
    if (questionId === 'visaType') {
      updatedProfile.isStudent = value === 'study';
      updatedProfile.isWorking = value === 'work';
    }
    
    setUserProfile(updatedProfile);
  };

  const completeSetup = () => {
    setIsSetupComplete(true);
    localStorage.setItem('immigration-checklist-profile', JSON.stringify(userProfile));
    generatePersonalizedChecklist(userProfile);
  };

  const toggleItemCompletion = (itemId: string) => {
    const updatedItems = checklistItems.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    setChecklistItems(updatedItems);
    localStorage.setItem('immigration-checklist-items', JSON.stringify(updatedItems));
  };

  const resetChecklist = () => {
    localStorage.removeItem('immigration-checklist-profile');
    localStorage.removeItem('immigration-checklist-items');
    setIsSetupComplete(false);
    setCurrentSetupStep(0);
    setUserProfile({
      destination: '',
      visaType: '',
      familySize: '',
      hasChildren: false,
      isStudent: false,
      isWorking: false,
      timeline: ''
    });
    setChecklistItems([]);
  };

  const getProgressStats = () => {
    const total = checklistItems.length;
    const completed = checklistItems.filter(item => item.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    return { total, completed, percentage };
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      documents: FileText,
      legal: Users,
      housing: MapPin,
      finance: CheckSquare,
      health: CheckCircle2,
      education: CheckSquare,
      employment: CheckSquare
    };
    return icons[category as keyof typeof icons] || CheckSquare;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-error-800 bg-error-100';
      case 'medium': return 'text-warning-800 bg-warning-100';
      case 'low': return 'text-success-800 bg-success-100';
      default: return 'text-neutral-800 bg-neutral-100';
    }
  };

  // Setup Flow
  if (!isSetupComplete) {
    const currentQuestion = setupQuestions[currentSetupStep];
    const canProceed = currentQuestion && userProfile[currentQuestion.id as keyof UserProfile];
    
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Users className="h-10 w-10 text-primary-600 mr-3" />
              <h1 className="text-3xl font-bold text-text-primary">Personalized Checklist</h1>
            </div>
            <p className="text-lg text-text-tertiary">
              Answer a few questions to create your customized immigration checklist
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-text-muted mb-2">
              <span>Step {currentSetupStep + 1} of {setupQuestions.length}</span>
              <span>{Math.round(((currentSetupStep + 1) / setupQuestions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentSetupStep + 1) / setupQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <Card className="border-2 border-primary-200">
            <CardHeader>
              <CardTitle>{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSetupAnswer(currentQuestion.id, option.value)}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                      userProfile[currentQuestion.id as keyof UserProfile] === option.value
                        ? 'border-primary-500 bg-primary-50 text-primary-800'
                        : 'border-neutral-200 hover:border-primary-300 hover:bg-primary-25'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                        userProfile[currentQuestion.id as keyof UserProfile] === option.value
                          ? 'border-primary-500 bg-primary-500'
                          : 'border-neutral-300'
                      }`}>
                        {userProfile[currentQuestion.id as keyof UserProfile] === option.value && (
                          <div className="w-full h-full rounded-full bg-white scale-50"></div>
                        )}
                      </div>
                      {option.label}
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
              onClick={() => setCurrentSetupStep(Math.max(0, currentSetupStep - 1))}
              disabled={currentSetupStep === 0}
            >
              Previous
            </Button>
            
            {currentSetupStep === setupQuestions.length - 1 ? (
              <Button onClick={completeSetup} disabled={!canProceed}>
                Create My Checklist
              </Button>
            ) : (
              <Button 
                onClick={() => setCurrentSetupStep(currentSetupStep + 1)}
                disabled={!canProceed}
              >
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Main Checklist View
  const { total, completed, percentage } = getProgressStats();
  const categories = Array.from(new Set(checklistItems.map(item => item.category)));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Your Immigration Checklist</h1>
            <p className="text-text-tertiary">
              Customized for {userProfile.destination} • {userProfile.visaType} visa
            </p>
          </div>
          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            <Button variant="outline" size="sm" onClick={resetChecklist}>
              <Settings className="h-4 w-4 mr-2" />
              Reconfigure
            </Button>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-muted">Progress</p>
                  <p className="text-2xl font-bold text-text-primary">{percentage}%</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-success-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-muted">Completed</p>
                  <p className="text-2xl font-bold text-text-primary">{completed}</p>
                </div>
                <CheckSquare className="h-8 w-8 text-primary-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-muted">Remaining</p>
                  <p className="text-2xl font-bold text-text-primary">{total - completed}</p>
                </div>
                <Clock className="h-8 w-8 text-warning-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-muted">Total Items</p>
                  <p className="text-2xl font-bold text-text-primary">{total}</p>
                </div>
                <FileText className="h-8 w-8 text-neutral-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">Overall Progress</h3>
              <span className="text-sm text-text-muted">{completed} of {total} completed</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-success-500 to-primary-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between mb-6">
          <div className="flex flex-wrap gap-2 mb-4 lg:mb-0">
            <Button
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter('all')}
            >
              All ({checklistItems.length})
            </Button>
            {categories.map(category => {
              const count = checklistItems.filter(item => item.category === category).length;
              return (
                <Button
                  key={category}
                  variant={activeFilter === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveFilter(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)} ({count})
                </Button>
              );
            })}
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCompleted(!showCompleted)}
            >
              <Filter className="h-4 w-4 mr-2" />
              {showCompleted ? 'Hide' : 'Show'} Completed
            </Button>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const IconComponent = getCategoryIcon(item.category);
            
            return (
              <Card 
                key={item.id} 
                className={`transition-all hover:shadow-md ${
                  item.completed ? 'bg-success-25 border-success-200' : ''
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <button
                      onClick={() => toggleItemCompletion(item.id)}
                      className="mt-1 flex-shrink-0"
                    >
                      {item.completed ? (
                        <CheckCircle2 className="h-6 w-6 text-success-600" />
                      ) : (
                        <Circle className="h-6 w-6 text-neutral-400 hover:text-primary-600 transition-colors" />
                      )}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className={`font-semibold ${
                          item.completed ? 'text-success-800 line-through' : 'text-text-primary'
                        }`}>
                          {item.title}
                        </h3>
                        <div className="flex items-center space-x-2 ml-4">
                          <Badge className={getPriorityColor(item.priority)}>
                            {item.priority.toUpperCase()}
                          </Badge>
                          <IconComponent className="h-4 w-4 text-text-muted" />
                        </div>
                      </div>
                      
                      <p className={`text-sm mb-3 ${
                        item.completed ? 'text-success-600' : 'text-text-tertiary'
                      }`}>
                        {item.description}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {item.estimatedTime}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {item.timeframe.replace('_', ' ')}
                        </div>
                      </div>
                      
                      {item.dependencies && item.dependencies.length > 0 && (
                        <div className="mt-3 p-2 bg-warning-50 rounded border border-warning-200">
                          <div className="flex items-center text-warning-800 text-xs">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Depends on completing: {item.dependencies.join(', ')}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle2 className="h-16 w-16 text-success-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {activeFilter === 'all' ? 'All tasks completed!' : 'No items in this category'}
              </h3>
              <p className="text-text-tertiary">
                {activeFilter === 'all' 
                  ? 'Congratulations! You\'ve completed all items in your checklist.'
                  : `Try selecting a different category or ${showCompleted ? 'hiding' : 'showing'} completed items.`
                }
              </p>
            </CardContent>
          </Card>
        )}

        {/* Action Bar */}
        {percentage === 100 && (
          <Card className="mt-8 bg-gradient-to-r from-success-50 to-primary-50 border-success-200">
            <CardContent className="p-6 text-center">
              <CheckCircle2 className="h-12 w-12 text-success-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-success-800 mb-2">
                Congratulations! 🎉
              </h3>
              <p className="text-success-700 mb-4">
                You've completed all items in your immigration checklist. You're well prepared for your journey!
              </p>
              <Button>
                Book a Consultation Call
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
