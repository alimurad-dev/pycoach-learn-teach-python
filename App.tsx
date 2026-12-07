import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  PenTool, 
  Share2, 
  DollarSign, 
  Users, 
  Settings,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { LearningStudio } from './components/LearningStudio';
import { SocialCreator } from './components/SocialCreator';
import { MiniProjects } from './components/MiniProjects';
import { MonetizationHub } from './components/MonetizationHub';
import { CURRICULUM, PROJECTS_DATA, INITIAL_STATS } from './constants';
import { ViewState, DailyContent } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState(INITIAL_STATS);

  const activeContent: DailyContent = CURRICULUM.find(c => c.day === currentDay) || CURRICULUM[0];

  const handleCompleteLesson = () => {
    setStats(prev => ({
      ...prev,
      daysCompleted: prev.daysCompleted + 1,
      currentStreak: prev.currentStreak + 1
    }));
    alert("Congratulations! Day completed.");
  };

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        currentView === view 
          ? 'bg-blue-600 text-white shadow-blue-900/20 shadow-lg' 
          : 'text-slate-400 hover:bg-dark-800 hover:text-slate-200'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 flex overflow-hidden font-sans">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-0 opacity-0'} bg-dark-900 border-r border-dark-800 flex-shrink-0 transition-all duration-300 ease-in-out overflow-hidden h-screen fixed md:relative z-20`}
      >
        <div className="p-6 flex items-center gap-3 border-b border-dark-800">
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white">Py</div>
          <h1 className="font-bold text-xl tracking-tight text-white">PyCoach</h1>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          <div className="text-xs font-semibold text-slate-500 px-4 mb-2 uppercase tracking-wider">Overview</div>
          <NavItem view={ViewState.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
          
          <div className="text-xs font-semibold text-slate-500 px-4 mb-2 mt-6 uppercase tracking-wider">Learning</div>
          <NavItem view={ViewState.LEARNING} icon={BookOpen} label="Daily Lesson" />
          <NavItem view={ViewState.PROJECTS} icon={PenTool} label="Mini Projects" />
          
          <div className="text-xs font-semibold text-slate-500 px-4 mb-2 mt-6 uppercase tracking-wider">Growth</div>
          <NavItem view={ViewState.TEACHING} icon={Share2} label="Teach & Post" />
          <NavItem view={ViewState.MONETIZATION} icon={DollarSign} label="Monetization" />
          <NavItem view={ViewState.COMMUNITY} icon={Users} label="Community" />
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-dark-800 bg-dark-900">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-700"></div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Alex Coder</p>
              <p className="text-xs text-slate-500 truncate">Pro Member</p>
            </div>
            <Settings className="w-4 h-4 text-slate-500 hover:text-white cursor-pointer" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header */}
        <header className="h-16 bg-dark-900/50 backdrop-blur-md border-b border-dark-800 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-dark-800 rounded-lg text-slate-400">
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            {currentView === ViewState.LEARNING || currentView === ViewState.TEACHING ? (
              <div className="flex items-center bg-dark-800 rounded-lg p-1">
                 {CURRICULUM.slice(0, 4).map((c) => (
                   <button 
                    key={c.day}
                    onClick={() => setCurrentDay(c.day)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${currentDay === c.day ? 'bg-dark-700 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                   >
                     Day {c.day}
                   </button>
                 ))}
              </div>
            ) : (
              <h2 className="text-lg font-semibold text-white capitalize">{currentView.toLowerCase().replace('_', ' ')}</h2>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-dark-800 rounded-full border border-dark-700">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-slate-300">System Online</span>
            </div>
          </div>
        </header>

        {/* Scrollable View Area */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {currentView === ViewState.DASHBOARD && <Dashboard stats={stats} />}
            
            {currentView === ViewState.LEARNING && (
              <LearningStudio content={activeContent} onComplete={handleCompleteLesson} />
            )}
            
            {currentView === ViewState.TEACHING && (
              <SocialCreator content={activeContent} />
            )}

            {currentView === ViewState.PROJECTS && (
              <MiniProjects projects={PROJECTS_DATA} />
            )}

            {currentView === ViewState.MONETIZATION && (
              <MonetizationHub contents={CURRICULUM} />
            )}

            {currentView === ViewState.COMMUNITY && (
              <div className="flex flex-col items-center justify-center h-96 text-slate-500">
                <Users className="w-16 h-16 mb-4 opacity-50" />
                <h3 className="text-xl font-semibold text-white">Community Hub</h3>
                <p className="mt-2">Connect with other learners (Coming Soon)</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;