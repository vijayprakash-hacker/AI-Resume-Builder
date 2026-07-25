import React, { useState } from 'react';
import { 
  Wand2, 
  BarChart3, 
  FileCheck2, 
  Sparkles, 
  CheckCircle2, 
  CircleDot, 
  ArrowRight,
  TrendingUp 
} from 'lucide-react';
import { NavLink } from 'react-router';
 const Landing=() => {
  const [enabled, setEnabled] = useState(true);

  return (
    < >
      <div className="w-full max-h-full bg-[#F8FAFC] rounded-3xl p-6 md:p-10  ">
        
        {/* Top Header / Nav Bar */}
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <div className="flex items-center gap-2">
            <h1 className="text-sm md:text-base font-bold text-slate-900 tracking-tight">
              <NavLink   >AI Resume Builder & Analyzer</NavLink>
            </h1>
          </div>

          {/* Toggle Switch */}
          <button 
            onClick={() => setEnabled(!enabled)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${
              enabled ? 'bg-indigo-600' : 'bg-slate-300'
            }`}
          >
            <div 
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                enabled ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827] leading-tight">
              Build ATS-Optimized Resumes with AI
            </h2>
            
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Create professional resumes, analyze ATS score, match job descriptions and improve your chances of getting hired.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
                <NavLink to={"/login"}>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl shadow-lg shadow-indigo-200 transition-all text-sm">
                Create Resume
              </button>
              </NavLink>
              <button className="bg-white hover:bg-slate-50 text-slate-700 font-medium px-6 py-3 rounded-xl border border-slate-200 shadow-sm transition-all text-sm">
                Analyze Resume
              </button>
            </div>
          </div>

          {/* Right Column: Visual Graphic / Dashboard Mockup */}
          <div className="lg:col-span-7 relative flex justify-center items-center py-4">
            {/* Dashboard Container Box */}
            <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-md p-4 relative overflow-hidden min-h-70">
              
              {/* Dashboard Inner Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <div className="h-2.5 w-16 bg-slate-200 rounded-full"></div>
                <div className="flex gap-2 items-center">
                  <div className="h-2 w-12 bg-slate-100 rounded-full"></div>
                  <div className="bg-indigo-600 text-white text-[10px] px-2.5 py-1 rounded-md font-medium">
                    Make Resume
                  </div>
                </div>
              </div>

              {/* Dashboard Content Mock */}
              <div className="grid grid-cols-3 gap-3">
                {/* Left Side Mock Card */}
                <div className="col-span-1 bg-slate-50 p-3 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center">
                  <span className="text-[11px] text-slate-500 mb-1 font-medium">AI Score</span>
                  <span className="text-2xl font-bold text-slate-800">85</span>
                </div>

                {/* Main Visual Panels */}
                <div className="col-span-2 space-y-3">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-around">
                    {/* Donut Chart Mock */}
                    <div className="w-10 h-10 rounded-full border-4 border-indigo-600 border-t-emerald-400 flex items-center justify-center">
                      <span className="text-[9px] font-bold text-slate-700">76%</span>
                    </div>
                    {/* Circular Chart Mock 2 */}
                    <div className="w-10 h-10 rounded-full border-4 border-indigo-200 border-r-indigo-600 flex items-center justify-center">
                      <span className="text-[9px] font-bold text-indigo-600">82%</span>
                    </div>
                  </div>

                  {/* Progress Bars Mock */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-2">
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full w-[80%] rounded-full"></div>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[65%] rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Match Card (Overlaid element from image) */}
              <div className="absolute bottom-3 left-3 bg-white p-3 rounded-xl border border-slate-100 shadow-xl max-w-32.5">
                <div className="text-[11px] text-emerald-600 font-semibold mb-0.5">Good Match</div>
                <div className="text-xl font-bold text-emerald-600">92%</div>
                <div className="text-[9px] text-slate-400 mt-0.5">Estimation</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 mb-1">
              AI Resume Builder
            </h3>
            <p className="text-xs text-slate-500 leading-normal">
              Smart suggestions to build your resume
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 mb-1">
              ATS Score Analysis
            </h3>
            <p className="text-xs text-slate-500 leading-normal">
              Get detailed ATS score and insights
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 mb-1">
              Job Description Match
            </h3>
            <p className="text-xs text-slate-500 leading-normal">
              Match your resume with any job description
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mb-4">
              <Wand2 className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-slate-800 mb-1">
              AI Suggestions
            </h3>
            <p className="text-xs text-slate-500 leading-normal">
              Improve content with AI recommendations
            </p>
          </div>

        </div>
      </div>
      </>
  );
}
export default Landing;