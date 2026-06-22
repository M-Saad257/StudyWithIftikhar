"use client";

import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, Clock, BookOpen } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

export default function CoursesPage() {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data, error } = await supabase.from('courses').select('*');
        if (data && data.length > 0) {
          setCourses(data);
        }
      } catch (e) {
        console.error("Supabase table might not exist yet");
      }
    };
    fetchCourses();

    const channel = supabase.channel('courses-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'courses' }, () => {
        fetchCourses();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredCourses = courses.filter(c => {
    const matchesFilter = filter === 'All' || c.level === filter;
    const matchesSearch = (c.title || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto 
        py-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Explore Our Courses</h1>
          <p className="text-lg text-gray-600">Level up your skills with our industry-leading curriculum designed to get you hired.</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-white p-4 rounded-2xl shadow-sm">
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <Filter size={20} className="text-gray-400 mr-2 flex-shrink-0" />
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map(level => (
              <button
                key={level}
                onClick={() => setFilter(level)}
                className={`px-5 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all ${
                  filter === level 
                    ? 'bg-brand text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-100 border-transparent rounded-full focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand-light transition-all outline-none"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group border border-gray-100">
              <div className="h-48 bg-gray-200 relative overflow-hidden flex items-center justify-center">
                {course.image_url ? (
                  <img src={course.image_url} alt={course.title} className="w-full h-full object-cover absolute inset-0 z-0" />
                ) : (
                  <>
                    <div className="w-full h-full bg-gradient-to-br from-brand-light to-brand-dark opacity-50 absolute inset-0"></div>
                    <BookOpen size={48} className="text-white/30 z-0" />
                  </>
                )}
                <div className="absolute inset-0 bg-brand/20 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 shadow-sm uppercase tracking-wider">
                  {course.level || 'Beginner'}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand transition-colors">{course.title}</h3>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 font-medium">
                  <div className="flex items-center gap-1"><Clock size={16} /> {course.duration || '20 Hours'}</div>
                  <div className="flex items-center gap-1 text-yellow-500 font-bold"><Star size={16} className="fill-current" /> {course.rating || '4.9'}</div>
                </div>
                
                <div className="mt-auto flex justify-between items-center border-t border-gray-100 pt-4">
                  <span className="text-2xl font-extrabold text-gray-900">{course.price}</span>
                  <a 
                    href={`https://api.whatsapp.com/send?phone=923415461653&text=${encodeURIComponent(`Hey, I want to enroll in the ${course.title} course.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white hover:bg-[#128C7E] shadow-md hover:shadow-lg px-6 py-2.5 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 inline-block text-center"
                  >
                    Enroll
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
