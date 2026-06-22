import Link from 'next/link';
import { ArrowRight, Users, BookOpen, Star, PlayCircle } from 'lucide-react';
import FeaturedSection from '@/components/FeaturedSection';
import { createClient } from '@/utils/supabase/server';

export default async function Home() {
  const supabase = await createClient();
  
  // Safe fetch - defaults to empty array if table doesn't exist yet
  let featuredCourses: any[] = [];
  let featuredResources: any[] = [];
  
  try {
    const { data: cData } = await supabase.from('courses').select('*').eq('is_featured', true).limit(3);
    if (cData) featuredCourses = cData;
    
    const { data: rData } = await supabase.from('resources').select('*').eq('is_featured', true).limit(3);
    if (rData) featuredResources = rData;
  } catch (e) {
    console.error("Supabase tables might not exist yet.");
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Combined Hero & Stats Section */}
      <section className="flex items-center justify-center pt-36 pb-28 lg:pt-36 lg:pb-40 overflow-hidden bg-slate-50/50 bg-grid-pattern">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-96 h-96 bg-brand-light/80 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-[#c8e6c9]/80 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-[#a5d6a7]/60 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-5xl mx-auto mb-20">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 text-gray-900 drop-shadow-sm leading-tight animate-fade-in-up delay-100">
              Master Your Exams with <span className="gradient-text block">Sir Iftikhar</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed font-medium max-w-3xl mx-auto animate-fade-in-up delay-200">
              Expert subject explanations, comprehensive exam solutions, guess papers, and premium study notes to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up delay-300">
              <Link href="/courses" className="btn-primary flex items-center justify-center gap-3 text-lg px-10 py-4 rounded-full group">
                Start Learning <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/resources" className="px-10 py-4 bg-white/80 backdrop-blur-md text-gray-900 border border-gray-200 font-extrabold rounded-full hover:border-brand hover:text-brand hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-all transform hover:-translate-y-1 text-lg">
                Explore Free Resources
              </Link>
            </div>
          </div>
          
          <div className="glass-card-premium p-10 mx-auto animate-fade-in-up delay-400 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-bl-full -z-10 animate-float-soft"></div>
            <div className="flex flex-wrap justify-center gap-10 md:gap-20 text-center relative z-10">
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="bg-gradient-to-br from-brand-light to-[#c8e6c9] p-5 rounded-2xl group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300"><Users size={32} className="text-brand" /></div>
                <div>
                  <div className="font-extrabold text-3xl text-gray-900 mb-1">50k+</div>
                  <div className="text-gray-500 font-bold text-xs uppercase tracking-widest">Students</div>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="bg-gradient-to-br from-brand-light to-[#c8e6c9] p-5 rounded-2xl group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300"><BookOpen size={32} className="text-brand" /></div>
                <div>
                  <div className="font-extrabold text-3xl text-gray-900 mb-1">10+</div>
                  <div className="text-gray-500 font-bold text-xs uppercase tracking-widest">Courses</div>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-5 rounded-2xl group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300"><Star size={32} className="text-yellow-600 fill-current" /></div>
                <div>
                  <div className="font-extrabold text-3xl text-gray-900 mb-1">4.9</div>
                  <div className="text-gray-500 font-bold text-xs uppercase tracking-widest">Avg Rating</div>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="bg-gradient-to-br from-red-50 to-red-100 p-5 rounded-2xl group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300"><PlayCircle size={32} className="text-red-500" /></div>
                <div>
                  <div className="font-extrabold text-3xl text-gray-900 mb-1">100+</div>
                  <div className="text-gray-500 font-bold text-xs uppercase tracking-widest">Video Lessons</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <FeaturedSection featuredCourses={featuredCourses as any} featuredResources={featuredResources as any} />
    </div>
  );
}
