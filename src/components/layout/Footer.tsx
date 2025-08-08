import Link from 'next/link';
import { Globe, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    'Resources': [
      { name: 'Immigration Guides', href: '/guides/visa-immigration' },
      { name: 'Job Search', href: '/guides/employment' },
      { name: 'Housing Help', href: '/guides/housing' },
      { name: 'Healthcare Guide', href: '/guides/healthcare' },
    ],
    'Tools': [
      { name: 'Cost Calculator', href: '/tools/cost-calculator' },
      { name: 'Visa Checker', href: '/tools/visa-checker' },
      { name: 'Resume Builder', href: '/tools/resume-builder' },
      { name: 'Checklist', href: '/tools/checklist' },
    ],
    'Community': [
      { name: 'Forum', href: '/community' },
      { name: 'Success Stories', href: '/community/stories' },
      { name: 'Find Mentors', href: '/community/mentors' },
      { name: 'Local Events', href: '/community/events' },
    ],
    'Support': [
      { name: 'Contact Us', href: '/contact' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ],
  };

  return (
    <footer className="bg-primary-300 text-primary-100 border-t border-primary-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-1.5 rounded-xl bg-primary-500 text-white">
                <Globe className="h-5 w-5" />
              </div>
              <span className="text-headline font-semibold text-primary-100">ImmigrantJobHelp</span>
            </div>
            <p className="text-subheadline text-primary-200 mb-6 max-w-md leading-relaxed">
              Your one-stop platform for immigration support. We help newcomers navigate
              employment, housing, healthcare, and community integration with confidence.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-primary-200">
                <div className="p-1.5 rounded-lg bg-primary-500">
                  <Mail className="h-4 w-4 text-cornsilk-500" />
                </div>
                <span className="text-footnote">support@immigrantjobhelp.com</span>
              </div>
              <div className="flex items-center space-x-3 text-primary-200">
                <div className="p-1.5 rounded-lg bg-primary-500">
                  <Phone className="h-4 w-4 text-cornsilk-500" />
                </div>
                <span className="text-footnote">1-800-HELP-IMM</span>
              </div>
              <div className="flex items-center space-x-3 text-primary-200">
                <div className="p-1.5 rounded-lg bg-primary-500">
                  <MapPin className="h-4 w-4 text-cornsilk-500" />
                </div>
                <span className="text-footnote">Serving USA & Canada</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-headline font-semibold text-gray-900 mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-footnote text-gray-700 hover:text-primary-500 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-300 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-footnote text-gray-600">
              © 2024 ImmigrantJobHelp. All rights reserved.
            </div>
            <div className="flex space-x-1 mt-4 md:mt-0">
              <Link href="/privacy" className="px-3 py-1.5 rounded-lg text-footnote text-gray-700 hover:text-primary-500 hover:bg-primary-100 transition-all duration-200">
                Privacy
              </Link>
              <span className="text-gray-400 self-center">•</span>
              <Link href="/terms" className="px-3 py-1.5 rounded-lg text-footnote text-gray-700 hover:text-primary-500 hover:bg-primary-100 transition-all duration-200">
                Terms
              </Link>
              <span className="text-gray-400 self-center">•</span>
              <Link href="/accessibility" className="px-3 py-1.5 rounded-lg text-footnote text-gray-700 hover:text-primary-500 hover:bg-primary-100 transition-all duration-200">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
