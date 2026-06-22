"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, BookOpen, User, LogOut } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Courses', href: '/courses' },
    { name: 'Resources', href: '/resources' },
    { name: 'Videos', href: '/videos' },
    { name: 'About', href: '/about' },
  ];

  return (
    <div className="fixed top-0 w-full z-50 p-4 animate-fade-in-up">
      <nav className={`transition-all duration-500 rounded-full max-w-7xl mx-auto border ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border-white/50 py-1' 
          : 'glass-panel border-b-brand/10 shadow-sm py-2'
      }`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <img src="/logo1.png" alt="Study with Iftikhar" className="h-12 w-auto object-contain drop-shadow-sm" />
              <span className="font-extrabold text-2xl tracking-tight gradient-text transition-colors hidden sm:block">StudyWithIftikhar</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative font-bold text-sm px-3 py-2 transition-all group ${
                  pathname === link.href
                    ? 'text-brand'
                    : 'text-gray-600 hover:text-brand'
                }`}
              >
                {link.name}
                {/* Animated underline */}
                <span className={`absolute -bottom-1 left-0 w-full h-1 rounded-full transition-all duration-300 ${
                  pathname === link.href ? 'bg-brand scale-x-100' : 'bg-brand scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </Link>
            ))}
            
            <div className="ml-4 pl-4 border-l border-gray-200 hidden lg:block">
              <Link href="/courses" className="btn-primary py-2.5 px-6 flex items-center gap-2 text-sm rounded-full">
                <BookOpen size={16} /> Start Learning
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-brand p-2 rounded-lg transition-colors focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                  pathname === link.href
                    ? 'text-brand bg-brand-light/50'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-brand'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100">
              <Link
                href="/courses"
                onClick={() => setIsOpen(false)}
                className="btn-primary flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl"
              >
                <BookOpen size={18} /> Start Learning
              </Link>
            </div>
          </div>
        </div>
      )}
      </nav>
    </div>
  );
}
