import connectDB from './mongodb';
import Guide from '@/models/Guide';
import ChecklistItem from '@/models/ChecklistItem';
import { slugify } from './utils';

const sampleGuides = [
  {
    title: 'Complete Guide to Getting Your First Job in Canada',
    description: 'Everything you need to know about finding employment as a newcomer to Canada, from resume tips to interview strategies.',
    category: 'employment',
    country: 'CA',
    tags: ['job search', 'resume', 'interview', 'networking', 'work permit'],
    author: 'Sarah Thompson',
    readTime: 15,
    content: `
      <h2>Getting Started with Your Job Search</h2>
      <p>Finding your first job in Canada can be challenging, but with the right approach, you can increase your chances of success significantly.</p>
      
      <h3>1. Understand the Canadian Job Market</h3>
      <p>The Canadian job market values local experience, but as a newcomer, you can highlight your international experience and unique skills.</p>
      
      <h3>2. Tailor Your Resume</h3>
      <p>Canadian resumes follow specific formats. Here are key elements:</p>
      <ul>
        <li>Keep it to 1-2 pages maximum</li>
        <li>Include a professional summary at the top</li>
        <li>Use action verbs and quantify achievements</li>
        <li>Don't include personal information like age or photo</li>
      </ul>
      
      <h3>3. Networking is Key</h3>
      <p>Many jobs in Canada are found through networking. Join professional associations, attend meetups, and use LinkedIn effectively.</p>
      
      <h3>4. Apply Strategically</h3>
      <p>Focus on quality over quantity. Research companies and customize each application.</p>
      
      <h3>5. Prepare for Interviews</h3>
      <p>Practice common interview questions and prepare examples using the STAR method (Situation, Task, Action, Result).</p>
    `,
  },
  {
    title: 'Understanding U.S. Healthcare System for New Immigrants',
    description: 'A comprehensive guide to navigating health insurance, finding doctors, and understanding healthcare costs in the United States.',
    category: 'healthcare',
    country: 'US',
    tags: ['health insurance', 'doctors', 'emergency care', 'medicaid', 'ACA'],
    author: 'Dr. Michael Chen',
    readTime: 12,
    content: `
      <h2>Healthcare Basics for New Immigrants</h2>
      <p>The U.S. healthcare system can be complex. This guide will help you understand the basics.</p>
      
      <h3>1. Health Insurance is Essential</h3>
      <p>Unlike many countries with universal healthcare, the U.S. requires private insurance or government programs.</p>
      
      <h3>2. Types of Health Insurance</h3>
      <ul>
        <li><strong>Employer-sponsored insurance:</strong> Most common type</li>
        <li><strong>Marketplace plans:</strong> Available through HealthCare.gov</li>
        <li><strong>Medicaid:</strong> For low-income individuals and families</li>
        <li><strong>Medicare:</strong> For people 65+ or with disabilities</li>
      </ul>
      
      <h3>3. Finding Healthcare Providers</h3>
      <p>Use your insurance company's provider directory to find doctors who accept your plan.</p>
      
      <h3>4. Emergency vs. Urgent Care</h3>
      <p>Understanding when to use emergency rooms vs. urgent care can save you money.</p>
    `,
  },
  {
    title: 'Complete Guide to Renting Your First Apartment in the U.S.',
    description: 'Learn how to find, apply for, and secure rental housing as a new immigrant, including understanding lease agreements and tenant rights.',
    category: 'housing',
    country: 'US',
    tags: ['renting', 'lease agreement', 'security deposit', 'credit score', 'tenant rights'],
    author: 'Jennifer Martinez',
    readTime: 10,
    content: `
      <h2>Finding Your First Apartment</h2>
      <p>Renting in the U.S. involves several steps and requirements that may be different from your home country.</p>
      
      <h3>1. Understanding Rental Requirements</h3>
      <ul>
        <li>Credit score (or alternative verification)</li>
        <li>Proof of income (typically 3x monthly rent)</li>
        <li>Security deposit (usually 1-2 months' rent)</li>
        <li>References from previous landlords</li>
      </ul>
      
      <h3>2. Where to Search</h3>
      <p>Popular rental websites include Zillow, Apartments.com, Craigslist, and local Facebook groups.</p>
      
      <h3>3. The Application Process</h3>
      <p>Be prepared with all documents and act quickly in competitive markets.</p>
      
      <h3>4. Understanding Your Lease</h3>
      <p>Read every clause carefully and ask questions about anything unclear.</p>
      
      <h3>5. Know Your Rights</h3>
      <p>Familiarize yourself with local tenant protection laws.</p>
    `,
  },
  {
    title: 'Mental Health Resources and Support for New Immigrants',
    description: 'Understanding mental health services, overcoming cultural barriers, and finding support during your immigration journey.',
    category: 'mental-health',
    country: 'ALL',
    tags: ['mental health', 'counseling', 'support groups', 'stress management', 'cultural adaptation'],
    author: 'Dr. Priya Sharma',
    readTime: 8,
    content: `
      <h2>Mental Health During Immigration</h2>
      <p>Immigration can be emotionally challenging. It's important to prioritize your mental health.</p>
      
      <h3>1. Common Challenges</h3>
      <ul>
        <li>Culture shock and adaptation stress</li>
        <li>Feeling isolated or lonely</li>
        <li>Language barriers</li>
        <li>Financial pressure</li>
        <li>Missing family and friends</li>
      </ul>
      
      <h3>2. When to Seek Help</h3>
      <p>Don't wait until you're in crisis. Early intervention is key.</p>
      
      <h3>3. Finding Mental Health Services</h3>
      <ul>
        <li>Community health centers</li>
        <li>University counseling centers</li>
        <li>Cultural community organizations</li>
        <li>Online therapy platforms</li>
      </ul>
      
      <h3>4. Self-Care Strategies</h3>
      <p>Develop healthy coping mechanisms and maintain connections with your cultural community.</p>
    `,
  },
  {
    title: 'Language Learning Strategies for Adult Immigrants',
    description: 'Effective methods to improve your English skills quickly, from formal classes to practical daily practice.',
    category: 'language',
    country: 'ALL',
    tags: ['ESL', 'language learning', 'practice', 'conversation', 'pronunciation'],
    author: 'Emma Wilson',
    readTime: 7,
    content: `
      <h2>Mastering English as an Adult</h2>
      <p>Learning English as an adult immigrant requires strategy and persistence.</p>
      
      <h3>1. Formal Learning Options</h3>
      <ul>
        <li>Community college ESL classes</li>
        <li>Library programs (often free)</li>
        <li>Adult education centers</li>
        <li>Online courses</li>
      </ul>
      
      <h3>2. Immersion Strategies</h3>
      <p>Surround yourself with English in your daily life.</p>
      
      <h3>3. Practice Speaking</h3>
      <ul>
        <li>Language exchange partnerships</li>
        <li>Conversation clubs</li>
        <li>Volunteer opportunities</li>
        <li>Practice with coworkers</li>
      </ul>
      
      <h3>4. Use Technology</h3>
      <p>Apps like Duolingo, HelloTalk, and Cambly can supplement your learning.</p>
    `,
  }
];

