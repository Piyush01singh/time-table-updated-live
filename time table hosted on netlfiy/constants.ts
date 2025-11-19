import { TimeSlot, UserData } from './types';

export const TIME_SLOTS: TimeSlot[] = [
  { id: 0, startTime: "08:00", endTime: "09:00", display: "8 AM - 9 AM" },
  { id: 1, startTime: "09:00", endTime: "10:00", display: "9 AM - 10 AM" },
  { id: 2, startTime: "10:00", endTime: "11:00", display: "10 AM - 11 AM" },
  { id: 3, startTime: "11:00", endTime: "12:00", display: "11 AM - 12 PM" },
  { id: 4, startTime: "12:00", endTime: "13:00", display: "12 PM - 1 PM" },
  { id: 5, startTime: "13:00", endTime: "14:00", display: "1 PM - 2 PM" },
  { id: 6, startTime: "14:00", endTime: "15:00", display: "2 PM - 3 PM" },
  { id: 7, startTime: "15:00", endTime: "16:00", display: "3 PM - 4 PM" },
  { id: 8, startTime: "16:00", endTime: "17:00", display: "4 PM - 5 PM" },
  { id: 9, startTime: "17:00", endTime: "18:00", display: "5 PM - 6 PM" },
];

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Helper to create course objects
const c = (code: string, name: string, room: string, type: 'Lecture' | 'Practical' | 'Tutorial') => ({ code, name, room, type });

export const USERS: UserData[] = [
  {
    id: 'pavan',
    name: 'Pavan',
    avatarColor: 'bg-emerald-500',
    schedule: {
      Monday: { 
        5: c('INT252', 'Front-end', '36-501', 'Practical'),
        6: c('INT252', 'Front-end', '36-501', 'Practical'),
        7: c('INT222', 'Backend Web Dev', '36-501', 'Lecture'),
        8: c('INT222', 'Backend Web Dev', '36-501', 'Lecture')
      },
      Tuesday: {
        5: c('INT373', 'Agile', '37-708', 'Lecture')
      },
      Wednesday: {
        5: c('INT373', 'Agile', '36-505', 'Lecture'),
        6: c('INT222', 'Backend Web Dev', '33-311', 'Practical'),
        7: c('INT222', 'Backend Web Dev', '33-311', 'Practical'),
        8: c('CSE330', 'Algorithms', '33-311', 'Practical')
      },
      Thursday: {
        2: c('PEAS05', 'Analytical Skills', '27-104A', 'Lecture'),
        3: c('PEAS05', 'Analytical Skills', '27-104A', 'Lecture'),
        5: c('INT373', 'Agile', '36-503', 'Practical'),
        7: c('CSE330', 'Algorithms', '36-802', 'Lecture'),
        8: c('CSE330', 'Algorithms', '36-802', 'Lecture')
      },
      Friday: {
        5: c('INT373', 'Agile', '37-706', 'Practical'),
        6: c('INT252', 'Front-end', '33-602', 'Lecture'),
        7: c('INT252', 'Front-end', '33-602', 'Lecture')
      },
      Saturday: {}
    }
  },
  {
    id: 'piyush',
    name: 'Piyush',
    avatarColor: 'bg-blue-500',
    schedule: {
      Monday: {
        5: c('INT394', 'Machine Learning', '37-703', 'Lecture')
       },
      Tuesday: {
        5: c('CSE224', 'Android Development', '37-703', 'Lecture'),
        6: c('INT395', 'Supervised Learning', '37-609', 'Lecture'),
        7: c('INT395', 'Supervised Learning', '37-609', 'Lecture'),
        8: c('INT394', 'Verbal Ability', '37-609', 'Lecture'),
        9: c('PEV301', 'Verbal Ability', '37-609', 'Tutorial')
      },
      Wednesday: {
        5: c('CSE224', 'Android Development', '36-503', 'Lecture'),
        6: c('PEV301', 'Verbal Ability', '37-606', 'Lecture'),
        7: c('INT394', 'Machine Learning', '37-609', 'Lecture'),
        8: c('INT394', 'Machine Learning', '37-609', 'Lecture')
      },
      Thursday: {
        2: c('PEAS05', 'Analytical Skills', '34-604', 'Lecture'),
        3: c('PEAS05', 'Analytical Skills', '34-604', 'Lecture'),
        5: c('CSE224', 'Android Development', '36-502', 'Practical'),
        6: c('INT395', 'Supervised Learning', '37-610', 'Practical'),
        7: c('INT395', 'Superviesd Learning', '37-610', 'Practical')
      },
      Friday: {
        3: c('INT395', 'Supervised Learning', '37-908', 'Lecture'),
        5: c('CSE224', 'Android Development', '37-904', 'Practical'),
        7: c('PEV301', 'Verbal Ability', '37-609', 'Lecture')
      },
      Saturday: {}
    }
  },
  {
    id: 'tashu',
    name: 'Tashu',
    avatarColor: 'bg-purple-500',
    schedule: {
      Monday: { 
        1: c('PEAS05', 'Analytical Skills', '38-808', 'Lecture'),
        2: c('PEAS05', 'Analytical Skills', '38-808', 'Lecture'),
        3: c('INT252', 'Front-end', '37-709', 'Lecture'),
        4: c('INT252', 'Front-end', '37-709', 'Lecture'),
      },
      Tuesday: {
        0: c('PEV301', 'Verbal Ability', '37-709', 'Lecture'),
        1: c('INT222', 'Backend Web Dev', '37-709', 'Lecture'),
        2: c('INT222', 'Backend Web Dev', '37-709', 'Lecture'),
        5: c('CSE224', 'Android Development', '37-607', 'Lecture')
      },
      Wednesday: {
        0: c('PEV301', 'Verbal Ability', '37-709', 'Tutorial'),
        1: c('PEV301', 'Verbal Ability', '37-709', 'Tutorial'),
        5: c('CSE224', 'Android Development', '36-502A', 'Lecture')
      },
      Thursday: {
        1: c('INT222', 'Backend Web Dev', '37-709', 'Practical'),
        2: c('INT222', 'Backend Web Dev', '37-709', 'Practical'),
        3: c('PEV301', 'Verbal Ability', '37-709', 'Lecture'),
        5: c('CSE224', 'Android Development', '36-501', 'Practical')
      },
      Friday: {
        2: c('INT252', 'Front-end', '37-709', 'Practical'),
        3: c('INT252', 'Front-end', '37-709', 'Practical'),
        5: c('CSE224', 'Android Development', '37-911', 'Practical')
      },
      Saturday: {}
    }
  }
];