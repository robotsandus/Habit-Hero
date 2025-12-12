import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HistoryLog } from '../types';

interface StatsChartProps {
  data: HistoryLog[];
}

export const StatsChart: React.FC<StatsChartProps> = ({ data }) => {
  // Process data to get last 7 days, filling in zeros if missing
  const processedData = React.useMemo(() => {
    const result = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const log = data.find(item => item.date === dateStr);
      result.push({
        name: d.toLocaleDateString('en-US', { weekday: 'short' }),
        xp: log ? log.xpGained : 0
      });
    }
    return result;
  }, [data]);

  return (
    <div className="h-64 w-full bg-white rounded-2xl shadow-sm p-4 border-2 border-pastel-lavender/30 overflow-hidden flex flex-col">
      <h3 className="text-pastel-lavender font-bold mb-2 text-lg">XP History</h3>
      <div className="flex-1 min-h-0 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={processedData}
            margin={{
              top: 10,
              right: 25,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              cursor={{ stroke: '#D291BC', strokeWidth: 1, strokeDasharray: '4 4' }}
            />
            <Area type="monotone" dataKey="xp" stroke="#D291BC" fill="#FEC8D8" strokeWidth={3} activeDot={{ r: 6 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};