const sampleChecklistItems = [
  // US Items
  {
    title: 'Apply for Social Security Number (SSN)',
    description: 'Visit your local Social Security office with proper documentation to apply for your SSN. This is essential for employment and banking.',
    category: 'documents',
    country: 'US',
    visaStatus: 'all',
    priority: 'high',
    estimatedTime: '2-3 hours',
    requiredDocuments: ['I-94 or valid visa', 'Passport', 'Immigration document', 'Job offer letter (if applicable)'],
    relatedLinks: ['https://www.ssa.gov/ssnumber/'],
    order: 1,
  },
  {
    title: 'Open a Bank Account',
    description: 'Establish banking relationships early. Start with a checking account and consider a secured credit card to build credit history.',
    category: 'banking',
    country: 'US',
    visaStatus: 'all',
    priority: 'high',
    estimatedTime: '1-2 hours',
    requiredDocuments: ['SSN or ITIN', 'Valid ID', 'Proof of address', 'Initial deposit'],
    relatedLinks: [],
    order: 2,
  },
  {
    title: 'Get Health Insurance',
    description: 'Enroll in a health insurance plan through your employer, HealthCare.gov, or explore Medicaid options if eligible.',
    category: 'healthcare',
    country: 'US',
    visaStatus: 'all',
    priority: 'high',
    estimatedTime: '3-4 hours research',
    requiredDocuments: ['SSN', 'Income documentation', 'Immigration status proof'],
    relatedLinks: ['https://www.healthcare.gov/'],
    order: 3,
  },
  {
    title: 'Apply for Driver\'s License',
    description: 'Research your state\'s requirements and schedule a DMV appointment. You may need to take written and driving tests.',
    category: 'transportation',
    country: 'US',
    visaStatus: 'all',
    priority: 'medium',
    estimatedTime: '4-6 hours',
    requiredDocuments: ['SSN', 'Proof of identity', 'Proof of residency', 'Immigration documents'],
    relatedLinks: [],
    order: 4,
  },
  // Canada Items
  {
    title: 'Apply for Social Insurance Number (SIN)',
    description: 'Visit a Service Canada office to apply for your SIN. This is required for employment and accessing government benefits.',
    category: 'documents',
    country: 'CA',
    visaStatus: 'all',
    priority: 'high',
    estimatedTime: '1-2 hours',
    requiredDocuments: ['Primary identity document', 'Immigration document showing status in Canada'],
    relatedLinks: ['https://www.canada.ca/en/employment-social-development/services/sin.html'],
    order: 1,
  },
  {
    title: 'Apply for Provincial Health Card',
    description: 'Register for provincial health insurance coverage. Requirements vary by province, and there may be a waiting period.',
    category: 'healthcare',
    country: 'CA',
    visaStatus: 'all',
    priority: 'high',
    estimatedTime: '1-2 hours',
    requiredDocuments: ['SIN', 'Proof of residency', 'Immigration documents'],
    relatedLinks: [],
    order: 2,
  },
  {
    title: 'Open a Canadian Bank Account',
    description: 'Choose a bank and open a chequing account. Many banks offer newcomer packages with reduced fees.',
    category: 'banking',
    country: 'CA',
    visaStatus: 'all',
    priority: 'high',
    estimatedTime: '1-2 hours',
    requiredDocuments: ['SIN', 'Two pieces of ID', 'Proof of address', 'Immigration documents'],
    relatedLinks: [],
    order: 3,
  },
  {
    title: 'Get a Driver\'s License',
    description: 'Exchange your foreign license or apply for a new one. Requirements vary by province.',
    category: 'transportation',
    country: 'CA',
    visaStatus: 'all',
    priority: 'medium',
    estimatedTime: '2-4 hours',
    requiredDocuments: ['Foreign license (if applicable)', 'SIN', 'Proof of identity', 'Proof of residency'],
    relatedLinks: [],
    order: 4,
  },
];

export async function seedDatabase() {
  try {
    await connectDB();
    
    console.log('🌱 Starting database seeding...');
    
    // Clear existing data
    await Guide.deleteMany({});
    await ChecklistItem.deleteMany({});
    
    // Seed guides
    console.log('📚 Seeding guides...');
    const guidesToInsert = sampleGuides.map(guide => ({
      ...guide,
      slug: slugify(guide.title),
      views: Math.floor(Math.random() * 1000) + 100,
      isPublished: true,
    }));
    
    await Guide.insertMany(guidesToInsert);
    
    // Seed checklist items
    console.log('✅ Seeding checklist items...');
    await ChecklistItem.insertMany(sampleChecklistItems);
    
    console.log('✅ Database seeding completed successfully!');
    console.log(`   📚 ${guidesToInsert.length} guides created`);
    console.log(`   ✅ ${sampleChecklistItems.length} checklist items created`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}
