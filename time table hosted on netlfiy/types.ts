export type UserKey = 'piyush' | 'pavan' | 'tashu';

export interface Course {
  code: string;
  name: string;
  room: string;
  type: 'Lecture' | 'Practical' | 'Tutorial';
}

export interface TimeSlot {
  id: number;
  startTime: string; // "09:00"
  endTime: string;   // "10:00"
  display: string;   // "09:00 - 10:00"
}

export interface DaySchedule {
  [slotId: number]: Course | null; // Using slot ID as key
}

export interface WeekSchedule {
  Monday: DaySchedule;
  Tuesday: DaySchedule;
  Wednesday: DaySchedule;
  Thursday: DaySchedule;
  Friday: DaySchedule;
  Saturday: DaySchedule; // Usually mostly empty but included
}

export interface UserData {
  id: UserKey;
  name: string;
  avatarColor: string; // Tailwind class
  schedule: WeekSchedule;
}

export interface LiveStatus {
  day: string;
  time: string;
  currentSlotId: number | null;
  nextSlotId: number | null;
  isWeekend: boolean;
}