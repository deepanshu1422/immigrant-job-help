'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Award, 
  MapPin, 
  Clock,
  DollarSign,
  FileText,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  Building,
  GraduationCap,
  Users
} from 'lucide-react';

interface LicenseRequirement {
  profession: string;
  state: string;
  isRequired: boolean;
  licenseType: string;
  examRequired: boolean;
  examNames: string[];
  educationRequirements: string[];
  experienceRequirements: string[];
  applicationFees: string;
  renewalPeriod: string;
  continuingEducation: string;
  processingTime: string;
  additionalSteps: string[];
  boardWebsite: string;
  reciprocity: boolean;
  reciprocalStates: string[];
}

export default function LicenseTrackerPage() {
  const [formData, setFormData] = useState({
    profession: '',
    targetState: '',
    currentLicense: '',
    currentState: ''
  });
  
  const [results, setResults] = useState<LicenseRequirement | null>(null);
  const [loading, setLoading] = useState(false);

  const professions = [
    'Registered Nurse (RN)', 'Licensed Practical Nurse (LPN)', 'Physician (MD/DO)', 
    'Pharmacist', 'Dentist', 'Physical Therapist', 'Occupational Therapist',
    'Professional Engineer (PE)', 'Architect', 'Real Estate Agent/Broker',
    'Cosmetologist/Barber', 'Massage Therapist', 'Social Worker (LCSW)',
    'Mental Health Counselor', 'Teacher (K-12)', 'Lawyer/Attorney',
    'Accountant (CPA)', 'Electrician', 'Plumber', 'HVAC Technician',
    'Insurance Agent', 'Security Guard', 'Child Care Provider', 'Other'
  ];

  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
    'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
    'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
    'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
    'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming'
  ];

  const checkLicenseRequirements = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const requirements = generateLicenseRequirements(formData);
    setResults(requirements);
    setLoading(false);
  };

  const generateLicenseRequirements = (data: typeof formData): LicenseRequirement => {
    const profession = data.profession;
    const state = data.targetState;
    
    // Healthcare professions - highly regulated
    if (profession === 'Registered Nurse (RN)') {
      return {
        profession,
        state,
        isRequired: true,
        licenseType: 'RN License',
        examRequired: true,
        examNames: ['NCLEX-RN'],
        educationRequirements: [
          'Nursing degree from approved program',
          'Completion of clinical hours',
          'Background check and fingerprinting'
        ],
        experienceRequirements: ['No experience required for initial license'],
        applicationFees: '$75 - $350 (varies by state)',
        renewalPeriod: '2-3 years',
        continuingEducation: '15-30 hours per renewal period',
        processingTime: '4-6 weeks',
        additionalSteps: [
          'Submit official transcripts',
          'Complete background check',
          'Provide verification of nursing education'
        ],
        boardWebsite: `${state} Board of Nursing`,
        reciprocity: true,
        reciprocalStates: ['Member of Nurse Licensure Compact (NLC) if applicable']
      };
    }

    if (profession === 'Physician (MD/DO)') {
      return {
        profession,
        state,
        isRequired: true,
        licenseType: 'Medical License',
        examRequired: true,
        examNames: ['USMLE Steps 1, 2, 3 or COMLEX'],
        educationRequirements: [
          'Medical degree from accredited school',
          'ECFMG certification (for international graduates)',
          'Completion of residency training'
        ],
        experienceRequirements: ['Completed medical residency (3-7 years)'],
        applicationFees: '$500 - $1,500',
        renewalPeriod: '1-3 years',
        continuingEducation: '25-50 hours per year',
        processingTime: '8-12 weeks',
        additionalSteps: [
          'Residency verification',
          'Board certification (may be required)',
          'Malpractice insurance proof'
        ],
        boardWebsite: `${state} Medical Board`,
        reciprocity: false,
        reciprocalStates: ['Limited - must apply in each state']
      };
    }

    // Engineering
    if (profession === 'Professional Engineer (PE)') {
      return {
        profession,
        state,
        isRequired: true,
        licenseType: 'Professional Engineer License',
        examRequired: true,
        examNames: ['FE Exam (Fundamentals of Engineering)', 'PE Exam (Principles and Practice)'],
        educationRequirements: [
          'ABET-accredited engineering degree',
          'Or equivalent foreign degree evaluation'
        ],
        experienceRequirements: ['4 years of progressive engineering experience under PE supervision'],
        applicationFees: '$200 - $600',
        renewalPeriod: '2-4 years',
        continuingEducation: '15-30 PDH (Professional Development Hours)',
        processingTime: '6-10 weeks',
        additionalSteps: [
          'References from licensed PEs',
          'Experience verification',
          'Pass both FE and PE exams'
        ],
        boardWebsite: `${state} Board of Professional Engineers`,
        reciprocity: true,
        reciprocalStates: ['Comity available with most states']
      };
    }

    // Real Estate
    if (profession === 'Real Estate Agent/Broker') {
      return {
        profession,
        state,
        isRequired: true,
        licenseType: 'Real Estate Salesperson/Broker License',
        examRequired: true,
        examNames: ['State Real Estate Exam'],
        educationRequirements: [
          '40-180 hours of pre-licensing education (varies by state)',
          'High school diploma or equivalent'
        ],
        experienceRequirements: ['No experience required for salesperson license'],
        applicationFees: '$50 - $300',
        renewalPeriod: '1-4 years',
        continuingEducation: '10-30 hours per renewal',
        processingTime: '2-4 weeks',
        additionalSteps: [
          'Complete pre-licensing course',
          'Find sponsoring broker',
          'Background check'
        ],
        boardWebsite: `${state} Real Estate Commission`,
        reciprocity: true,
        reciprocalStates: ['Reciprocity agreements with many states']
      };
    }

    // Teaching
    if (profession === 'Teacher (K-12)') {
      return {
        profession,
        state,
        isRequired: true,
        licenseType: 'Teaching Certificate/License',
        examRequired: true,
        examNames: ['Praxis Core', 'Praxis Subject Assessments', 'State-specific exams'],
        educationRequirements: [
          'Bachelor\'s degree minimum',
          'Teacher preparation program',
          'Student teaching experience'
        ],
        experienceRequirements: ['Student teaching practicum (typically 1 semester)'],
        applicationFees: '$100 - $400',
        renewalPeriod: '3-5 years',
        continuingEducation: '120-180 hours per renewal period',
        processingTime: '4-8 weeks',
        additionalSteps: [
          'Complete teacher preparation program',
          'Pass background check',
          'Submit official transcripts'
        ],
        boardWebsite: `${state} Department of Education`,
        reciprocity: true,
        reciprocalStates: ['Interstate Teaching License Compact in some states']
      };
    }

    // CPA
    if (profession === 'Accountant (CPA)') {
      return {
        profession,
        state,
        isRequired: false,
        licenseType: 'Certified Public Accountant (CPA) License',
        examRequired: true,
        examNames: ['Uniform CPA Examination (4 sections)'],
        educationRequirements: [
          '150 semester hours of education',
          'Bachelor\'s degree in accounting or related field',
          'Specific accounting and business courses'
        ],
        experienceRequirements: ['1-2 years of public accounting experience under CPA supervision'],
        applicationFees: '$200 - $500',
        renewalPeriod: '1-3 years',
        continuingEducation: '40-120 hours per renewal period',
        processingTime: '6-10 weeks',
        additionalSteps: [
          'Pass all 4 sections of CPA exam',
          'Meet experience requirements',
          'Complete ethics course'
        ],
        boardWebsite: `${state} Board of Accountancy`,
        reciprocity: true,
        reciprocalStates: ['Substantial equivalency with all states']
      };
    }

    // Default case for other professions
    return {
      profession,
      state,
      isRequired: true,
      licenseType: 'Professional License',
      examRequired: true,
      examNames: ['State licensing examination'],
      educationRequirements: ['Completion of approved education program'],
      experienceRequirements: ['Varies by profession'],
      applicationFees: '$100 - $500',
      renewalPeriod: '1-3 years',
      continuingEducation: '10-40 hours per renewal',
      processingTime: '4-8 weeks',
      additionalSteps: [
        'Submit application with required documents',
        'Pass licensing examination',
        'Meet all state-specific requirements'
      ],
      boardWebsite: `${state} Professional Licensing Board`,
      reciprocity: false,
      reciprocalStates: ['Contact state board for reciprocity information']
    };
  };

  const isFormValid = formData.profession && formData.targetState;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full">
            <Award className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Professional License Tracker
        </h1>
        <p className="text-xl text-text-tertiary max-w-3xl mx-auto">
          Navigate professional licensing requirements for your field across different states. 
          Get detailed information about exams, fees, timelines, and next steps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building className="h-5 w-5 mr-2 text-primary-600" />
              License Requirements Lookup
            </CardTitle>
            <CardDescription>
              Select your profession and target state to get specific licensing information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Profession</label>
              <Select value={formData.profession} onValueChange={(value) => setFormData({...formData, profession: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your profession" />
                </SelectTrigger>
                <SelectContent>
                  {professions.map((profession) => (
                    <SelectItem key={profession} value={profession}>{profession}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Target State</label>
              <Select value={formData.targetState} onValueChange={(value) => setFormData({...formData, targetState: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target state" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Current License (Optional)</label>
              <Select value={formData.currentLicense} onValueChange={(value) => setFormData({...formData, currentLicense: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Do you have a current license?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes, I have a current license</SelectItem>
                  <SelectItem value="no">No, I don't have a license</SelectItem>
                  <SelectItem value="foreign">I have a foreign license</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.currentLicense === 'yes' && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Current License State</label>
                <Select value={formData.currentState} onValueChange={(value) => setFormData({...formData, currentState: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select current license state" />
                  </SelectTrigger>
                  <SelectContent>
                    {states.map((state) => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <Button 
              onClick={checkLicenseRequirements} 
              disabled={!isFormValid || loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Checking Requirements...' : 'Get License Requirements'}
              <Award className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {results ? (
            <>
              {/* License Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    {results.isRequired ? (
                      <AlertTriangle className="h-5 w-5 mr-2 text-warning-600" />
                    ) : (
                      <CheckCircle className="h-5 w-5 mr-2 text-success-600" />
                    )}
                    License Requirement Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`p-4 rounded-lg ${results.isRequired ? 'bg-warning-50 text-warning-800' : 'bg-success-50 text-success-800'} mb-4`}>
                    <div className="flex items-center font-semibold text-lg">
                      {results.isRequired ? (
                        <AlertTriangle className="h-5 w-5 mr-2" />
                      ) : (
                        <CheckCircle className="h-5 w-5 mr-2" />
                      )}
                      {results.isRequired ? 'License Required' : 'License Optional'}
                    </div>
                    <p className="mt-2 text-sm">
                      License Type: <span className="font-medium">{results.licenseType}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-neutral-50 rounded-lg">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-primary-600 mr-2" />
                        <span className="text-sm font-medium">Processing Time</span>
                      </div>
                      <p className="text-sm text-text-muted mt-1">{results.processingTime}</p>
                    </div>
                    <div className="p-3 bg-neutral-50 rounded-lg">
                      <div className="flex items-center">
                        <DollarSign className="h-4 w-4 text-primary-600 mr-2" />
                        <span className="text-sm font-medium">Application Fees</span>
                      </div>
                      <p className="text-sm text-text-muted mt-1">{results.applicationFees}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Examination Requirements */}
              {results.examRequired && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-primary-600" />
                      Examination Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {results.examNames.map((exam, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-success-500 mr-3 flex-shrink-0" />
                          <span className="text-sm font-medium">{exam}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Education Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2 text-primary-600" />
                    Education Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {results.educationRequirements.map((requirement, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-primary-500 rounded-full mr-3 mt-2"></div>
                        <p className="text-sm">{requirement}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Experience Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-primary-600" />
                    Experience Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {results.experienceRequirements.map((requirement, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-primary-500 rounded-full mr-3 mt-2"></div>
                        <p className="text-sm">{requirement}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Renewal & Continuing Education */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-accent-600" />
                    Renewal Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="p-3 bg-accent-50 rounded-lg">
                      <p className="text-sm">
                        <span className="font-medium">Renewal Period:</span> {results.renewalPeriod}
                      </p>
                    </div>
                    <div className="p-3 bg-accent-50 rounded-lg">
                      <p className="text-sm">
                        <span className="font-medium">Continuing Education:</span> {results.continuingEducation}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Reciprocity Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-purple-600" />
                    Reciprocity & Transfer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`p-4 rounded-lg ${results.reciprocity ? 'bg-success-50' : 'bg-warning-50'} mb-4`}>
                    <div className="flex items-center">
                      {results.reciprocity ? (
                        <CheckCircle className="h-5 w-5 mr-2 text-success-600" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 mr-2 text-warning-600" />
                      )}
                      <span className="font-medium">
                        {results.reciprocity ? 'Reciprocity Available' : 'Limited Reciprocity'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {results.reciprocalStates.map((info, index) => (
                      <div key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2"></div>
                        <p className="text-sm">{info}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Next Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-success-600" />
                    Next Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.additionalSteps.map((step, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-medium mr-3">
                          {index + 1}
                        </div>
                        <p className="text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Board Contact */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="h-5 w-5 mr-2 text-neutral-600" />
                    Licensing Board Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <span className="font-medium">{results.boardWebsite}</span>
                    <Button variant="outline" size="sm">
                      Visit Website
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <CardContent className="text-center">
                <Award className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <p className="text-text-muted">
                  Select your profession and state to get licensing requirements
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Important Notice */}
      <Card className="mt-8 border-warning-200 bg-warning-50">
        <CardHeader>
          <CardTitle className="flex items-center text-warning-800">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Important Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-warning-800">
            Licensing requirements change frequently and vary by state. This information is for general guidance only. 
            Always verify current requirements with the official state licensing board before making decisions or starting applications. 
            Consider consulting with a professional licensing consultant for complex situations.
          </p>
        </CardContent>
      </Card>

      {/* Resources Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
          <CardDescription>
            Helpful tools and information for professional licensing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">License Verification</h4>
              <p className="text-sm text-text-muted">Verify existing licenses in different states</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Exam Preparation</h4>
              <p className="text-sm text-text-muted">Study guides and prep courses for licensing exams</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Interstate Compacts</h4>
              <p className="text-sm text-text-muted">Learn about multi-state licensing agreements</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
