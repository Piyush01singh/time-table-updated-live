import React, { useState, useEffect } from 'react';
import { UserData, LiveStatus } from '../types';
import { TIME_SLOTS, DAYS } from '../constants';
import { getDayAbbreviation } from '../utils/timeHelper';
import { MapPin } from 'lucide-react';

interface Props {
  user: UserData;
  status: LiveStatus;
}

export const TimetableGrid: React.FC<Props> = ({ user, status }) => {
  const [activeDay, setActiveDay] = useState(status.day);

  useEffect(() => {
    if (DAYS.includes(status.day)) {
      setActiveDay(status.day);
    } else {
      setActiveDay('Monday');
    }
  }, [status.day]);

  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
      {/* --- Mobile View (Minimal Vertical) --- */}
      <div className="block md:hidden">
        {/* Day Selector */}
        <div className="sticky top-0 z-30 bg-white/95 dark:bg-slate-950/95 backdrop-blur py-3 -mx-4 px-4 mb-6 border-b border-slate-100 dark:border-slate-900">
          <div className="flex overflow-x-auto gap-2 no-scrollbar">
            {DAYS.map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`
                  flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all duration-300
                  ${activeDay === day 
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}
                `}
              >
                {day === status.day ? 'Today' : getDayAbbreviation(day)}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4 pb-10 px-1">
          {TIME_SLOTS.map((slot) => {
            const daySchedule = user.schedule[activeDay as keyof typeof user.schedule] || {};
            const course = daySchedule[slot.id];
            const isCurrent = activeDay === status.day && status.currentSlotId === slot.id;
            
            if (!course && !isCurrent) return null;

            return (
              <div key={slot.id} className={`relative flex gap-4 ${isCurrent ? 'opacity-100' : 'opacity-90'}`}>
                <div className="flex flex-col items-center pt-1">
                  <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-emerald-500 ring-4 ring-emerald-100 dark:ring-emerald-900/30' : 'bg-slate-300 dark:bg-slate-700'}`} />
                  <div className="w-px h-full bg-slate-200 dark:bg-slate-800 my-2" />
                </div>

                <div className="flex-1 pb-6">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">
                    {slot.display}
                  </p>

                  {course ? (
                    <div className={`
                      p-5 rounded-2xl transition-all
                      ${isCurrent 
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xl' 
                        : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700'}
                    `}>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className={`font-bold text-lg leading-tight ${isCurrent ? 'text-white dark:text-slate-900' : 'text-slate-900 dark:text-white'}`}>
                          {course.name}
                        </h3>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${isCurrent ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-700'}`}>
                          {course.code}
                        </span>
                      </div>
                      <p className={`text-sm mb-3 ${isCurrent ? 'text-slate-300 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400'}`}>
                        {course.type}
                      </p>
                      <div className={`flex items-center gap-1.5 text-xs font-medium ${isCurrent ? 'text-emerald-300 dark:text-emerald-600' : 'text-slate-400'}`}>
                        <MapPin size={12} />
                        {course.room}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-dashed border-slate-200 dark:border-slate-800">
                      <span className="text-sm text-slate-400">Free Period</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
           {Object.keys(user.schedule[activeDay as keyof typeof user.schedule] || {}).length === 0 && (
              <div className="text-center py-12">
                  <p className="text-slate-400 font-medium">No classes for {activeDay}</p>
              </div>
          )}
        </div>
      </div>

      {/* --- Desktop View (Sleek Table) --- */}
      <div className="hidden md:block">
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[1000px]">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <th className="p-4 w-28 text-left sticky left-0 z-20 bg-white dark:bg-slate-900">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-2">Day</span>
                  </th>
                  {TIME_SLOTS.map((slot) => (
                    <th key={slot.id} className="p-4 min-w-[120px] text-left">
                      <div className={`
                        text-[10px] font-bold uppercase tracking-wider 
                        ${status.currentSlotId === slot.id ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}
                      `}>
                        {slot.display}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DAYS.map((day) => {
                  const isToday = day === status.day;
                  const dayData = user.schedule[day as keyof typeof user.schedule] || {};

                  return (
                    <tr 
                      key={day} 
                      className={`
                        group transition-colors duration-300 border-b border-slate-50 dark:border-slate-800/50 last:border-0
                        ${isToday ? 'bg-slate-50/50 dark:bg-slate-800/20' : 'hover:bg-slate-50/30 dark:hover:bg-slate-800/10'}
                      `}
                    >
                      <td className={`
                        p-4 sticky left-0 z-10 group-hover:bg-slate-50/30 dark:group-hover:bg-slate-900
                        ${isToday ? 'bg-slate-50/50 dark:bg-slate-900' : 'bg-white dark:bg-slate-900'}
                      `}>
                        <div className="flex items-center gap-3 pl-2">
                          <div className={`w-1 h-8 rounded-full ${isToday ? 'bg-indigo-500' : 'bg-slate-200 dark:bg-slate-800'}`} />
                          <span className={`text-sm font-bold ${isToday ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                            {getDayAbbreviation(day)}
                          </span>
                        </div>
                      </td>
                      
                      {TIME_SLOTS.map((slot) => {
                        const course = dayData[slot.id];
                        const isCurrentClass = isToday && status.currentSlotId === slot.id;

                        return (
                          <td key={`${day}-${slot.id}`} className="p-2 relative h-28 align-top">
                            {course ? (
                              <div className={`
                                h-full w-full p-3 rounded-xl transition-all duration-300
                                flex flex-col justify-between border
                                ${isCurrentClass 
                                    ? 'bg-slate-900 dark:bg-white border-slate-900 dark:border-white shadow-lg transform scale-[1.02] z-10' 
                                    : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-md'}
                              `}>
                                <div>
                                  <div className="flex justify-between items-start mb-1">
                                    <span className={`
                                      text-[10px] font-bold tracking-wider
                                      ${isCurrentClass ? 'text-slate-400 dark:text-slate-500' : 'text-slate-400'}
                                    `}>
                                        {course.code}
                                    </span>
                                  </div>
                                  <p className={`
                                    text-xs font-bold leading-snug line-clamp-2
                                    ${isCurrentClass ? 'text-white dark:text-slate-900' : 'text-slate-700 dark:text-slate-200'}
                                  `}>
                                    {course.name}
                                  </p>
                                </div>
                                
                                <div className="flex items-center justify-between mt-2">
                                    <span className={`
                                        text-[9px] font-semibold px-1.5 py-0.5 rounded
                                        ${isCurrentClass 
                                          ? 'bg-white/20 text-white dark:bg-slate-900/10 dark:text-slate-900' 
                                          : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'}
                                    `}>
                                        {course.type.substring(0,3)}
                                    </span>
                                    <div className={`flex items-center gap-1 text-[10px] ${isCurrentClass ? 'text-emerald-400 dark:text-emerald-600' : 'text-slate-400'}`}>
                                      <MapPin size={10} />
                                      <span>{course.room}</span>
                                    </div>
                                </div>
                              </div>
                            ) : (
                              <div className="h-full w-full rounded-xl transition-all hover:bg-slate-50 dark:hover:bg-slate-800/30" />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};