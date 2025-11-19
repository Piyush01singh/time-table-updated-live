import React from 'react';
import { UserData, LiveStatus, Course, TimeSlot } from '../types';
import { TIME_SLOTS } from '../constants';
import { Clock, MapPin } from 'lucide-react';

interface Props {
  user: UserData;
  status: LiveStatus;
}

export const StatusBanner: React.FC<Props> = ({ user, status }) => {
  const { day, currentSlotId, nextSlotId, isWeekend } = status;

  // Helper to get course details safely
  const getCourse = (slotId: number): Course | null => {
    const daySchedule = user.schedule[day as keyof typeof user.schedule];
    return daySchedule ? daySchedule[slotId] : null;
  };

  // Helper to find the next actual class, skipping free periods
  const findNextUpcomingClass = (startSlotId: number): { course: Course, slot: TimeSlot } | null => {
    const daySchedule = user.schedule[day as keyof typeof user.schedule];
    if (!daySchedule) return null;

    const upcomingSlots = TIME_SLOTS
        .filter(s => s.id >= startSlotId)
        .sort((a, b) => a.id - b.id);

    for (const slot of upcomingSlots) {
        const course = daySchedule[slot.id];
        if (course) {
            return { course, slot };
        }
    }
    return null;
  };

  let message = "";
  let course: Course | null = null;
  let timeDisplay = "";
  let variant: 'active' | 'upcoming' | 'free' = 'free';

  if (isWeekend) {
    message = "It's the weekend";
  } else if (currentSlotId !== null && currentSlotId !== undefined) {
    const currentCourse = getCourse(currentSlotId);
    if (currentCourse) {
      variant = 'active';
      message = "Happening Now";
      course = currentCourse;
      timeDisplay = TIME_SLOTS.find(s => s.id === currentSlotId)?.display || "";
    } else {
       const lookaheadId = nextSlotId !== null ? nextSlotId : currentSlotId + 1;
       const nextInfo = findNextUpcomingClass(lookaheadId);
       
       if (nextInfo) {
           variant = 'upcoming';
           message = "Coming Up";
           course = nextInfo.course;
           timeDisplay = nextInfo.slot.display;
       } else {
           message = "Day Complete";
       }
    }
  } else if (nextSlotId !== null) {
    const nextInfo = findNextUpcomingClass(nextSlotId);
    if (nextInfo) {
        variant = 'upcoming';
        message = "Next Class";
        course = nextInfo.course;
        timeDisplay = nextInfo.slot.display;
    } else {
        message = "No classes today";
    }
  } else {
      message = "No classes";
  }

  if (isWeekend || !course) {
      return (
        <div className="mb-8 p-8 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 text-center animate-slide-up shadow-sm backdrop-blur-sm">
            <h3 className="text-xl font-medium text-slate-800 dark:text-slate-200">{message}</h3>
            {isWeekend && <p className="text-slate-400 mt-2 text-sm">Enjoy your time off</p>}
        </div>
      )
  }

  return (
    <div className="mb-8 group relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all duration-500 animate-slide-up">
      <div className={`absolute top-0 left-0 w-full h-1 rounded-t-2xl ${variant === 'active' ? 'bg-emerald-500' : 'bg-indigo-500'}`} />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className={`
              text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full
              ${variant === 'active' 
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400' 
                : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400'}
            `}>
              {message}
            </span>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {course.name}
            </h2>
            <div className="flex items-center gap-3 mt-2 text-slate-500 dark:text-slate-400">
              <span className="font-mono text-xs font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300">
                {course.code}
              </span>
              <span>•</span>
              <span className="text-sm font-medium">{course.type}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto pt-4 md:pt-0 border-t md:border-0 border-slate-50 dark:border-slate-800">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <Clock size={18} className="text-slate-400" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Time</p>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{timeDisplay}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <MapPin size={18} className="text-slate-400" />
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Room</p>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">{course.room}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};