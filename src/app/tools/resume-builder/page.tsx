'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, 
  Download,
  Eye,
  Plus,
  Trash2,
  Edit,
  Save,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Star,
  Briefcase,
  GraduationCap,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Globe
} from 'lucide-react';

interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  linkedIn: string;
  website: string;
  professionalSummary: string;
}

interface Experience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
}

interface Education {
  id: string;
  degree: string;
  school: string;
  location: string;
  graduationDate: string;
  gpa?: string;
  relevantCourses: string[];
}

interface Skill {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  category: 'Technical' | 'Language' | 'Soft Skills' | 'Tools';
}

interface ResumeData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: string[];
  certifications: string[];
}

interface Template {
  id: string;
  name: string;
  description: string;
  preview: string;
  style: 'modern' | 'classic' | 'creative' | 'minimal';
  atsOptimized: boolean;
  bestFor: string[];
}

const templates: Template[] = [
  {
    id: 'modern-tech',
    name: 'Modern Tech',
    description: 'Clean, modern design perfect for tech and startup roles',
    preview: '🖥️',
    style: 'modern',
    atsOptimized: true,
    bestFor: ['Software Engineer', 'Data Scientist', 'Product Manager', 'UX Designer']
  },
  {
    id: 'classic-professional',
    name: 'Classic Professional',
    description: 'Traditional format ideal for corporate and formal industries',
    preview: '📋',
    style: 'classic',
    atsOptimized: true,
    bestFor: ['Finance', 'Legal', 'Consulting', 'Healthcare', 'Government']
  },
  {
    id: 'creative-design',
    name: 'Creative Portfolio',
    description: 'Visually appealing design for creative professionals',
    preview: '🎨',
    style: 'creative',
    atsOptimized: false,
    bestFor: ['Graphic Designer', 'Artist', 'Photographer', 'Marketing', 'Media']
  },
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    description: 'Simple, clean layout that works for any industry',
    preview: '📄',
    style: 'minimal',
    atsOptimized: true,
    bestFor: ['All Industries', 'Career Changers', 'New Graduates', 'General Purpose']
  }
];

const sampleExperience: Experience = {
  id: '1',
  jobTitle: 'Software Engineer',
  company: 'Tech Company Inc.',
  location: 'Toronto, ON',
  startDate: '2022-01',
  endDate: '2024-01',
  current: false,
  description: [
    'Developed and maintained web applications using React and Node.js',
    'Collaborated with cross-functional teams to deliver features on time',
    'Implemented automated testing, reducing bugs by 30%',
    'Mentored junior developers and conducted code reviews'
  ]
};

