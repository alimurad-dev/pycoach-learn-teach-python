import React from 'react';
import { ProjectStatus } from '../types';
import { Github, Share2, MoreVertical } from 'lucide-react';

interface MiniProjectsProps {
  projects: ProjectStatus[];
}

export const MiniProjects: React.FC<MiniProjectsProps> = ({ projects }) => {
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'In Progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">My Projects</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-dark-800 border border-dark-700 text-sm text-slate-300 rounded-lg hover:text-white hover:border-dark-600">All</button>
          <button className="px-4 py-2 bg-dark-800 border border-dark-700 text-sm text-slate-300 rounded-lg hover:text-white hover:border-dark-600">Pending</button>
          <button className="px-4 py-2 bg-dark-800 border border-dark-700 text-sm text-slate-300 rounded-lg hover:text-white hover:border-dark-600">Completed</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="group bg-dark-800 rounded-xl border border-dark-900 shadow-lg overflow-hidden hover:border-blue-500/50 transition-all">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
                <button className="text-slate-500 hover:text-white">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-4">{project.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-dark-700">
                <span className="text-xs text-slate-500">Day {project.day}</span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button title="View Code" className="p-2 bg-dark-700 rounded-lg hover:bg-dark-600 text-slate-300 hover:text-white">
                     <Github className="w-4 h-4" />
                   </button>
                   <button title="Share to Facebook" className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 text-white">
                     <Share2 className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Add New Placeholder */}
        <div className="border-2 border-dashed border-dark-700 rounded-xl flex flex-col items-center justify-center p-6 text-slate-500 hover:text-slate-300 hover:border-dark-600 cursor-pointer transition-colors min-h-[200px]">
          <span className="text-4xl mb-2">+</span>
          <span className="text-sm font-medium">Start New Project</span>
        </div>
      </div>
    </div>
  );
};