import React from 'react';
import { DailyContent } from '../types';
import { DollarSign, Briefcase, TrendingUp, ExternalLink } from 'lucide-react';

interface MonetizationHubProps {
  contents: DailyContent[];
}

export const MonetizationHub: React.FC<MonetizationHubProps> = ({ contents }) => {
  return (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 p-6 rounded-xl border border-emerald-800/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400"><DollarSign className="w-5 h-5" /></div>
            <span className="text-emerald-200 text-sm font-medium">Total Earnings</span>
          </div>
          <p className="text-3xl font-bold text-white">$150.00</p>
          <p className="text-xs text-emerald-400 mt-1">+12% this week</p>
        </div>

        <div className="bg-dark-800 p-6 rounded-xl border border-dark-900">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Briefcase className="w-5 h-5" /></div>
            <span className="text-slate-300 text-sm font-medium">Active Gigs</span>
          </div>
          <p className="text-3xl font-bold text-white">2</p>
          <p className="text-xs text-slate-500 mt-1">Upwork & Fiverr</p>
        </div>

        <div className="bg-dark-800 p-6 rounded-xl border border-dark-900">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><TrendingUp className="w-5 h-5" /></div>
            <span className="text-slate-300 text-sm font-medium">Product Sales</span>
          </div>
          <p className="text-3xl font-bold text-white">5</p>
          <p className="text-xs text-slate-500 mt-1">Python Cheat Sheets</p>
        </div>
      </div>

      {/* Actionable Opportunities */}
      <h3 className="text-xl font-bold text-white mt-8 mb-4">Unlockable Income Streams</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {contents.slice(0, 4).map((day) => (
           <div key={day.day} className="bg-dark-800 rounded-xl border border-dark-900 p-6 hover:border-amber-500/30 transition-colors">
             <div className="flex justify-between items-start mb-3">
               <span className="text-xs font-mono text-amber-500 uppercase tracking-wider">Day {day.day} Skill</span>
               <button className="text-slate-500 hover:text-white"><ExternalLink className="w-4 h-4" /></button>
             </div>
             <h4 className="text-lg font-bold text-white mb-2">{day.title}</h4>
             <div className="bg-dark-900/50 p-3 rounded-lg border border-dark-700 mb-4">
                <p className="text-sm text-slate-300 italic">"{day.monetizationTip}"</p>
             </div>
             <button className="w-full py-2 bg-dark-700 hover:bg-amber-600 hover:text-white text-slate-300 rounded-lg text-sm font-medium transition-colors">
               Start Drafting Gig
             </button>
           </div>
        ))}
      </div>
    </div>
  );
};