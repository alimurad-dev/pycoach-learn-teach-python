import React, { useState } from 'react';
import { DailyContent } from '../types';
import { Play, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';

interface LearningStudioProps {
  content: DailyContent;
  onComplete: () => void;
}

export const LearningStudio: React.FC<LearningStudioProps> = ({ content, onComplete }) => {
  const [code, setCode] = useState(content.codeSnippet);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'theory' | 'project'>('theory');

  const handleRun = () => {
    setIsRunning(true);
    setOutput('Running...');
    // Simulate execution delay
    setTimeout(() => {
      setOutput(content.expectedOutput);
      setIsRunning(false);
    }, 800);
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col lg:flex-row gap-6">
      {/* Left Panel: Learning Content */}
      <div className="lg:w-1/2 flex flex-col h-full bg-dark-800 rounded-xl border border-dark-900 overflow-hidden">
        <div className="flex border-b border-dark-900">
          <button 
            onClick={() => setActiveTab('theory')}
            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'theory' ? 'text-blue-400 border-b-2 border-blue-400' : 'text-slate-400 hover:text-white'}`}
          >
            Day {content.day}: {content.title}
          </button>
          <button 
            onClick={() => setActiveTab('project')}
            className={`px-6 py-3 text-sm font-medium transition-colors ${activeTab === 'project' ? 'text-purple-400 border-b-2 border-purple-400' : 'text-slate-400 hover:text-white'}`}
          >
            Mini Project
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {activeTab === 'theory' ? (
            <div className="space-y-6">
              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-slate-300 leading-relaxed">{content.description}</p>
                <h3 className="text-xl font-bold text-white mt-6 mb-2">Core Concept</h3>
                <p className="text-slate-400">{content.theory}</p>
              </div>

              <div className="bg-blue-900/20 border border-blue-900/50 p-4 rounded-lg flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <h4 className="font-medium text-blue-300">Pro Tip</h4>
                  <p className="text-sm text-blue-200/70 mt-1">{content.troubleshooting[0]?.issue ? `Watch out for: ${content.troubleshooting[0].issue}` : "Always comment your code!"}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Real World Application</h3>
                <p className="text-slate-400 text-sm">Concepts from this lesson are used in: {content.category === 'Basics' ? 'Automation scripts, Data Analysis tools' : 'Web servers, AI models'}.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{content.miniProject.title}</h3>
                <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${content.miniProject.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                  {content.miniProject.difficulty}
                </div>
                <p className="text-slate-300 mt-4">{content.miniProject.description}</p>
              </div>

              <div className="bg-dark-900/50 p-4 rounded-lg border border-dark-700">
                <h4 className="font-medium text-slate-200 mb-3">Requirements:</h4>
                <ul className="space-y-2">
                  {content.miniProject.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-4 border-t border-dark-900 flex justify-end">
           <button onClick={onComplete} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <CheckCircle className="w-4 h-4" />
            Mark Complete
           </button>
        </div>
      </div>

      {/* Right Panel: Code Editor */}
      <div className="lg:w-1/2 flex flex-col h-full gap-4">
        <div className="flex-1 bg-dark-950 rounded-xl border border-dark-900 flex flex-col overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between px-4 py-2 bg-dark-900 border-b border-black/20">
            <span className="text-xs font-mono text-slate-400">main.py</span>
            <button 
              onClick={handleRun}
              disabled={isRunning}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-xs font-bold transition-all"
            >
              <Play className="w-3 h-3 fill-current" />
              {isRunning ? 'Running...' : 'RUN CODE'}
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 w-full bg-[#0d1117] text-slate-300 font-mono text-sm p-4 outline-none resize-none selection:bg-blue-900/50"
            spellCheck={false}
          />
        </div>

        <div className="h-1/3 bg-black rounded-xl border border-dark-900 flex flex-col overflow-hidden">
           <div className="px-4 py-2 bg-dark-900/50 border-b border-white/5 text-xs font-mono text-slate-500 uppercase tracking-wider">Terminal</div>
           <div className="flex-1 p-4 font-mono text-sm text-green-400 overflow-y-auto">
             {output ? (
               <pre className="whitespace-pre-wrap">{output}</pre>
             ) : (
               <span className="text-slate-600 italic">Click 'Run Code' to see output...</span>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};