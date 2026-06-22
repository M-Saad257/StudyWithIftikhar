import React from 'react';
import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-extrabold text-brand mb-6 flex items-center gap-2">
              <span className="text-white p-2 rounded-xl">
<img src="/logo1.png" alt="StudyWithIftikhar" width={50} />             
 </span>
              StudyWithIftikhar
            </h2>
            <p className="text-gray-600 max-w-md leading-relaxed mb-6">
              Empowering students with quality education, modern development skills, and the guidance needed to succeed in the tech industry.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-4 font-medium">
              <li><Link href="/courses" className="hover:text-brand transition-colors">All Courses</Link></li>
              <li><Link href="/resources" className="hover:text-brand transition-colors">Free Resources</Link></li>
              <li><Link href="/about" className="hover:text-brand transition-colors">About Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">Contact</h3>
            <ul className="space-y-4 font-medium">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand" />
                <span>iftikhar9464@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand" />
                <span>+92 341 5461653</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-brand-light/50 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-gray-500">
          <p>&copy; {new Date().getFullYear()} Study with Iftikhar. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-brand transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