export default function ResumeBuilderPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      city: '',
      country: '',
      linkedIn: '',
      website: '',
      professionalSummary: ''
    },
    experiences: [],
    education: [],
    skills: [],
    languages: [],
    certifications: []
  });
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [customSkillInputs, setCustomSkillInputs] = useState<Record<string, { name: string; level: string }>>({
    'Technical': { name: '', level: 'Intermediate' },
    'Language': { name: '', level: 'Intermediate' },
    'Soft Skills': { name: '', level: 'Intermediate' },
    'Tools': { name: '', level: 'Intermediate' }
  });
  const [isDownloading, setIsDownloading] = useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);

  // Load data from localStorage on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('resumeBuilderData');
      const savedStep = localStorage.getItem('resumeBuilderStep');
      const savedTemplate = localStorage.getItem('resumeBuilderTemplate');
      
      if (savedData) {
        try {
          setResumeData(JSON.parse(savedData));
        } catch (error) {
          console.error('Error loading saved resume data:', error);
        }
      }
      
      if (savedStep) {
        setCurrentStep(parseInt(savedStep));
      }
      
      if (savedTemplate) {
        setSelectedTemplate(savedTemplate);
      }
    }
  }, []);

  // Save data to localStorage whenever resumeData changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
    }
  }, [resumeData]);

  // Save current step to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('resumeBuilderStep', currentStep.toString());
    }
  }, [currentStep]);

  // Save selected template to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('resumeBuilderTemplate', selectedTemplate);
    }
  }, [selectedTemplate]);

  const steps = [
    { title: 'Choose Template', icon: FileText },
    { title: 'Personal Info', icon: User },
    { title: 'Experience', icon: Briefcase },
    { title: 'Education', icon: GraduationCap },
    { title: 'Skills', icon: Star },
    { title: 'Review & Download', icon: Download }
  ];

  const handlePersonalInfoChange = (field: keyof PersonalInfo, value: string) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const addExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ['']
    };
    setEditingExperience(newExperience);
  };

  const saveExperience = () => {
    if (!editingExperience) return;
    
    const isNew = !resumeData.experiences.find(exp => exp.id === editingExperience.id);
    
    if (isNew) {
      setResumeData(prev => ({
        ...prev,
        experiences: [...prev.experiences, editingExperience]
      }));
    } else {
      setResumeData(prev => ({
        ...prev,
        experiences: prev.experiences.map(exp => 
          exp.id === editingExperience.id ? editingExperience : exp
        )
      }));
    }
    
    setEditingExperience(null);
  };

  const deleteExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: '',
      school: '',
      location: '',
      graduationDate: '',
      gpa: '',
      relevantCourses: ['']
    };
    setEditingEducation(newEducation);
  };

  const saveEducation = () => {
    if (!editingEducation) return;
    
    const isNew = !resumeData.education.find(edu => edu.id === editingEducation.id);
    
    if (isNew) {
      setResumeData(prev => ({
        ...prev,
        education: [...prev.education, editingEducation]
      }));
    } else {
      setResumeData(prev => ({
        ...prev,
        education: prev.education.map(edu => 
          edu.id === editingEducation.id ? editingEducation : edu
        )
      }));
    }
    
    setEditingEducation(null);
  };

  const deleteEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addSkill = (name: string, level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert', category: 'Technical' | 'Language' | 'Soft Skills' | 'Tools') => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name,
      level,
      category
    };
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
  };

  const deleteSkill = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.id !== id)
    }));
  };

  const addCustomSkill = (category: 'Technical' | 'Language' | 'Soft Skills' | 'Tools') => {
    const skillInput = customSkillInputs[category];
    if (!skillInput.name.trim()) return;
    
    // Check if skill already exists
    const skillExists = resumeData.skills.some(skill => 
      skill.name.toLowerCase() === skillInput.name.toLowerCase()
    );
    
    if (skillExists) return;
    
    addSkill(skillInput.name.trim(), skillInput.level as any, category);
    
    // Clear the input
    setCustomSkillInputs(prev => ({
      ...prev,
      [category]: { name: '', level: 'Intermediate' }
    }));
  };

  const updateCustomSkillInput = (category: string, field: 'name' | 'level', value: string) => {
    setCustomSkillInputs(prev => ({
      ...prev,
      [category]: { ...prev[category], [field]: value }
    }));
  };

  const clearAllData = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('resumeBuilderData');
      localStorage.removeItem('resumeBuilderStep');
      localStorage.removeItem('resumeBuilderTemplate');
      
      // Reset all state
      setCurrentStep(0);
      setSelectedTemplate('');
      setResumeData({
        personalInfo: {
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          city: '',
          country: '',
          linkedIn: '',
          website: '',
          professionalSummary: ''
        },
        experiences: [],
        education: [],
        skills: [],
        languages: [],
        certifications: []
      });
      setEditingExperience(null);
      setEditingEducation(null);
      setCustomSkillInputs({
        'Technical': { name: '', level: 'Intermediate' },
        'Language': { name: '', level: 'Intermediate' },
        'Soft Skills': { name: '', level: 'Intermediate' },
        'Tools': { name: '', level: 'Intermediate' }
      });
    }
  };

  const downloadPDF = async () => {
    if (!resumeRef.current) return;
    
    setIsDownloading(true);
    try {
      const { jsPDF } = await import('jspdf');
      const html2canvas = (await import('html2canvas')).default;
      
      const element = resumeRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: element.scrollWidth,
        height: element.scrollHeight,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      const fileName = `${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Resume.pdf` || 'Resume.pdf';
      pdf.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const downloadWord = () => {
    if (!resumeRef.current) return;
    
    const element = resumeRef.current;
    const htmlContent = element.innerHTML;
    
    const wordDocument = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' 
            xmlns:w='urn:schemas-microsoft-com:office:word' 
            xmlns='http://www.w3.org/TR/REC-html40'>
        <head>
          <meta charset='utf-8'>
          <title>Resume</title>
          <style>
            body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; }
            .resume-header { text-align: center; border-bottom: 1px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
            .resume-section { margin-bottom: 20px; }
            .section-title { font-weight: bold; font-size: 14px; border-bottom: 1px solid #000; margin-bottom: 10px; text-transform: uppercase; }
            .job-header { display: flex; justify-content: space-between; font-weight: bold; }
            .company-info { font-style: italic; }
            ul { margin: 5px 0; padding-left: 20px; }
            .skills-section { display: flex; flex-wrap: wrap; }
            .skill-category { margin-right: 20px; margin-bottom: 10px; }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `;
    
    const blob = new Blob([wordDocument], {
      type: 'application/msword'
    });
    
    const fileName = `${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Resume.doc` || 'Resume.doc';
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const openFullPreview = () => {
    if (!resumeRef.current) return;
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Resume Preview</title>
            <style>
              body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; background: white; }
              @media print { body { margin: 0; } }
            </style>
          </head>
          <body>
            ${resumeRef.current.innerHTML}
            <script>
              window.onload = function() {
                window.print();
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return selectedTemplate !== '';
      case 1: return resumeData.personalInfo.firstName && resumeData.personalInfo.lastName && resumeData.personalInfo.email;
      case 2: return resumeData.experiences.length > 0;
      case 3: return true; // Education is optional, users can skip
      case 4: return resumeData.skills.length > 0;
      default: return true;
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 0: // Template Selection
        return (
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">Choose Your Resume Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {templates.map((template) => (
                <Card 
                  key={template.id}
                  className={`cursor-pointer transition-all border-2 hover:shadow-lg ${
                    selectedTemplate === template.id 
                      ? 'border-primary-500 bg-primary-50' 
                      : 'border-neutral-200 hover:border-primary-300'
                  }`}
                  onClick={() => {
                    setSelectedTemplate(template.id);
                    // Automatically move to next step after selecting template
                    setTimeout(() => {
                      setCurrentStep(1);
                    }, 300); // Small delay for visual feedback
                  }}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="text-4xl mb-2">{template.preview}</div>
                      {template.atsOptimized && (
                        <Badge className="bg-success-100 text-success-800">ATS Optimized</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="text-sm text-text-muted">
                        <strong>Style:</strong> {template.style}
                      </div>
                      <div className="text-sm text-text-muted">
                        <strong>Best for:</strong> {template.bestFor.join(', ')}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 1: // Personal Information
        return (
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">First Name *</label>
                <Input
                  value={resumeData.personalInfo.firstName}
                  onChange={(e) => handlePersonalInfoChange('firstName', e.target.value)}
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Last Name *</label>
                <Input
                  value={resumeData.personalInfo.lastName}
                  onChange={(e) => handlePersonalInfoChange('lastName', e.target.value)}
                  placeholder="Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Email *</label>
                <Input
                  type="email"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                  placeholder="john.doe@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Phone</label>
                <Input
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">City</label>
                <Input
                  value={resumeData.personalInfo.city}
                  onChange={(e) => handlePersonalInfoChange('city', e.target.value)}
                  placeholder="Toronto"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Country</label>
                <Input
                  value={resumeData.personalInfo.country}
                  onChange={(e) => handlePersonalInfoChange('country', e.target.value)}
                  placeholder="Canada"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">LinkedIn</label>
                <Input
                  value={resumeData.personalInfo.linkedIn}
                  onChange={(e) => handlePersonalInfoChange('linkedIn', e.target.value)}
                  placeholder="linkedin.com/in/johndoe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Website/Portfolio</label>
                <Input
                  value={resumeData.personalInfo.website}
                  onChange={(e) => handlePersonalInfoChange('website', e.target.value)}
                  placeholder="johndoe.com"
                />
              </div>
            </div>
            <div className="mt-6">
              <label className="block text-sm font-medium text-text-primary mb-2">Professional Summary</label>
              <textarea
                className="w-full p-3 border border-neutral-300 rounded-lg resize-y min-h-[120px] focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                value={resumeData.personalInfo.professionalSummary}
                onChange={(e) => handlePersonalInfoChange('professionalSummary', e.target.value)}
                placeholder="Write a brief summary of your professional background, key skills, and career objectives..."
              />
            </div>
          </div>
        );

      case 2: // Experience
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-text-primary">Work Experience</h2>
              <Button onClick={addExperience}>
                <Plus className="h-4 w-4 mr-2" />
                Add Experience
              </Button>
            </div>

            {editingExperience && (
              <Card className="mb-6 border-primary-300">
                <CardHeader>
                  <CardTitle>
                    {resumeData.experiences.find(exp => exp.id === editingExperience.id) ? 'Edit Experience' : 'Add Experience'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">Job Title</label>
                      <Input
                        value={editingExperience.jobTitle}
                        onChange={(e) => setEditingExperience({ ...editingExperience, jobTitle: e.target.value })}
                        placeholder="Software Engineer"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">Company</label>
                      <Input
                        value={editingExperience.company}
                        onChange={(e) => setEditingExperience({ ...editingExperience, company: e.target.value })}
                        placeholder="Tech Company Inc."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">Location</label>
                      <Input
                        value={editingExperience.location}
                        onChange={(e) => setEditingExperience({ ...editingExperience, location: e.target.value })}
                        placeholder="Toronto, ON"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">Start Date</label>
                      <Input
                        type="month"
                        value={editingExperience.startDate}
                        onChange={(e) => setEditingExperience({ ...editingExperience, startDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">End Date</label>
                      <Input
                        type="month"
                        value={editingExperience.endDate}
                        onChange={(e) => setEditingExperience({ ...editingExperience, endDate: e.target.value })}
                        disabled={editingExperience.current}
                      />
                    </div>
                    <div className="flex items-center pt-6">
                      <input
                        type="checkbox"
                        id="current-job"
                        checked={editingExperience.current}
                        onChange={(e) => setEditingExperience({ 
                          ...editingExperience, 
                          current: e.target.checked,
                          endDate: e.target.checked ? '' : editingExperience.endDate
                        })}
                        className="mr-2"
                      />
                      <label htmlFor="current-job" className="text-sm text-text-primary">
                        Current position
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Job Description</label>
                    <div className="space-y-2">
                      {editingExperience.description.map((desc, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Input
                            value={desc}
                            onChange={(e) => {
                              const newDescription = [...editingExperience.description];
                              newDescription[index] = e.target.value;
                              setEditingExperience({ ...editingExperience, description: newDescription });
                            }}
                            placeholder="• Accomplished X by implementing Y which led to Z"
                          />
                          {editingExperience.description.length > 1 && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                const newDescription = editingExperience.description.filter((_, i) => i !== index);
                                setEditingExperience({ ...editingExperience, description: newDescription });
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingExperience({
                            ...editingExperience,
                            description: [...editingExperience.description, '']
                          });
                        }}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Bullet Point
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button onClick={saveExperience}>
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" onClick={() => setEditingExperience(null)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="space-y-4">
              {resumeData.experiences.map((experience) => (
                <Card key={experience.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-text-primary break-words">{experience.jobTitle}</h3>
                        <p className="text-text-tertiary break-words">{experience.company} • {experience.location}</p>
                        <p className="text-sm text-text-muted">
                          {experience.startDate} - {experience.current ? 'Present' : experience.endDate}
                        </p>
                        <ul className="mt-2 text-sm text-text-tertiary space-y-1">
                          {experience.description.filter(desc => desc.trim()).map((desc, index) => (
                            <li key={index} className="flex items-start">
                              <span className="mr-2 text-text-tertiary flex-shrink-0">•</span>
                              <span className="break-words">{desc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex space-x-2 ml-4 flex-shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingExperience(experience)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteExperience(experience.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {resumeData.experiences.length === 0 && !editingExperience && (
              <Card className="border-dashed border-2 border-neutral-300">
                <CardContent className="p-12 text-center">
                  <Briefcase className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                  <p className="text-text-muted mb-4">No work experience added yet</p>
                  <Button onClick={addExperience}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Experience
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 3: // Education
        return (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-text-primary">Education</h2>
              <Button onClick={addEducation}>
                <Plus className="h-4 w-4 mr-2" />
                Add Education
              </Button>
            </div>

            {editingEducation && (
              <Card className="mb-6 border-primary-300">
                <CardHeader>
                  <CardTitle>
                    {resumeData.education.find(edu => edu.id === editingEducation.id) ? 'Edit Education' : 'Add Education'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">Degree/Program</label>
                      <Input
                        value={editingEducation.degree}
                        onChange={(e) => setEditingEducation({ ...editingEducation, degree: e.target.value })}
                        placeholder="Bachelor of Computer Science"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">School/Institution</label>
                      <Input
                        value={editingEducation.school}
                        onChange={(e) => setEditingEducation({ ...editingEducation, school: e.target.value })}
                        placeholder="University of Toronto"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">Location</label>
                      <Input
                        value={editingEducation.location}
                        onChange={(e) => setEditingEducation({ ...editingEducation, location: e.target.value })}
                        placeholder="Toronto, ON"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">Graduation Date</label>
                      <Input
                        type="month"
                        value={editingEducation.graduationDate}
                        onChange={(e) => setEditingEducation({ ...editingEducation, graduationDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">GPA (Optional)</label>
                      <Input
                        value={editingEducation.gpa || ''}
                        onChange={(e) => setEditingEducation({ ...editingEducation, gpa: e.target.value })}
                        placeholder="3.8/4.0"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Relevant Courses</label>
                    <div className="space-y-2">
                      {editingEducation.relevantCourses.map((course, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Input
                            value={course}
                            onChange={(e) => {
                              const newCourses = [...editingEducation.relevantCourses];
                              newCourses[index] = e.target.value;
                              setEditingEducation({ ...editingEducation, relevantCourses: newCourses });
                            }}
                            placeholder="Data Structures, Algorithms, Database Systems"
                          />
                          {editingEducation.relevantCourses.length > 1 && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                const newCourses = editingEducation.relevantCourses.filter((_, i) => i !== index);
                                setEditingEducation({ ...editingEducation, relevantCourses: newCourses });
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditingEducation({
                            ...editingEducation,
                            relevantCourses: [...editingEducation.relevantCourses, '']
                          });
                        }}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Course
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button onClick={saveEducation}>
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" onClick={() => setEditingEducation(null)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="space-y-4">
              {resumeData.education.map((education) => (
                <Card key={education.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-text-primary break-words">{education.degree}</h3>
                        <p className="text-text-tertiary break-words">{education.school} • {education.location}</p>
                        <p className="text-sm text-text-muted">
                          Graduated: {education.graduationDate}
                          {education.gpa && ` • GPA: ${education.gpa}`}
                        </p>
                        {education.relevantCourses.filter(course => course.trim()).length > 0 && (
                          <div className="mt-2">
                            <p className="text-sm text-text-tertiary break-words">
                              <span className="font-medium">Relevant Courses: </span>
                              {education.relevantCourses.filter(course => course.trim()).join(', ')}
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="flex space-x-2 ml-4 flex-shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingEducation(education)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteEducation(education.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {resumeData.education.length === 0 && !editingEducation && (
            <Card className="border-dashed border-2 border-neutral-300">
              <CardContent className="p-12 text-center">
                <GraduationCap className="h-12 w-12 text-neutral-400 mx-auto mb-4" />
                  <p className="text-text-muted mb-2">No education added yet</p>
                  <p className="text-sm text-text-tertiary mb-4">
                    Add your educational background to strengthen your resume
                  </p>
                  <Button onClick={addEducation}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Education
                  </Button>
              </CardContent>
            </Card>
            )}
          </div>
        );

      case 4: // Skills
        return (
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">Skills & Expertise</h2>
            
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Add Quick Skills</CardTitle>
                <CardDescription>Click to add common technical skills for your field</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {['JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Git', 'Docker', 'AWS'].map(skill => (
                    <Button
                      key={skill}
                      variant="outline"
                      size="sm"
                      onClick={() => addSkill(skill, 'Intermediate', 'Technical')}
                      disabled={resumeData.skills.some(s => s.name === skill)}
                    >
                      {skill}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Technical', 'Language', 'Soft Skills', 'Tools'].map(category => (
                <Card key={category}>
                  <CardHeader>
                    <CardTitle className="text-lg">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Add skill form */}
                      <div className="space-y-3 p-3 bg-neutral-50 rounded-lg">
                        <div className="space-y-2">
                          <Input
                            placeholder={`Add ${category.toLowerCase()} skill...`}
                            value={customSkillInputs[category]?.name || ''}
                            onChange={(e) => updateCustomSkillInput(category, 'name', e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                addCustomSkill(category as any);
                              }
                            }}
                          />
                          <div className="flex items-center gap-2">
                            <Select
                              value={customSkillInputs[category]?.level || 'Intermediate'}
                              onValueChange={(value) => updateCustomSkillInput(category, 'level', value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Beginner">Beginner</SelectItem>
                                <SelectItem value="Intermediate">Intermediate</SelectItem>
                                <SelectItem value="Advanced">Advanced</SelectItem>
                                <SelectItem value="Expert">Expert</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button
                              size="sm"
                              onClick={() => addCustomSkill(category as any)}
                              disabled={!customSkillInputs[category]?.name.trim()}
                            >
                              <Plus className="h-4 w-4 mr-1" />
                              Add
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Skills list */}
                    <div className="space-y-2">
                      {resumeData.skills
                        .filter(skill => skill.category === category)
                        .map(skill => (
                            <div key={skill.id} className="flex items-center justify-between p-2 bg-white border rounded">
                            <span className="text-sm font-medium break-words flex-1 min-w-0">{skill.name}</span>
                              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                            <Badge variant="outline" className="text-xs">
                              {skill.level}
                            </Badge>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => deleteSkill(skill.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                          </div>
                        ))}
                      {resumeData.skills.filter(skill => skill.category === category).length === 0 && (
                        <p className="text-sm text-text-muted text-center py-4">
                          No {category.toLowerCase()} skills added yet
                        </p>
                      )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 5: // Review & Download
        return (
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-6">Review & Download Your Resume</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Download Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Download Your Resume</CardTitle>
                  <CardDescription>
                    Your resume is ready! Download it in your preferred format.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={downloadPDF}
                    disabled={isDownloading}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    {isDownloading ? 'Generating PDF...' : 'Download PDF'}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={downloadWord}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Word (.doc)
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={openFullPreview}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Open Full Preview
                  </Button>
                </CardContent>
              </Card>

              {/* Resume Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Resume Summary</CardTitle>
                  <CardDescription>
                    Overview of your completed resume
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-primary-600">{resumeData.experiences.length}</div>
                      <div className="text-sm text-text-muted">Work Experience</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{resumeData.education.length}</div>
                      <div className="text-sm text-text-muted">Education</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{resumeData.skills.length}</div>
                      <div className="text-sm text-text-muted">Skills</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">
                        {templates.find(t => t.id === selectedTemplate)?.atsOptimized ? 'Yes' : 'No'}
                      </div>
                      <div className="text-sm text-text-muted">ATS Optimized</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 pt-4 border-t">
                    <div className="flex justify-between">
                      <span className="text-text-muted">Template:</span>
                      <span className="font-medium">{templates.find(t => t.id === selectedTemplate)?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Completion:</span>
                      <Badge className="bg-success-100 text-success-800">100%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tips and Next Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <Card className="bg-primary-50 border-primary-200">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-primary-800 mb-2">ATS Optimized Format</h4>
                      <p className="text-sm text-primary-700">
                        Your resume uses a clean, professional format that's optimized for Applicant Tracking Systems (ATS) used by most employers.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <Star className="h-6 w-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-green-800 mb-2">Next Steps</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Tailor your resume for each job application</li>
                        <li>• Keep your resume updated with new experiences</li>
                        <li>• Consider creating a matching cover letter</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Hidden resume for PDF generation */}
            <div className="hidden">
              <div ref={resumeRef} className="p-8 font-serif bg-white" style={{ fontFamily: 'Times, serif', fontSize: '11px', lineHeight: '1.4', maxWidth: '8.5in', margin: '0 auto' }}>
                {/* Header */}
                <div className="text-center mb-4">
                  <h1 className="text-2xl font-bold tracking-wide mb-2" style={{ fontSize: '18px', letterSpacing: '2px' }}>
                    {resumeData.personalInfo.firstName.toUpperCase()} {resumeData.personalInfo.lastName.toUpperCase()}
                  </h1>
                  <div className="flex justify-center items-center gap-4 text-xs">
                    {resumeData.personalInfo.phone && (
                      <span>{resumeData.personalInfo.phone}</span>
                    )}
                    {resumeData.personalInfo.email && (
                      <>
                        {resumeData.personalInfo.phone && <span>|</span>}
                        <span>{resumeData.personalInfo.email}</span>
                      </>
                    )}
                    {resumeData.personalInfo.linkedIn && (
                      <>
                        <span>|</span>
                        <span>{resumeData.personalInfo.linkedIn}</span>
                      </>
                    )}
                    {resumeData.personalInfo.website && (
                      <>
                        <span>|</span>
                        <span>{resumeData.personalInfo.website}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Education Section */}
                {resumeData.education.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-3">
                      Education
                    </h2>
                    {resumeData.education.map(edu => (
                      <div key={edu.id} className="mb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="font-bold">{edu.school}</div>
                            <div className="italic text-xs">
                              {edu.degree}
                              {edu.gpa && ` - GPA: ${edu.gpa}`}
                            </div>
                          </div>
                          <div className="text-right text-xs">
                            <div>{edu.location}</div>
                            <div>{edu.graduationDate}</div>
                          </div>
                        </div>
                        {edu.relevantCourses.filter(course => course.trim()).length > 0 && (
                          <div className="text-xs mt-1">
                            <strong>Relevant Courses:</strong> {edu.relevantCourses.filter(course => course.trim()).join(', ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Experience Section */}
                {resumeData.experiences.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-3">
                      Experience
                    </h2>
                    {resumeData.experiences.map(exp => (
                      <div key={exp.id} className="mb-3">
                        <div className="flex justify-between items-start mb-1">
                          <div className="font-bold">{exp.jobTitle}</div>
                          <div className="text-xs">
                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                          </div>
                        </div>
                        <div className="italic text-xs mb-2">
                          {exp.company}, {exp.location}
                        </div>
                        {exp.description.filter(desc => desc.trim()).length > 0 && (
                          <ul className="text-xs space-y-1 ml-4">
                            {exp.description.filter(desc => desc.trim()).map((desc, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="mr-2 flex-shrink-0">•</span>
                                <span className="break-words">{desc}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Technical Skills Section */}
                {resumeData.skills.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-3">
                      Technical Skills
                    </h2>
                    <div className="space-y-1 text-xs">
                      {['Technical', 'Tools', 'Language'].map(category => {
                        const categorySkills = resumeData.skills.filter(skill => skill.category === category);
                        if (categorySkills.length === 0) return null;
                        
                        const categoryName = category === 'Technical' ? 'Languages' : 
                                           category === 'Tools' ? 'Frameworks & Tools' : 
                                           category === 'Language' ? 'Languages' : category;
                        
                        return (
                          <div key={category}>
                            <span className="font-bold">{categoryName}:</span>{' '}
                            {categorySkills.map(skill => skill.name).join(', ')}
                          </div>
                        );
                      })}
                      
                      {/* Soft Skills */}
                      {resumeData.skills.filter(skill => skill.category === 'Soft Skills').length > 0 && (
                        <div>
                          <span className="font-bold">Soft Skills:</span>{' '}
                          {resumeData.skills.filter(skill => skill.category === 'Soft Skills').map(skill => skill.name).join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Professional Summary */}
                {resumeData.personalInfo.professionalSummary && (
                  <div className="mb-4">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-1 mb-3">
                      Professional Summary
                    </h2>
                    <p className="text-xs leading-relaxed">
                      {resumeData.personalInfo.professionalSummary}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-primary-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-text-primary">Resume Builder</h1>
                <p className="text-sm text-text-tertiary">
                  Create a professional resume tailored for the North American job market
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllData}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All Data
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:h-screen">
        {/* Left Sidebar - Steps */}
        <div className="w-full lg:w-80 bg-white border-r border-gray-200 lg:overflow-y-auto">
          <div className="p-4 lg:p-6">
            <h2 className="text-lg font-semibold text-text-primary mb-4 lg:mb-6">Build Your Resume</h2>
            
            {/* Horizontal Progress Steps on Mobile, Vertical on Desktop */}
            <div className="lg:space-y-4">
              {/* Mobile: Horizontal scrollable steps */}
              <div className="lg:hidden overflow-x-auto pb-4">
                <div className="flex space-x-4 min-w-max">
                  {steps.map((step, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all whitespace-nowrap ${
                        index === currentStep 
                          ? 'border-primary-500 bg-primary-50' 
                          : index < currentStep
                          ? 'border-green-500 bg-green-50'
                          : 'border-neutral-200 hover:border-primary-300'
                      }`}
                      onClick={() => {
                        if (index <= currentStep || index === currentStep + 1) {
                          setCurrentStep(index);
                        }
                      }}
                    >
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                        index === currentStep 
                          ? 'border-primary-500 bg-primary-500 text-white' 
                          : index < currentStep
                          ? 'border-green-500 bg-green-500 text-white'
                          : 'border-neutral-300 bg-white text-neutral-400'
                      }`}>
                        {index < currentStep ? (
                          <CheckCircle className="h-4 w-4 text-white" />
                        ) : (
                          <step.icon className="h-4 w-4 text-black" />
                        )}
                      </div>
                      <div className="ml-3">
                        <div className={`text-sm font-medium ${
                          index === currentStep ? 'text-primary-600' : 
                          index < currentStep ? 'text-green-600' : 'text-neutral-600'
                        }`}>
                          {step.title}
                        </div>
                        <div className="text-xs text-text-muted">
                          {index + 1}/{steps.length}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop: Vertical steps */}
              <div className="hidden lg:block space-y-4">
                {steps.map((step, index) => (
                  <div 
                    key={index} 
                    className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      index === currentStep 
                        ? 'border-primary-500 bg-primary-50' 
                        : index < currentStep
                        ? 'border-green-500 bg-green-50'
                        : 'border-neutral-200 hover:border-primary-300'
                    }`}
                    onClick={() => {
                      if (index <= currentStep || index === currentStep + 1) {
                        setCurrentStep(index);
                      }
                    }}
                  >
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      index === currentStep 
                        ? 'border-primary-500 bg-primary-500 text-white' 
                        : index < currentStep
                        ? 'border-green-500 bg-green-500 text-white'
                        : 'border-neutral-300 bg-white text-neutral-400'
                    }`}>
                      {index < currentStep ? (
                        <CheckCircle className="h-5 w-5 text-white" />
                      ) : (
                        <step.icon className="h-5 w-5 text-black" />
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <div className={`font-medium ${
                        index === currentStep ? 'text-primary-600' : 
                        index < currentStep ? 'text-green-600' : 'text-neutral-600'
                      }`}>
                        {step.title}
                      </div>
                      <div className="text-xs text-text-muted">
                        Step {index + 1} of {steps.length}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="mt-4 lg:mt-6 flex lg:flex-col space-x-3 lg:space-x-0 lg:space-y-3">
              <Button
                variant="outline"
                className="flex-1 lg:w-full"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>

              <Button
                className="flex-1 lg:w-full"
                onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                disabled={currentStep === steps.length - 1 || !canProceed()}
              >
                {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Step Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 lg:p-8">
              {/* Mobile Resume Preview Toggle */}
              <div className="lg:hidden mb-4">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setIsPreviewMode(!isPreviewMode)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  {isPreviewMode ? 'Hide Preview' : 'Show Resume Preview'}
                </Button>
              </div>

              {/* Mobile Resume Preview */}
              {isPreviewMode && (
                <Card className="lg:hidden mb-6 border-primary-200">
                  <CardHeader>
                    <CardTitle className="text-lg">Resume Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
                      <div className="p-4 font-serif text-xs" style={{ fontFamily: 'Times, serif', lineHeight: '1.3' }}>
                        {/* Header */}
                        <div className="text-center mb-3">
                          <h1 className="text-sm font-bold tracking-wide mb-1 break-words">
                            {resumeData.personalInfo.firstName.toUpperCase()} {resumeData.personalInfo.lastName.toUpperCase()}
                          </h1>
                          <div className="flex justify-center items-center gap-2 text-xs flex-wrap px-2">
                            {resumeData.personalInfo.phone && (
                              <span className="break-words">{resumeData.personalInfo.phone}</span>
                            )}
                            {resumeData.personalInfo.email && (
                              <>
                                {resumeData.personalInfo.phone && <span>|</span>}
                                <span className="break-all text-xs overflow-hidden">{resumeData.personalInfo.email}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Education Section */}
                        {resumeData.education.length > 0 && (
                          <div className="mb-3">
                            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                              Education
                            </h2>
                            {resumeData.education.slice(0, 1).map(edu => (
                              <div key={edu.id} className="mb-2">
                                <div className="font-bold text-xs break-words">{edu.school}</div>
                                <div className="italic text-xs break-words">{edu.degree}</div>
                              </div>
                            ))}
                            {resumeData.education.length > 1 && (
                              <div className="text-xs text-gray-500">
                                +{resumeData.education.length - 1} more
                              </div>
                            )}
                          </div>
                        )}

                        {/* Experience Section */}
                        {resumeData.experiences.length > 0 && (
                          <div className="mb-3">
                            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                              Experience
                            </h2>
                            {resumeData.experiences.slice(0, 1).map(exp => (
                              <div key={exp.id} className="mb-2">
                                <div className="font-bold text-xs break-words">{exp.jobTitle}</div>
                                <div className="italic text-xs break-words">{exp.company}</div>
                              </div>
                            ))}
                            {resumeData.experiences.length > 1 && (
                              <div className="text-xs text-gray-500">
                                +{resumeData.experiences.length - 1} more positions
                              </div>
                            )}
                          </div>
                        )}

                        {/* Skills Preview */}
                        {resumeData.skills.length > 0 && (
                          <div className="mb-3">
                            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                              Skills
                            </h2>
                            <div className="text-xs break-words">
                              {resumeData.skills.slice(0, 5).map(skill => skill.name).join(', ')}
                              {resumeData.skills.length > 5 && ` +${resumeData.skills.length - 5} more`}
                            </div>
                          </div>
                        )}

                        {!resumeData.personalInfo.firstName && !resumeData.personalInfo.lastName && (
                          <div className="text-center py-6 text-gray-400">
                            <FileText className="h-6 w-6 mx-auto mb-2" />
                            <p className="text-xs">Start building your resume</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="min-h-[400px] lg:min-h-[600px]">
                <CardContent className="p-4 lg:p-8">
                  {getStepContent()}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Sidebar - Resume Preview - Hidden on mobile */}
          <div className="hidden lg:block w-96 bg-white border-l border-gray-200 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Resume Preview</h3>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsPreviewMode(!isPreviewMode)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {currentStep === steps.length - 1 && (
                    <Button
                      size="sm"
                      onClick={downloadPDF}
                      disabled={isDownloading}
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
                {/* Mini Resume Preview */}
                <div className="p-4 font-serif text-xs" style={{ fontFamily: 'Times, serif', lineHeight: '1.3' }}>
                  {/* Header */}
                  <div className="text-center mb-3">
                    <h1 className="text-sm font-bold tracking-wide mb-1 break-words px-2">
                      {resumeData.personalInfo.firstName.toUpperCase()} {resumeData.personalInfo.lastName.toUpperCase()}
                    </h1>
                    <div className="flex justify-center items-center gap-2 text-xs flex-wrap px-2">
                      {resumeData.personalInfo.phone && (
                        <span className="break-words">{resumeData.personalInfo.phone}</span>
                      )}
                      {resumeData.personalInfo.email && (
                        <>
                          {resumeData.personalInfo.phone && <span>|</span>}
                          <span className="break-all text-xs overflow-hidden">{resumeData.personalInfo.email}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Education Section */}
                  {resumeData.education.length > 0 && (
                    <div className="mb-3">
                      <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                        Education
                      </h2>
                      {resumeData.education.slice(0, 2).map(edu => (
                        <div key={edu.id} className="mb-2">
                          <div className="flex justify-between items-start">
                            <div className="flex-1 min-w-0">
                              <div className="font-bold text-xs break-words">{edu.school}</div>
                              <div className="italic text-xs break-words">{edu.degree}</div>
                            </div>
                            <div className="text-right text-xs ml-2 flex-shrink-0">
                              <div className="break-words">{edu.location}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                      {resumeData.education.length > 2 && (
                        <div className="text-xs text-gray-500">
                          +{resumeData.education.length - 2} more
                        </div>
                      )}
                    </div>
                  )}

                  {/* Experience Section */}
                  {resumeData.experiences.length > 0 && (
                    <div className="mb-3">
                      <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                        Experience
                      </h2>
                      {resumeData.experiences.slice(0, 2).map(exp => (
                        <div key={exp.id} className="mb-2">
                          <div className="flex justify-between items-start mb-1">
                            <div className="font-bold text-xs flex-1 min-w-0 break-words">{exp.jobTitle}</div>
                            <div className="text-xs ml-2 flex-shrink-0">
                              {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                            </div>
                          </div>
                          <div className="italic text-xs mb-1 break-words">
                            {exp.company}
                          </div>
                        </div>
                      ))}
                      {resumeData.experiences.length > 2 && (
                        <div className="text-xs text-gray-500">
                          +{resumeData.experiences.length - 2} more positions
                        </div>
                      )}
                    </div>
                  )}

                  {/* Skills Section */}
                  {resumeData.skills.length > 0 && (
                    <div className="mb-3">
                      <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-1 mb-2">
                        Skills
                      </h2>
                      <div className="text-xs break-words">
                        {resumeData.skills.slice(0, 8).map(skill => skill.name).join(', ')}
                        {resumeData.skills.length > 8 && ` +${resumeData.skills.length - 8} more`}
                      </div>
                    </div>
                  )}

                  {!resumeData.personalInfo.firstName && !resumeData.personalInfo.lastName && (
                    <div className="text-center py-8 text-gray-400">
                      <FileText className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-xs">Start building your resume</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Resume Stats */}
              {(resumeData.personalInfo.firstName || resumeData.personalInfo.lastName) && (
                <Card className="mt-4">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-3">Resume Statistics</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-muted">Experience:</span>
                        <span className="font-medium">{resumeData.experiences.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Education:</span>
                        <span className="font-medium">{resumeData.education.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Skills:</span>
                        <span className="font-medium">{resumeData.skills.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-muted">Completion:</span>
                        <span className="font-medium">{Math.round((currentStep / (steps.length - 1)) * 100)}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
