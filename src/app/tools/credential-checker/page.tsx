'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  GraduationCap, 
  Globe, 
  CheckCircle, 
  XCircle,
  AlertTriangle,
  FileText,
  Clock,
  DollarSign,
  ExternalLink,
  Building
} from 'lucide-react';

interface RecognitionResult {
  recognitionStatus: 'fully-recognized' | 'partially-recognized' | 'not-recognized' | 'evaluation-needed';
  equivalentLevel: string;
  nextSteps: string[];
  evaluationAgencies: string[];
  estimatedCost: string;
  estimatedTime: string;
  additionalRequirements: string[];
  jobMarketImpact: string;
}

export default function CredentialCheckerPage() {
  const [formData, setFormData] = useState({
    homeCountry: '',
    educationLevel: '',
    fieldOfStudy: '',
    institution: '',
    graduationYear: '',
    targetCountry: '',
    targetField: '',
    hasTranscripts: '',
    professionalExperience: ''
  });
  
  const [results, setResults] = useState<RecognitionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const countries = [
    'India', 'China', 'Philippines', 'Mexico', 'Nigeria', 'Pakistan', 'Brazil',
    'Germany', 'United Kingdom', 'France', 'Canada', 'Australia', 'South Korea',
    'Japan', 'Iran', 'Colombia', 'Argentina', 'Poland', 'Ukraine', 'Other'
  ];

  const targetCountries = [
    'United States', 'Canada', 'Australia', 'United Kingdom', 'Germany'
  ];

  const educationLevels = [
    'High School/Secondary', 'Diploma/Certificate', 'Bachelor\'s Degree', 
    'Master\'s Degree', 'PhD/Doctorate', 'Professional Degree (MD, JD, etc.)'
  ];

  const fieldsOfStudy = [
    'Engineering', 'Computer Science', 'Medicine', 'Nursing', 'Education',
    'Business/Management', 'Accounting', 'Law', 'Architecture', 'Psychology',
    'Pharmacy', 'Dentistry', 'Social Work', 'Arts', 'Sciences', 'Other'
  ];

  const checkCredentials = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mock credential evaluation logic
    const recognitionData = evaluateCredentials(formData);
    setResults(recognitionData);
    setLoading(false);
  };

  const evaluateCredentials = (data: typeof formData): RecognitionResult => {
    // Simplified evaluation logic based on common scenarios
    const isRegulatedField = ['Medicine', 'Nursing', 'Engineering', 'Law', 'Pharmacy', 'Dentistry', 'Architecture'].includes(data.fieldOfStudy);
    const isHighDemandField = ['Computer Science', 'Engineering', 'Nursing', 'Medicine'].includes(data.fieldOfStudy);
    const isDevelopedCountry = ['United Kingdom', 'Germany', 'Canada', 'Australia'].includes(data.homeCountry);
    
    let recognitionStatus: RecognitionResult['recognitionStatus'] = 'evaluation-needed';
    let equivalentLevel = data.educationLevel;
    let nextSteps: string[] = [];
    let evaluationAgencies: string[] = [];
    let estimatedCost = '$200 - $500';
    let estimatedTime = '4-8 weeks';
    let additionalRequirements: string[] = [];
    let jobMarketImpact = '';

    // Determine recognition status
    if (isRegulatedField) {
      recognitionStatus = 'partially-recognized';
      nextSteps = [
        'Get credential evaluation from approved agency',
        'Apply for professional licensing',
        'Complete additional education if required',
        'Pass licensing examinations'
      ];
      additionalRequirements = [
        'Professional licensing exam',
        'Supervised practice period',
        'Continuing education requirements'
      ];
      estimatedTime = '6 months - 2 years';
      estimatedCost = '$1,000 - $5,000';
    } else if (isHighDemandField && isDevelopedCountry) {
      recognitionStatus = 'fully-recognized';
      nextSteps = [
        'Get WES or ICAS evaluation for verification',
        'Include evaluation in job applications',
        'Highlight relevant skills and experience'
      ];
      jobMarketImpact = 'Excellent job prospects with proper documentation';
    } else if (data.fieldOfStudy === 'Other' || !isHighDemandField) {
      recognitionStatus = 'evaluation-needed';
      nextSteps = [
        'Get detailed credential evaluation',
        'Consider additional certifications',
        'Network within your industry'
      ];
      jobMarketImpact = 'May require additional local certifications';
    }

    // Set evaluation agencies based on target country
    if (data.targetCountry === 'United States') {
      evaluationAgencies = ['WES (World Education Services)', 'ECES', 'SpanTran', 'Educational Credential Evaluators'];
    } else if (data.targetCountry === 'Canada') {
      evaluationAgencies = ['WES Canada', 'ICAS', 'CES', 'IQAS'];
    } else if (data.targetCountry === 'Australia') {
      evaluationAgencies = ['VETASSESS', 'Engineers Australia', 'ACEI'];
    }

    return {
      recognitionStatus,
      equivalentLevel,
      nextSteps,
      evaluationAgencies,
      estimatedCost,
      estimatedTime,
      additionalRequirements,
      jobMarketImpact
    };
  };

  const getStatusColor = (status: RecognitionResult['recognitionStatus']) => {
    switch (status) {
      case 'fully-recognized': return 'text-success-600 bg-success-50';
      case 'partially-recognized': return 'text-warning-600 bg-warning-50';
      case 'not-recognized': return 'text-error-600 bg-error-50';
      case 'evaluation-needed': return 'text-primary-600 bg-primary-50';
    }
  };

  const getStatusIcon = (status: RecognitionResult['recognitionStatus']) => {
    switch (status) {
      case 'fully-recognized': return <CheckCircle className="h-5 w-5 text-success-600" />;
      case 'partially-recognized': return <AlertTriangle className="h-5 w-5 text-warning-600" />;
      case 'not-recognized': return <XCircle className="h-5 w-5 text-error-600" />;
      case 'evaluation-needed': return <FileText className="h-5 w-5 text-primary-600" />;
    }
  };

  const getStatusText = (status: RecognitionResult['recognitionStatus']) => {
    switch (status) {
      case 'fully-recognized': return 'Fully Recognized';
      case 'partially-recognized': return 'Partially Recognized';
      case 'not-recognized': return 'Not Recognized';
      case 'evaluation-needed': return 'Evaluation Needed';
    }
  };

  const isFormValid = formData.homeCountry && formData.educationLevel && formData.fieldOfStudy && 
                     formData.targetCountry && formData.targetField;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Credential Recognition Checker
        </h1>
        <p className="text-xl text-text-tertiary max-w-3xl mx-auto">
          Understand if your foreign education and professional qualifications will be recognized 
          in your target country and learn the steps needed for credential evaluation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Globe className="h-5 w-5 mr-2 text-primary-600" />
              Educational Background
            </CardTitle>
            <CardDescription>
              Provide details about your education and professional background.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="homeCountry">Country of Education</Label>
              <Select value={formData.homeCountry} onValueChange={(value) => setFormData({...formData, homeCountry: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your country of education" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>{country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="educationLevel">Highest Education Level</Label>
              <Select value={formData.educationLevel} onValueChange={(value) => setFormData({...formData, educationLevel: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your education level" />
                </SelectTrigger>
                <SelectContent>
                  {educationLevels.map((level) => (
                    <SelectItem key={level} value={level}>{level}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fieldOfStudy">Field of Study</Label>
              <Select value={formData.fieldOfStudy} onValueChange={(value) => setFormData({...formData, fieldOfStudy: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your field of study" />
                </SelectTrigger>
                <SelectContent>
                  {fieldsOfStudy.map((field) => (
                    <SelectItem key={field} value={field}>{field}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="institution">Institution Name</Label>
              <Input
                id="institution"
                placeholder="Name of your university/institution"
                value={formData.institution}
                onChange={(e) => setFormData({...formData, institution: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="graduationYear">Graduation Year</Label>
              <Input
                id="graduationYear"
                placeholder="e.g., 2020"
                value={formData.graduationYear}
                onChange={(e) => setFormData({...formData, graduationYear: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetCountry">Target Country</Label>
              <Select value={formData.targetCountry} onValueChange={(value) => setFormData({...formData, targetCountry: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target country" />
                </SelectTrigger>
                <SelectContent>
                  {targetCountries.map((country) => (
                    <SelectItem key={country} value={country}>{country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetField">Target Job Field</Label>
              <Select value={formData.targetField} onValueChange={(value) => setFormData({...formData, targetField: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target job field" />
                </SelectTrigger>
                <SelectContent>
                  {fieldsOfStudy.map((field) => (
                    <SelectItem key={field} value={field}>{field}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hasTranscripts">Do you have official transcripts?</Label>
              <Select value={formData.hasTranscripts} onValueChange={(value) => setFormData({...formData, hasTranscripts: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes, official transcripts</SelectItem>
                  <SelectItem value="copies">Only photocopies</SelectItem>
                  <SelectItem value="no">No transcripts available</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="professionalExperience">Professional Experience (Optional)</Label>
              <Textarea
                id="professionalExperience"
                placeholder="Briefly describe your work experience in this field"
                value={formData.professionalExperience}
                onChange={(e) => setFormData({...formData, professionalExperience: e.target.value})}
                rows={3}
              />
            </div>

            <Button 
              onClick={checkCredentials} 
              disabled={!isFormValid || loading}
              className="w-full"
              size="lg"
            >
              {loading ? 'Checking Credentials...' : 'Check Recognition Status'}
              <FileText className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-6">
          {results ? (
            <>
              {/* Recognition Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    {getStatusIcon(results.recognitionStatus)}
                    <span className="ml-2">Recognition Status</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className={`p-4 rounded-lg ${getStatusColor(results.recognitionStatus)} mb-4`}>
                    <div className="flex items-center">
                      {getStatusIcon(results.recognitionStatus)}
                      <span className="ml-2 font-semibold text-lg">
                        {getStatusText(results.recognitionStatus)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm">
                      Equivalent Level: <span className="font-medium">{results.equivalentLevel}</span>
                    </p>
                  </div>
                  
                  {results.jobMarketImpact && (
                    <div className="p-3 bg-neutral-50 rounded-lg">
                      <p className="text-sm">
                        <span className="font-medium">Job Market Impact:</span> {results.jobMarketImpact}
                      </p>
                    </div>
                  )}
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

              {/* Evaluation Agencies */}
              {results.evaluationAgencies.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building className="h-5 w-5 mr-2 text-primary-600" />
                      Recommended Evaluation Agencies
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {results.evaluationAgencies.map((agency, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <span className="font-medium">{agency}</span>
                          <Button variant="outline" size="sm">
                            Visit Website
                            <ExternalLink className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Cost and Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle>Cost & Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center p-3 bg-neutral-50 rounded-lg">
                      <DollarSign className="h-5 w-5 text-primary-600 mr-2" />
                      <div>
                        <p className="text-sm text-text-muted">Estimated Cost</p>
                        <p className="font-semibold">{results.estimatedCost}</p>
                      </div>
                    </div>
                    <div className="flex items-center p-3 bg-neutral-50 rounded-lg">
                      <Clock className="h-5 w-5 text-primary-600 mr-2" />
                      <div>
                        <p className="text-sm text-text-muted">Processing Time</p>
                        <p className="font-semibold">{results.estimatedTime}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Requirements */}
              {results.additionalRequirements.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-warning-600" />
                      Additional Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {results.additionalRequirements.map((requirement, index) => (
                        <div key={index} className="flex items-center">
                          <div className="w-2 h-2 bg-warning-500 rounded-full mr-3"></div>
                          <p className="text-sm">{requirement}</p>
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
                <GraduationCap className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <p className="text-text-muted">
                  Fill out the form to check your credential recognition status
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Resources Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Helpful Resources</CardTitle>
          <CardDescription>
            Additional information and tools for credential recognition
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Document Preparation</h4>
              <p className="text-sm text-text-muted">How to gather and prepare required documents for evaluation</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Country-Specific Guides</h4>
              <p className="text-sm text-text-muted">Detailed guides for credential recognition in different countries</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Professional Associations</h4>
              <p className="text-sm text-text-muted">Find relevant professional bodies in your field</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
