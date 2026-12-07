import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { UserStats } from '../types';
import { TrendingUp, Calendar, CheckCircle, DollarSign } from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
}

const data = [
  { name: 'Day 1', progress: 20, engagement: 15 },
  { name: 'Day 2', progress: 45, engagement: 30 },
  { name: 'Day 3', progress: 60, engagement: 85 },
  { name: 'Day 4', progress: 75, engagement: 50 },
  { name: 'Day 5', progress: 85, engagement: 120 },
];

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-dark-800 p-6 rounded-xl border border-dark-900 shadow-lg">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-slate-100 mt-2">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color} bg-opacity-20`}>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
    </div>
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Welcome back, Coach!</h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Days Completed" value={stats.daysCompleted} icon={CheckCircle} color="bg-green-500 text-green-500" />
        <StatCard title="Current Streak" value={`${stats.currentStreak} Days`} icon={Calendar} color="bg-blue-500 text-blue-500" />
        <StatCard title="Projects Built" value={stats.projectsBuilt} icon={TrendingUp} color="bg-purple-500 text-purple-500" />
        <StatCard title="Total Earnings" value={`$${stats.earnings}`} icon={DollarSign} color="bg-amber-500 text-amber-500" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-dark-800 p-6 rounded-xl border border-dark-900 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-4">Learning Progress</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                <Line type="monotone" dataKey="progress" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-dark-800 p-6 rounded-xl border border-dark-900 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-4">Post Engagement</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
                <Bar dataKey="engagement" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};