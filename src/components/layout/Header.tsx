'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Menu, X, User, Settings, LogOut, Globe } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, status } = useSession();

  const navigation = [
    { name: 'Guides', href: '/guides' },
    { name: 'Tools', href: '/tools' },
    { name: 'Community', href: '/community' },
    { name: 'Services', href: '/services' },
    { name: 'Blog', href: '/blog' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-xl border-b border-neutral-200/50 shadow-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="p-1.5 rounded-xl bg-gradient-to-r from-primary-500 to-teal-500 text-white transition-all duration-200 group-hover:scale-105 group-hover:from-primary-600 group-hover:to-teal-600 shadow-supportive">
                <Globe className="h-5 w-5" />
              </div>
              <span className="text-headline font-semibold text-neutral-900">ImmigrantJobHelp</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-callout font-medium text-neutral-700 transition-all duration-200 hover:text-primary-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-teal-50 rounded-xl hover:shadow-sm"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* User Menu & Auth */}
          <div className="flex items-center space-x-3">
            {status === 'loading' ? (
              <div className="h-9 w-20 animate-pulse bg-neutral-200 rounded-xl"></div>
            ) : session ? (
              <div className="relative group">
                <Button 
                  variant="ghost" 
                  className="flex items-center space-x-2 h-9 px-3 rounded-xl"
                >
                  {session.user.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name}
                      className="h-6 w-6 rounded-full border border-neutral-200"
                    />
                  ) : (
                    <div className="h-6 w-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center justify-center text-caption font-medium">
                      {session.user.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="hidden sm:block text-callout">{session.user.name}</span>
                </Button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-56 glass-effect rounded-xl border border-neutral-200/50 shadow-large py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    href="/dashboard"
                    className="flex items-center px-4 py-2.5 text-callout text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 transition-colors mx-2 rounded-lg"
                  >
                    <User className="h-4 w-4 mr-3 text-neutral-600" />
                    Dashboard
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center px-4 py-2.5 text-callout text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 transition-colors mx-2 rounded-lg"
                  >
                    <Settings className="h-4 w-4 mr-3 text-neutral-600" />
                    Settings
                  </Link>
                  <div className="my-2 mx-4 border-t border-neutral-200"></div>
                  <button
                    onClick={() => signOut()}
                    className="flex items-center w-full px-4 py-2.5 text-callout text-error-600 hover:bg-error-50 transition-colors mx-2 rounded-lg"
                  >
                    <LogOut className="h-4 w-4 mr-3" />
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={() => signIn()}>
                  Sign In
                </Button>
                <Button variant="gradient" size="sm" onClick={() => signIn()}>
                  Get Started
                </Button>
              </div>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-neutral-200/50 bg-background/95 backdrop-blur-sm">
            <div className="px-4 py-4 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2.5 text-callout font-medium text-neutral-700 hover:text-primary-700 hover:bg-gradient-to-r hover:from-primary-50 hover:to-teal-50 rounded-xl transition-all hover:shadow-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
