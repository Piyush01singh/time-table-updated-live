import React from 'react';
import { UserData } from '../types';
import { ArrowRight } from 'lucide-react';

interface Props {
  user: UserData;
  onSelect: (user: UserData) => void;
}

export const SelectionCard: React.FC<Props> = ({ user, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(user)}
      className="group w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex items-center gap-3 text-left transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg hover:-translate-y-0.5"
    >
      <div className={`w-10 h-10 rounded-lg ${user.avatarColor} flex items-center justify-center text-white shadow-md shrink-0`}>
        <span className="font-bold text-base">{user.name.charAt(0)}</span>
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-bold text-slate-900 dark:text-white truncate leading-tight">{user.name}</h3>
        <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">View Schedule</p>
      </div>

      <div className="w-6 h-6 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white group-hover:border-slate-900 dark:group-hover:border-white transition-all duration-300 shrink-0">
        <ArrowRight size={12} />
      </div>
    </button>
  );
};