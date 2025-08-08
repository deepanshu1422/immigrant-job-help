'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Shield, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  FileText,
  Clock,
  Building,
  Users,
  Briefcase,
  Info
} from 'lucide-react';

interface WorkAuthResult {
  canWork: boolean;
  restrictions: string[];
  allowedJobTypes: string[];
  prohibitedJobTypes: string[];
  timeRestrictions: string | null;
  nextSteps: string[];
  renewalInfo: string | null;
  sponsorshipNeeded: boolean;
  additionalConsiderations: string[];
}

export default function WorkAuthorizationPage() {
  const [formData, setFormData] = useState({
    visaStatus: '',
    targetIndustry: '',
    jobType: '',
    employmentType: ''
  });
  
  const [results, setResults] = useState<WorkAuthResult | null>(null);
  const [loading, setLoading] = useState(false);

  const visaStatuses = [
    { value: 'us-citizen', label: 'US Citizen' },
    { value: 'permanent-resident', label: 'Permanent Resident (Green Card)' },
    { value: 'h1b', label: 'H-1B Visa' },
    { value: 'h4-ead', label: 'H-4 EAD (Dependent)' },
    { value: 'l1', label: 'L-1 Visa' },
    { value: 'l2-ead', label: 'L-2 EAD (Dependent)' },
    { value: 'f1-opt', label: 'F-1 OPT' },
    { value: 'f1-stem-opt', label: 'F-1 STEM OPT' },
    { value: 'f1-cpt', label: 'F-1 CPT' },
    { value: 'tn', label: 'TN Visa' },
    { value: 'e3', label: 'E-3 Visa (Australian)' },
    { value: 'o1', label: 'O-1 Visa' },
    { value: 'j1', label: 'J-1 Visa' },
    { value: 'asylum-ead', label: 'Asylum/Refugee EAD' },
    { value: 'pending-asylum', label: 'Pending Asylum Application' },
    { value: 'tourist', label: 'Tourist/Visitor (B-1/B-2)' },
    { value: 'student-f1', label: 'F-1 Student (No Work Auth)' },
    { value: 'other', label: 'Other Status' }
  ];

  const industries = [
    'Technology/Software', 'Healthcare', 'Finance/Banking', 'Engineering', 
    'Education', 'Consulting', 'Manufacturing', 'Retail', 'Hospitality',
    'Government/Public Sector', 'Non-profit', 'Startups', 'Research/Academia'
  ];

  const jobTypes = [
    'Full-time Employee', 'Part-time Employee', 'Contract/Freelance', 
    'Intern/Trainee', 'Executive/Management', 'Research Position',
    'Teaching Position', 'Government Job', 'Self-Employment/Business Owner'
  ];

  const employmentTypes = [
    'Large Corporation (500+ employees)', 'Medium Company (50-500 employees)',
    'Small Business (Less than 50 employees)', 'Startup', 'Non-profit',
    'Government Agency', 'University/Research Institution', 'Healthcare Facility'
  ];

  const checkWorkAuthorization = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const authResult = evaluateWorkAuthorization(formData);
    setResults(authResult);
    setLoading(false);
  };

  const evaluateWorkAuthorization = (data: typeof formData): WorkAuthResult => {
    const visaStatus = data.visaStatus;
    const isGovernmentJob = data.targetIndustry === 'Government/Public Sector' || data.jobType === 'Government Job';
    const isStartup = data.employmentType === 'Startup';
    const isSmallBusiness = data.employmentType === 'Small Business (Less than 50 employees)';

    // Full work authorization
    if (['us-citizen', 'permanent-resident'].includes(visaStatus)) {
      return {
        canWork: true,
        restrictions: [],
        allowedJobTypes: ['All job types and industries'],
        prohibitedJobTypes: [],
        timeRestrictions: null,
        nextSteps: ['Apply for jobs freely', 'No work authorization concerns'],
        renewalInfo: null,
        sponsorshipNeeded: false,
        additionalConsiderations: []
      };
    }

    // Employment-based visas
    if (['h1b', 'l1', 'o1', 'tn', 'e3'].includes(visaStatus)) {
      const restrictions = ['Must work for sponsoring employer only'];
      if (isGovernmentJob) restrictions.push('Some government positions may require security clearance');
      
      return {
        canWork: true,
        restrictions,
        allowedJobTypes: ['Full-time positions with sponsoring employer', 'Jobs in approved specialty occupation'],
        prohibitedJobTypes: ['Work for non-sponsoring employers', 'Self-employment', 'Freelance work'],
        timeRestrictions: visaStatus === 'h1b' ? 'Valid for up to 6 years (with extensions possible)' : 
                         visaStatus === 'tn' ? 'Valid for up to 3 years (renewable)' : 'Varies by visa type',
        nextSteps: [
          'Employer must petition for your specific position',
          'Cannot change employers without new petition',
          'Maintain valid status and visa documentation'
        ],
        renewalInfo: 'Visa must be renewed before expiration',
        sponsorshipNeeded: true,
        additionalConsiderations: [
          'Job must match the petition filed by employer',
          'Cannot work for subsidiary/parent companies without amendment'
        ]
      };
    }

    // EAD-based work authorization
    if (['h4-ead', 'l2-ead', 'asylum-ead'].includes(visaStatus)) {
      return {
        canWork: true,
        restrictions: ['Must maintain valid EAD card'],
        allowedJobTypes: ['Any legal employment', 'Full-time or part-time', 'Self-employment allowed'],
        prohibitedJobTypes: isGovernmentJob ? ['Some government positions requiring security clearance'] : [],
        timeRestrictions: 'Valid as long as EAD card is current (typically 1-2 years)',
        nextSteps: [
          'Ensure EAD card is current',
          'Apply for EAD renewal 150 days before expiration',
          'Carry valid EAD card as proof of work authorization'
        ],
        renewalInfo: 'EAD must be renewed before expiration - file Form I-765',
        sponsorshipNeeded: false,
        additionalConsiderations: [
          'Can work for any employer',
          'Can change jobs freely',
          'Must stop working if EAD expires'
        ]
      };
    }

    // Student work authorization
    if (['f1-opt', 'f1-stem-opt'].includes(visaStatus)) {
      const isStemOpt = visaStatus === 'f1-stem-opt';
      return {
        canWork: true,
        restrictions: ['Must work in field related to degree', 'Cannot be unemployed for more than 90 days'],
        allowedJobTypes: ['Jobs related to your field of study', 'Full-time or part-time employment'],
        prohibitedJobTypes: ['Jobs unrelated to degree field', 'Self-employment (unless qualifying business)'],
        timeRestrictions: isStemOpt ? 'Up to 36 months total' : 'Up to 12 months',
        nextSteps: [
          'Find employment related to your degree',
          'Register with E-Verify if required',
          'Report employment changes to DSO'
        ],
        renewalInfo: isStemOpt ? 'STEM OPT can extend regular OPT by 24 months' : 'One-time 12-month authorization',
        sponsorshipNeeded: false,
        additionalConsiderations: [
          'Must maintain F-1 status',
          'Track unemployment days carefully',
          isStemOpt ? 'Employer must use E-Verify' : 'Consider applying for STEM OPT extension if eligible'
        ]
      };
    }

    // CPT
    if (visaStatus === 'f1-cpt') {
      return {
        canWork: true,
        restrictions: ['Must be part of required curriculum', 'Need DSO authorization'],
        allowedJobTypes: ['Internships', 'Co-op programs', 'Practical training positions'],
        prohibitedJobTypes: ['Jobs not related to curriculum', 'Work without DSO approval'],
        timeRestrictions: 'Part-time during school, full-time during breaks',
        nextSteps: [
          'Get authorization from Designated School Official (DSO)',
          'Ensure job relates to your field of study'
        ],
        renewalInfo: 'Must be reauthorized each semester',
        sponsorshipNeeded: false,
        additionalConsiderations: [
          'More than 12 months of full-time CPT may disqualify you from OPT',
          'Must maintain full-time student status'
        ]
      };
    }

    // J-1 Visa
    if (visaStatus === 'j1') {
      return {
        canWork: true,
        restrictions: ['Only within program guidelines', 'May need program sponsor approval'],
        allowedJobTypes: ['Academic training', 'Research positions', 'Program-related work'],
        prohibitedJobTypes: ['Work outside program scope', 'Unauthorized employment'],
        timeRestrictions: 'Varies by program (typically 18 months academic training)',
        nextSteps: [
          'Get approval from program sponsor',
          'Apply for Academic Training if needed'
        ],
        renewalInfo: 'Cannot extend beyond program end date',
        sponsorshipNeeded: false,
        additionalConsiderations: [
          'May be subject to 2-year home country requirement',
          'Check if J-1 waiver is needed for future visa applications'
        ]
      };
    }

    // Pending asylum
    if (visaStatus === 'pending-asylum') {
      return {
        canWork: true,
        restrictions: ['Must wait 150 days from filing to apply for EAD', 'Case must be pending'],
        allowedJobTypes: ['Any employment once EAD is approved'],
        prohibitedJobTypes: ['Work before receiving EAD'],
        timeRestrictions: 'Valid while asylum case is pending',
        nextSteps: [
          'File Form I-765 for EAD after 150-day waiting period',
          'Maintain asylum case status'
        ],
        renewalInfo: 'EAD can be renewed while case is pending',
        sponsorshipNeeded: false,
        additionalConsiderations: [
          'Cannot work without approved EAD',
          'EAD validity tied to asylum case status'
        ]
      };
    }

    // No work authorization
    if (['tourist', 'student-f1'].includes(visaStatus)) {
      return {
        canWork: false,
        restrictions: ['No work authorization'],
        allowedJobTypes: [],
        prohibitedJobTypes: ['All forms of employment'],
        timeRestrictions: null,
        nextSteps: [
          'Cannot legally work in the US',
          'Consider changing status if eligible',
          'Consult immigration attorney for options'
        ],
        renewalInfo: null,
        sponsorshipNeeded: false,
        additionalConsiderations: [
          'Working without authorization can result in deportation',
          'May affect future immigration applications'
        ]
      };
    }

    // Default case
    return {
      canWork: false,
      restrictions: ['Status unclear - consult immigration attorney'],
      allowedJobTypes: [],
      prohibitedJobTypes: ['Unknown - legal advice needed'],
      timeRestrictions: null,
      nextSteps: ['Consult qualified immigration attorney', 'Clarify current legal status'],
      renewalInfo: null,
      sponsorshipNeeded: false,
      additionalConsiderations: ['Get professional legal advice before taking any employment']
    };
  };

  const isFormValid = formData.visaStatus && formData.targetIndustry && formData.jobType;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full">
            <Shield className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Work Authorization Guide
        </h1>
        <p className="text-xl text-text-tertiary max-w-3xl mx-auto">
          Understand what jobs you can legally apply for based on your current visa or immigration status. 
          Get clear guidance on work restrictions and next steps.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2 text-primary-600" />
              Your Status & Job Details
            </CardTitle>
            <CardDescription>
              Select your current immigration status and target job information.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Current Visa/Immigration Status</label>
              <Select value={formData.visaStatus} onValueChange={(value) => setFormData({...formData, visaStatus: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your current status" />
                </SelectTrigger>
                <SelectContent>
                  {visaStatuses.map((status) => (
                    <SelectItem key={status.value} value={status.value}>{status.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Target Industry</label>
              <Select value={formData.targetIndustry} onValueChange={(value) => setFormData({...formData, targetIndustry: value})}>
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
              <label className="text-sm font-medium">Job Type</label>
              <Select value={formData.jobType} onValueChange={(value) => setFormData({...formData, jobType: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select job type" />
                </SelectTrigger>
                <SelectContent>
                  {jobTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Target Company Type</label>
              <Select value={formData.employmentType} onValueChange={(value) => setFormData({...formData, employmentType: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select company type" />
                </SelectTrigger>
                <SelectContent>
                  {employmentTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={checkWorkAuthorization} 
              disabled={!isFormValid || loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Checking Authorization...' : 'Check Work Authorization'}
              <Shield className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {results ? (
            <>
              {/* Work Authorization Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    {results.canWork ? (
                      <CheckCircle className="h-5 w-5 mr-2 text-success-600" />
                    ) : (
                      <XCircle className="h-5 w-5 mr-2 text-error-600" />
                    )}
                    Work Authorization Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`p-4 rounded-lg ${results.canWork ? 'bg-success-50 text-success-800' : 'bg-error-50 text-error-800'} mb-4`}>
                    <div className="flex items-center font-semibold text-lg">
                      {results.canWork ? (
                        <CheckCircle className="h-5 w-5 mr-2" />
                      ) : (
                        <XCircle className="h-5 w-5 mr-2" />
                      )}
                      {results.canWork ? 'You can work in the US' : 'You cannot work in the US'}
                    </div>
                    {results.sponsorshipNeeded && (
                      <p className="mt-2 text-sm">
                        ⚠️ Employer sponsorship required
                      </p>
                    )}
                  </div>

                  {results.timeRestrictions && (
                    <div className="flex items-center p-3 bg-primary-50 rounded-lg">
                      <Clock className="h-5 w-5 text-primary-600 mr-2" />
                      <div>
                        <p className="text-sm text-text-muted">Time Restrictions</p>
                        <p className="font-medium text-primary-800">{results.timeRestrictions}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Allowed Job Types */}
              {results.allowedJobTypes.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-success-600" />
                      You CAN Work In
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {results.allowedJobTypes.map((jobType, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-success-500 mr-3 flex-shrink-0" />
                          <p className="text-sm">{jobType}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Prohibited Job Types */}
              {results.prohibitedJobTypes.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <XCircle className="h-5 w-5 mr-2 text-error-600" />
                      You CANNOT Work In
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {results.prohibitedJobTypes.map((jobType, index) => (
                        <div key={index} className="flex items-center">
                          <XCircle className="h-4 w-4 text-error-500 mr-3 flex-shrink-0" />
                          <p className="text-sm">{jobType}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Restrictions */}
              {results.restrictions.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-warning-600" />
                      Important Restrictions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {results.restrictions.map((restriction, index) => (
                        <div key={index} className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-warning-500 mr-3 flex-shrink-0" />
                          <p className="text-sm">{restriction}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Next Steps */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2 text-primary-600" />
                    Next Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.nextSteps.map((step, index) => (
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

              {/* Renewal Information */}
              {results.renewalInfo && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="h-5 w-5 mr-2 text-accent-600" />
                      Renewal Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="p-3 bg-accent-50 rounded-lg">
                      <p className="text-sm text-accent-800">{results.renewalInfo}</p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Additional Considerations */}
              {results.additionalConsiderations.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Info className="h-5 w-5 mr-2 text-neutral-600" />
                      Additional Considerations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {results.additionalConsiderations.map((consideration, index) => (
                        <div key={index} className="flex items-start">
                          <Info className="h-4 w-4 text-neutral-500 mr-3 flex-shrink-0 mt-0.5" />
                          <p className="text-sm">{consideration}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <CardContent className="text-center">
                <Shield className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <p className="text-text-muted">
                  Fill out the form to check your work authorization status
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <Card className="mt-8 border-warning-200 bg-warning-50">
        <CardHeader>
          <CardTitle className="flex items-center text-warning-800">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Important Legal Disclaimer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-warning-800">
            This tool provides general guidance only and is not legal advice. Immigration law is complex and changes frequently. 
            Always consult with a qualified immigration attorney for specific legal advice about your situation. 
            Working without proper authorization can have serious legal consequences.
          </p>
        </CardContent>
      </Card>

      {/* Resources Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Helpful Resources</CardTitle>
          <CardDescription>
            Official sources for work authorization information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">USCIS Official Information</h4>
              <p className="text-sm text-text-muted">Authoritative source for all immigration-related work authorization</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Form I-9 Guidelines</h4>
              <p className="text-sm text-text-muted">Employer requirements for verifying work authorization</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Legal Aid Organizations</h4>
              <p className="text-sm text-text-muted">Find free or low-cost immigration legal assistance</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
