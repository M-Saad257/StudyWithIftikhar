"use client";

import React, { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { LogOut, Plus, Edit2, Trash2, Video, BookOpen, FileText, LayoutDashboard, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [courses, setCourses] = useState<any[]>([]);
  const [resources, setResources] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const [courseForm, setCourseForm] = useState({ title: '', image_url: '', level: 'Beginner', rating: '4.9', price: 'Free', duration: '20 Hours', is_featured: false });
  const [resourceForm, setResourceForm] = useState({ title: '', type: 'PDF', file_url: '', size: '1MB', category: '', is_featured: false });
  const [videoForm, setVideoForm] = useState({ title: '', description: '', video_url: '', thumbnail: '', video_id: '' });
  
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategory, setCustomCategory] = useState('');

  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) router.push('/admin');
    };
    checkUser();
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [{ data: cData }, { data: rData }, { data: vData }] = await Promise.all([
        supabase.from('courses').select('*').order('created_at', { ascending: false }),
        supabase.from('resources').select('*').order('created_at', { ascending: false }),
        supabase.from('videos').select('*').order('created_at', { ascending: false })
      ]);
      if (cData) setCourses(cData);
      if (rData) setResources(rData);
      if (vData) setVideos(vData);
    } catch (e) {
      console.log('Error fetching data');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, bucket: string, onSuccess: (url: string, file: File) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(fileName, file);

    if (uploadError) {
      alert(`Error uploading file: ${uploadError.message}`);
      setIsUploading(false);
      return;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
    onSuccess(data.publicUrl, file);
    setIsUploading(false);
  };

  const openModal = (item?: any) => {
    setIsModalOpen(true);
    setEditingId(item ? item.id : null);
    setIsCustomCategory(false);
    setCustomCategory('');

    if (activeTab === 'courses') {
      setCourseForm(item || { title: '', image_url: '', level: 'Beginner', rating: '4.9', price: 'Free', duration: '20 Hours', is_featured: false });
    } else if (activeTab === 'resources') {
      const defaultCat = item ? item.category : '';
      setResourceForm(item || { title: '', type: 'PDF', file_url: '', size: '1MB', category: '', is_featured: false });
      if (item && !Array.from(new Set(resources.map(r => r.category).filter(Boolean))).includes(defaultCat)) {
        setIsCustomCategory(true);
        setCustomCategory(defaultCat || '');
      }
    } else {
      setVideoForm(item || { title: '', description: '', video_url: '', thumbnail: '', video_id: '' });
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isUploading) return; // Prevent saving while uploading

    let table = activeTab;
    let dataToSave;

    if (activeTab === 'courses') dataToSave = courseForm;
    else if (activeTab === 'resources') {
      dataToSave = { ...resourceForm, category: isCustomCategory ? customCategory : resourceForm.category };
    }
    else {
      let vId = videoForm.video_id;
      if (videoForm.video_url && !vId) {
        try {
          const url = new URL(videoForm.video_url);
          vId = url.searchParams.get('v') || url.pathname.split('/').pop() || '';
          videoForm.thumbnail = `https://img.youtube.com/vi/${vId}/hqdefault.jpg`;
        } catch(e) {}
      }
      dataToSave = { ...videoForm, video_id: vId };
    }

    if (editingId) {
      await supabase.from(table).update(dataToSave).eq('id', editingId);
    } else {
      await supabase.from(table).insert([dataToSave]);
    }
    closeModal();
    fetchData();
  };

  const handleDelete = async (id: string, table: string) => {
    if (confirm('Are you sure you want to delete this?')) {
      await supabase.from(table).delete().eq('id', id);
      fetchData();
    }
  };

  const resourceCategories = Array.from(new Set(resources.map(r => r.category).filter(Boolean)));

  // Graph Data
  const contentDistribution = [
    { name: 'Courses', count: courses.length },
    { name: 'Resources', count: resources.length },
    { name: 'Videos', count: videos.length },
  ];

  const courseLevelsData = ['Beginner', 'Intermediate', 'Advanced'].map(level => ({
    name: level,
    value: courses.filter(c => c.level === level).length
  })).filter(d => d.value > 0);

  const COLORS = ['#3a5a40', '#4CAF50', '#81C784', '#C8E6C9'];

  return (
    <div className="min-h-screen bg-slate-50 flex bg-grid-pattern overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 glass-panel border-r border-white/50 p-6 flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] relative z-10 animate-slide-in-right" style={{ animationDirection: 'reverse' }}>
        <div className="flex items-center gap-3 mb-10">
          <img src="/logo1.png" alt="Logo" className="w-8 h-8 object-contain" />
          <h2 className="text-xl font-extrabold gradient-text">Admin Panel</h2>
        </div>
        <nav className="space-y-3 flex-grow">
          <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 ${activeTab === 'overview' ? 'bg-brand text-white shadow-md transform scale-105' : 'text-gray-500 hover:text-brand hover:bg-brand-light/50'}`}>
            <LayoutDashboard size={20} className={activeTab === 'overview' ? '' : 'text-gray-400'} /> Overview
          </button>
          <button onClick={() => setActiveTab('courses')} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 ${activeTab === 'courses' ? 'bg-brand text-white shadow-md transform scale-105' : 'text-gray-500 hover:text-brand hover:bg-brand-light/50'}`}>
            <BookOpen size={20} className={activeTab === 'courses' ? '' : 'text-gray-400'} /> Courses
          </button>
          <button onClick={() => setActiveTab('resources')} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 ${activeTab === 'resources' ? 'bg-brand text-white shadow-md transform scale-105' : 'text-gray-500 hover:text-brand hover:bg-brand-light/50'}`}>
            <FileText size={20} className={activeTab === 'resources' ? '' : 'text-gray-400'} /> Resources
          </button>
          <button onClick={() => setActiveTab('videos')} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 ${activeTab === 'videos' ? 'bg-brand text-white shadow-md transform scale-105' : 'text-gray-500 hover:text-brand hover:bg-brand-light/50'}`}>
            <Video size={20} className={activeTab === 'videos' ? '' : 'text-gray-400'} /> Videos
          </button>
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 font-bold px-4 py-3 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors w-full justify-center border border-red-100">
          <LogOut size={20} /> Secure Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto max-h-screen">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 capitalize">{activeTab} Management</h1>
          {activeTab !== 'overview' && (
            <button onClick={() => openModal()} className="bg-brand text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-sm hover:shadow-md transition-all">
              <Plus size={20} /> Add New
            </button>
          )}
        </div>

        {activeTab === 'overview' ? (
          <div className="space-y-4 h-[calc(100vh-180px)] flex flex-col">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-shrink-0 animate-fade-in-up">
              <div className="glass-card-premium p-6 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-gradient-to-br from-brand-light to-brand/20 text-brand p-4 rounded-xl shadow-inner"><BookOpen size={28} /></div>
                <div><p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Total Courses</p><h3 className="text-3xl font-extrabold text-gray-900">{courses.length}</h3></div>
              </div>
              <div className="glass-card-premium p-6 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300 delay-100">
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 text-orange-600 p-4 rounded-xl shadow-inner"><FileText size={28} /></div>
                <div><p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Resources</p><h3 className="text-3xl font-extrabold text-gray-900">{resources.length}</h3></div>
              </div>
              <div className="glass-card-premium p-6 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300 delay-200">
                <div className="bg-gradient-to-br from-red-50 to-red-100 text-red-600 p-4 rounded-xl shadow-inner"><Video size={28} /></div>
                <div><p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Video Content</p><h3 className="text-3xl font-extrabold text-gray-900">{videos.length}</h3></div>
              </div>
            </div>

            {/* Single Dynamic Line Chart */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex-grow flex flex-col min-h-0">
              <h3 className="text-base font-bold text-gray-900 mb-2 flex-shrink-0">Content Growth Over Time</h3>
              <div className="flex-grow min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={contentDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{fontFamily: 'inherit', fontWeight: 'bold', fontSize: 12}} />
                    <YAxis allowDecimals={false} tick={{fontSize: 12}} />
                    <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="count" fill="#3a5a40" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ) : (
          /* Data List */
          <div className="glass-card-premium overflow-hidden animate-fade-in-up">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50/80 border-b border-gray-200/60 text-xs text-gray-500 uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-5 font-extrabold">Title</th>
                  {activeTab !== 'videos' && <th className="px-6 py-5 font-extrabold">Featured</th>}
                  <th className="px-6 py-5 font-extrabold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(activeTab === 'courses' ? courses : activeTab === 'resources' ? resources : videos).map(item => (
                  <tr key={item.id} className="hover:bg-brand-light/30 transition-colors group">
                    <td className="px-6 py-4 font-bold text-gray-800">{item.title}</td>
                    {activeTab !== 'videos' && (
                      <td className="px-6 py-4">
                        {item.is_featured ? <span className="bg-green-100/80 text-green-700 px-3 py-1.5 rounded-md text-xs font-extrabold border border-green-200 shadow-sm">Yes</span> : <span className="bg-gray-100/80 text-gray-500 px-3 py-1.5 rounded-md text-xs font-extrabold border border-gray-200">No</span>}
                      </td>
                    )}
                    <td className="px-6 py-4 text-right space-x-2">
                      <button onClick={() => openModal(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors inline-block"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(item.id, activeTab)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors inline-block"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
                {(activeTab === 'courses' ? courses : activeTab === 'resources' ? resources : videos).length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-12 text-center text-gray-400 font-medium">No items found. Click <span className="font-bold text-gray-600">'Add New'</span> to create one.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && activeTab !== 'overview' && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-all">
          <div className="glass-card-premium w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl border border-white/60 animate-fade-in-up">
            <h2 className="text-3xl font-extrabold mb-8 text-gray-900 capitalize flex items-center gap-3">
              <span className="bg-brand-light text-brand p-2 rounded-xl"><Edit2 size={24} /></span>
              {editingId ? 'Edit' : 'Add'} {activeTab.slice(0, -1)}
            </h2>
            <form onSubmit={handleSave} className="space-y-6">
              
              {activeTab === 'courses' && (
                <>
                  <div><label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Title</label><input required className="modern-input" value={courseForm.title} onChange={e => setCourseForm({...courseForm, title: e.target.value})} /></div>
                  
                  <div className="bg-gray-50/50 p-5 rounded-2xl border border-gray-100">
                    <label className="block text-sm font-bold text-gray-700 mb-3">Upload Course Image</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'courses', (url, file) => setCourseForm({...courseForm, image_url: url}))}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-brand-light file:text-brand hover:file:bg-brand hover:file:text-white transition-colors cursor-pointer" 
                    />
                    {isUploading && <p className="text-sm text-brand font-bold mt-3 flex items-center gap-2"><div className="w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin"></div> Uploading...</p>}
                    {courseForm.image_url && !isUploading && (
                      <div className="mt-4">
                        <img src={courseForm.image_url} alt="Preview" className="h-32 w-full object-cover rounded-xl shadow-sm border border-gray-200" />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div><label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Price</label><input className="modern-input" value={courseForm.price} onChange={e => setCourseForm({...courseForm, price: e.target.value})} /></div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Level</label>
                      <select className="modern-input" value={courseForm.level} onChange={e => setCourseForm({...courseForm, level: e.target.value})}>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                  </div>
                  <label className="flex items-center gap-3 p-4 bg-gray-50/50 border border-gray-100 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                    <input type="checkbox" checked={courseForm.is_featured} onChange={e => setCourseForm({...courseForm, is_featured: e.target.checked})} className="w-5 h-5 text-brand rounded focus:ring-brand accent-brand" /> 
                    <span className="font-bold text-gray-800">Featured on Homepage</span>
                  </label>
                </>
              )}

              {activeTab === 'resources' && (
                <>
                  <div><label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Title</label><input required className="modern-input" value={resourceForm.title} onChange={e => setResourceForm({...resourceForm, title: e.target.value})} /></div>
                  
                  <div className="bg-gray-50/50 p-5 rounded-2xl border border-gray-100">
                    <label className="block text-sm font-bold text-gray-700 mb-3">Upload Resource File</label>
                    <input 
                      type="file" 
                      onChange={(e) => handleFileUpload(e, 'resources', (url, file) => {
                        const size = (file.size / (1024 * 1024)).toFixed(1) + 'MB';
                        const type = file.name.split('.').pop()?.toUpperCase() || 'PDF';
                        setResourceForm({...resourceForm, file_url: url, size, type});
                      })}
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-brand-light file:text-brand hover:file:bg-brand hover:file:text-white transition-colors cursor-pointer" 
                    />
                    {isUploading && <p className="text-sm text-brand font-bold mt-3 flex items-center gap-2"><div className="w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin"></div> Uploading...</p>}
                    {resourceForm.file_url && !isUploading && (
                      <div className="mt-4">
                        <a href={resourceForm.file_url} target="_blank" className="text-xs text-blue-600 hover:underline break-all font-medium bg-blue-50/50 p-3 rounded-lg block border border-blue-100">{resourceForm.file_url}</a>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Category</label>
                    <div className="flex gap-2 mb-2">
                      <select 
                        className="modern-input"
                        value={isCustomCategory ? 'custom' : resourceForm.category}
                        onChange={(e) => {
                          if (e.target.value === 'custom') {
                            setIsCustomCategory(true);
                          } else {
                            setIsCustomCategory(false);
                            setResourceForm({...resourceForm, category: e.target.value});
                          }
                        }}
                      >
                        <option value="">Select a category</option>
                        {resourceCategories.map(cat => (
                          <option key={cat as string} value={cat as string}>{cat as string}</option>
                        ))}
                        <option value="custom" className="font-bold text-brand">+ Add Custom Category</option>
                      </select>
                    </div>
                    {isCustomCategory && (
                      <input 
                        type="text" 
                        required 
                        placeholder="Enter custom category name..." 
                        className="modern-input ring-2 ring-brand/30 border-brand" 
                        value={customCategory} 
                        onChange={e => setCustomCategory(e.target.value)} 
                      />
                    )}
                  </div>

                  <label className="flex items-center gap-3 p-4 bg-gray-50/50 border border-gray-100 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                    <input type="checkbox" checked={resourceForm.is_featured} onChange={e => setResourceForm({...resourceForm, is_featured: e.target.checked})} className="w-5 h-5 text-brand rounded focus:ring-brand accent-brand" /> 
                    <span className="font-bold text-gray-800">Featured on Homepage</span>
                  </label>
                </>
              )}

              {activeTab === 'videos' && (
                <>
                  <div><label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Title</label><input required className="modern-input" value={videoForm.title} onChange={e => setVideoForm({...videoForm, title: e.target.value})} /></div>
                  <div><label className="block text-sm font-bold text-gray-700 mb-2 ml-1">YouTube Video URL</label><input required className="modern-input" placeholder="https://www.youtube.com/watch?v=..." value={videoForm.video_url} onChange={e => setVideoForm({...videoForm, video_url: e.target.value})} /></div>
                  <div><label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Description (Optional)</label><textarea className="modern-input min-h-[100px]" value={videoForm.description} onChange={e => setVideoForm({...videoForm, description: e.target.value})} /></div>
                </>
              )}

              <div className="flex justify-end gap-4 mt-10 pt-6 border-t border-gray-100">
                <button type="button" onClick={closeModal} className="px-6 py-3 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50" disabled={isUploading}>Cancel</button>
                <button type="submit" disabled={isUploading} className="btn-primary flex items-center gap-2">
                  {isUploading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> Saving...</> : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
