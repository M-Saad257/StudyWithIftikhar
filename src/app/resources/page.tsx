"use client";

import React, { useState, useEffect } from 'react';
import { Search, Filter, FileText, Download } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

export default function ResourcesPage() {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [resources, setResources] = useState<any[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data, error } = await supabase.from('resources').select('*');
        if (data && data.length > 0) {
          setResources(data);
        }
      } catch (e) {
        console.error("Supabase table might not exist yet");
      }
    };
    fetchResources();

    const channel = supabase.channel('resources-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'resources' }, () => {
        fetchResources();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filteredResources = resources.filter(r => {
    const matchesFilter = filter === 'All' || r.category === filter;
    const matchesSearch = (r.title || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });
  const categories = ['All', ...Array.from(new Set(resources.map(r => r.category).filter(Boolean)))];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto py-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Free Learning Resources</h1>
          <p className="text-lg text-gray-600">Download premium cheat sheets, guides, and interview prep materials completely free.</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 bg-white p-4 rounded-2xl shadow-sm">
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <Filter size={20} className="text-gray-400 mr-2 flex-shrink-0" />
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all ${
                  filter === category 
                    ? 'bg-brand text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resources..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-100 border-transparent rounded-full focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand-light transition-all outline-none"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map(resource => (
            <div key={resource.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100 p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="h-16 w-16 bg-brand-light text-brand rounded-2xl flex items-center justify-center shrink-0">
                  <FileText size={32} />
                </div>
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">{resource.type}</span>
              </div>
              
              {resource.category && <span className="text-xs font-bold text-brand uppercase tracking-wider mb-2 block">{resource.category}</span>}
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex-grow">{resource.title}</h3>
              
              <div className="mt-auto flex justify-between items-center border-t border-gray-100 pt-6">
                <span className="text-sm font-medium text-gray-500">{resource.size}</span>
                <a 
                  href={resource.file_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-brand font-bold hover:text-brand-dark flex items-center gap-1 group"
                >
                  Download <Download size={16} className="transform group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
