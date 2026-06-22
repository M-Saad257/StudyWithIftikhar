"use client";
import React, { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (!error) {
      router.push('/admin/dashboard');
    } else {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden bg-grid-pattern">
      {/* Animated Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-light/80 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#c8e6c9]/80 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="w-full max-w-md z-10 px-4 animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-white/50 rounded-2xl shadow-sm backdrop-blur-sm border border-white mb-6">
            <img src="/logo1.png" alt="Study with Iftikhar" className="h-16 w-auto mx-auto drop-shadow-md" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Admin Portal</h1>
          <p className="text-sm text-gray-500 font-medium mt-2">Secure access for platform management</p>
        </div>
        <form onSubmit={handleLogin} className="glass-card-premium p-8 md:p-10 w-full relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand/5 rounded-full filter blur-xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-brand/5 rounded-full filter blur-xl"></div>
          <div className="space-y-6 relative z-10">
            <div>
              <label className="block text-sm font-extrabold text-gray-700 mb-2 ml-1 uppercase tracking-wide">Email Address</label>
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="modern-input" placeholder="admin@studywithiftikhar.com" />
            </div>
            <div>
              <label className="block text-sm font-extrabold text-gray-700 mb-2 ml-1 uppercase tracking-wide">Password</label>
              <input required type="password" value={password} onChange={e => setPassword(e.target.value)} className="modern-input" placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary w-full mt-4 text-lg py-4">Secure Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}
