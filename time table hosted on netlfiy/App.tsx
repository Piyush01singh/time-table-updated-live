import React, { useState, useEffect } from 'react';
import { USERS } from './constants';
import { UserData, LiveStatus } from './types';
import { getLiveStatus } from './utils/timeHelper';
import { SelectionCard } from './components/SelectionCard';
import { TimetableGrid } from './components/TimetableGrid';
import { StatusBanner } from './components/StatusBanner';
import { Moon, Sun, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
       return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const [liveStatus, setLiveStatus] = useState<LiveStatus>(getLiveStatus());

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveStatus(getLiveStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => setDarkMode(!darkMode);
  const handleBack = () => setSelectedUser(null);

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-black text-slate-900 dark:text-slate-100 transition-colors duration-500 selection:bg-indigo-500 selection:text-white flex flex-col overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 w-full flex-1 flex flex-col h-full">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-2 flex-shrink-0">
          <div 
            onClick={() => setSelectedUser(null)} 
            className="cursor-pointer select-none"
          >
            <h1 className="text-lg font-extrabold tracking-tighter text-slate-900 dark:text-white">
              Time<span className="text-indigo-600">Table</span>.
            </h1>
            <p className="text-[10px] font-medium text-slate-400 mt-0.5 uppercase tracking-widest">
              {liveStatus.day} • {liveStatus.time}
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            {selectedUser && (
              <button 
                onClick={handleBack}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-400 transition-all"
              >
                Change User
              </button>
            )}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:shadow-md transition-all"
            >
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col h-full overflow-hidden">
          {!selectedUser ? (
            // Selection Screen - Centered and Minimal
            <div className="flex-1 flex flex-col justify-center items-center w-full max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-xs md:max-w-none animate-slide-up">
                {USERS.map((user) => (
                  <SelectionCard 
                    key={user.id} 
                    user={user} 
                    onSelect={setSelectedUser} 
                  />
                ))}
              </div>
            </div>
          ) : (
            // Timetable Screen
            <div className="flex flex-col gap-4 max-w-6xl mx-auto w-full pt-2 h-full overflow-y-auto no-scrollbar">
               <button 
                onClick={handleBack}
                className="md:hidden w-fit flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-1"
              >
                <ArrowLeft size={14} />
                Back
              </button>

              <StatusBanner user={selectedUser} status={liveStatus} />
              
              <div className="pb-10">
                <div className="flex items-end justify-between mb-4 px-1">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Current Schedule</p>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        {selectedUser.name}
                    </h2>
                  </div>
                  
                  <div className="hidden md:flex gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Lecture
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Practical
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span> Tutorial
                      </span>
                  </div>
                </div>

                <TimetableGrid user={selectedUser} status={liveStatus} />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;