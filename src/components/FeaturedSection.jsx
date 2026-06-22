"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Star, FileText } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

export default function FeaturedSection({ featuredCourses = [], featuredResources = [] }) {
  const [activeTab, setActiveTab] = useState('courses');
  const [displayCourses, setDisplayCourses] = useState(featuredCourses);
  const [displayResources, setDisplayResources] = useState(featuredResources);
  const supabase = createClient();

  useEffect(() => {
    const fetchFeaturedCourses = async () => {
      const { data } = await supabase.from('courses').select('*').eq('is_featured', true).limit(3);
      if (data) setDisplayCourses(data);
    };

    const fetchFeaturedResources = async () => {
      const { data } = await supabase.from('resources').select('*').eq('is_featured', true).limit(3);
      if (data) setDisplayResources(data);
    };

    const coursesChannel = supabase.channel('featured-courses-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'courses' }, () => {
        fetchFeaturedCourses();
      })
      .subscribe();

    const resourcesChannel = supabase.channel('featured-resources-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'resources' }, () => {
        fetchFeaturedResources();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(coursesChannel);
      supabase.removeChannel(resourcesChannel);
    };
  }, []);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Featured Content</h2>
          <p className="text-lg text-gray-600">Start your journey with our top-rated programs and free materials.</p>
        </div>
        
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-panel p-1.5 rounded-full inline-flex relative overflow-hidden">
            <button
              onClick={() => setActiveTab('courses')}
              className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === 'courses' 
                  ? 'text-white' 
                  : 'text-gray-600 hover:text-brand'
              }`}
            >
              Featured Courses
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 ${
                activeTab === 'resources' 
                  ? 'text-white' 
                  : 'text-gray-600 hover:text-brand'
              }`}
            >
              Free Resources
            </button>
            <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-gradient-to-r from-brand to-brand-dark rounded-full transition-all duration-500 shadow-md ${
              activeTab === 'courses' ? 'left-1.5' : 'left-[calc(50%+1.5px)]'
            }`}></div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {activeTab === 'courses' && displayCourses.map((course, index) => (
            <div key={course.id} className="glass-card-premium overflow-hidden group animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
              <div className="h-56 bg-gray-200 relative overflow-hidden">
                {course.image_url ? (
                  <img src={course.image_url} alt={course.title} className="w-full h-full object-cover absolute inset-0 z-0 group-hover:scale-110 transition-transform duration-700" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-brand-light to-brand-dark opacity-50 absolute inset-0 group-hover:scale-110 transition-transform duration-700"></div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent z-10 pointer-events-none opacity-50 group-hover:opacity-20 transition-opacity"></div>
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm text-yellow-600 px-3 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1 shadow-[0_0_15px_rgba(250,204,21,0.4)]">
                  <Star size={12} className="fill-current" /> FEATURED
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="px-3 py-1 bg-brand/10 text-brand text-xs font-bold uppercase tracking-wider rounded-lg border border-brand/20">{course.level || 'Beginner'}</span>
                  <span className="flex items-center text-yellow-500 text-sm font-bold bg-yellow-50 px-2 py-1 rounded-md"><Star size={14} className="mr-1 fill-current" /> {course.rating || '4.9'}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 group-hover:text-brand transition-colors">{course.title}</h3>
                <div className="flex justify-between items-center pt-5 border-t border-gray-100">
                  <span className="text-2xl font-extrabold gradient-text">{course.price || 'Free'}</span>
                  <a 
                    href={`https://api.whatsapp.com/send?phone=923415461653&text=${encodeURIComponent(`Hey, I want to enroll in the ${course.title} course.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white font-bold py-2 px-5 rounded-xl hover:bg-[#128C7E] flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    Enroll <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}

          {activeTab === 'resources' && displayResources.map((resource, index) => (
            <div key={resource.id} className="glass-card-premium overflow-hidden p-8 flex flex-col group relative animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
              <div className="h-16 w-16 bg-gradient-to-br from-brand-light to-[#c8e6c9] text-brand rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:rotate-6 transition-transform">
                <FileText size={32} />
              </div>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{resource.category}</span>
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold uppercase">{resource.type}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex-grow group-hover:text-brand transition-colors">{resource.title}</h3>
              <Link href="/resources" className="btn-primary w-full flex items-center justify-center gap-2">
                Download Now <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link href={activeTab === 'courses' ? '/courses' : '/resources'} className="inline-flex items-center justify-center px-8 py-4 border-[3px] border-brand text-brand font-extrabold rounded-full hover:bg-brand hover:text-white transition-all shadow-[0_0_15px_rgba(58,90,64,0.1)] hover:shadow-[0_8px_25px_rgba(58,90,64,0.3)] transform hover:-translate-y-0.5 group">
            View All {activeTab === 'courses' ? 'Courses' : 'Resources'}
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
