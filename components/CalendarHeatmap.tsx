import React from 'react';
import { HistoryLog } from '../types';

interface CalendarHeatmapProps {
  data: HistoryLog[];
  onDayClick: (date: string) => void;
}

export const CalendarHeatmap: React.FC<CalendarHeatmapProps> = ({ data, onDayClick }) => {
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const startDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay(); // 0 = Sunday

  // Generate calendar days
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const log = data.find(d => d.date === dateStr);
    return {
      dateStr,
      day,
      count: log?.questsCompleted || 0,
      xp: log?.xpGained || 0
    };
  });

  const getIntensityClass = (count: number) => {
    if (count === 0) return 'bg-gray-100 text-gray-300 hover:bg-gray-200';
    if (count <= 2) return 'bg-green-200 text-green-700 hover:bg-green-300';
    if (count <= 4) return 'bg-green-300 text-green-800 hover:bg-green-400';
    if (count <= 6) return 'bg-green-400 text-white hover:bg-green-500';
    return 'bg-green-500 text-white hover:bg-green-600';
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center justify-between">
        <span>Activity Log</span>
        <span className="text-xs font-normal text-gray-500 capitalize">
            {today.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </span>
      </h3>
      
      <div className="grid grid-cols-7 gap-2 mb-2">
         {['S','M','T','W','T','F','S'].map((d, i) => (
             <div key={i} className="text-center text-xs font-bold text-gray-300">{d}</div>
         ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {/* Empty slots for start of month */}
        {Array.from({ length: startDay }).map((_, i) => (
          <div key={`empty-${i}`} className="aspect-square"></div>
        ))}
        
        {/* Days */}
        {calendarDays.map((d) => (
          <button 
            key={d.day}
            onClick={() => onDayClick(d.dateStr)}
            className={`aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer group relative ${getIntensityClass(d.count)}`}
          >
            {d.day}
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max bg-gray-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 pointer-events-none z-10 shadow-lg">
                {d.count} quests / {d.xp} XP
                <br/>
                <span className="text-gray-400 font-normal">Click for details</span>
            </div>
          </button>
        ))}
      </div>
      
      <div className="flex justify-end items-center gap-2 mt-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
         <span>Less</span>
         <div className="flex gap-1">
            <div className="w-3 h-3 rounded bg-green-200"></div>
            <div className="w-3 h-3 rounded bg-green-300"></div>
            <div className="w-3 h-3 rounded bg-green-500"></div>
         </div>
         <span>More</span>
      </div>
    </div>
  );
};