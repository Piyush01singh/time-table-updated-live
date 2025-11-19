import { TIME_SLOTS, DAYS } from '../constants';
import { LiveStatus } from '../types';

export const getLiveStatus = (): LiveStatus => {
  const now = new Date();
  const currentDayIndex = now.getDay(); // 0 = Sun, 1 = Mon...
  // Adjust logic: if Sunday (0), map to something else or handle as weekend
  const isWeekend = currentDayIndex === 0;
  
  // Map JS getDay() (0-6) to our DAYS array (0=Mon, 5=Sat)
  // JS: 0(Sun), 1(Mon)... 6(Sat).
  // Our Array: 0(Mon)... 5(Sat).
  // So if JS is 1, index is 0. If JS is 6, index is 5.
  const arrayDayIndex = currentDayIndex === 0 ? -1 : currentDayIndex - 1;
  
  const dayName = arrayDayIndex >= 0 && arrayDayIndex < DAYS.length ? DAYS[arrayDayIndex] : 'Sunday';
  
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  let currentSlotId: number | null = null;
  let nextSlotId: number | null = null;

  // Find current slot
  for (const slot of TIME_SLOTS) {
    const [startH, startM] = slot.startTime.split(':').map(Number);
    const [endH, endM] = slot.endTime.split(':').map(Number);
    
    const startTotal = startH * 60 + startM;
    const endTotal = endH * 60 + endM;

    if (currentMinutes >= startTotal && currentMinutes < endTotal) {
      currentSlotId = slot.id;
      // Next slot is simply current + 1, if it exists
      if (TIME_SLOTS.find(s => s.id === slot.id + 1)) {
        nextSlotId = slot.id + 1;
      }
      break;
    }
  }

  // If no current slot, find the immediate next one today
  if (!currentSlotId) {
    for (const slot of TIME_SLOTS) {
      const [startH, startM] = slot.startTime.split(':').map(Number);
      const startTotal = startH * 60 + startM;
      
      if (currentMinutes < startTotal) {
        nextSlotId = slot.id;
        break;
      }
    }
  }

  // Format nice time string
  const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

  return {
    day: dayName,
    time: timeString,
    currentSlotId,
    nextSlotId,
    isWeekend
  };
};

export const getDayAbbreviation = (day: string) => day.slice(0, 3).toUpperCase();