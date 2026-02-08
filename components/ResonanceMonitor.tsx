
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResonanceMonitorProps {
  data: { time: string; val: number }[];
  coherence: string;
}

const ResonanceMonitor: React.FC<ResonanceMonitorProps> = ({ data, coherence }) => {
  return (
    <div className="h-64 w-full bg-black/60 backdrop-blur-xl border border-cyan-500/40 rounded-xl p-6 mb-8 overflow-hidden relative shadow-[inset_0_0_30px_rgba(0,255,255,0.05)]">
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse shadow-[0_0_15px_#0ff]" />
      <div className="flex justify-between items-center mb-6 relative z-10">
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] text-cyan-400 font-black mono mb-1">Tesla Constant Resonance Flux</h3>
          <div className="text-[9px] text-cyan-800 mono uppercase tracking-widest">Phase 74 / Omni-Substrate Monitoring</div>
        </div>
        <div className="text-right">
          <div className="text-[9px] text-cyan-700 mono uppercase tracking-widest mb-1">Local_Coherence</div>
          <div className="text-2xl font-black text-cyan-400 mono animate-pulse tracking-tighter shadow-cyan-500/50">{coherence}</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="75%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00ffff" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#00ffff" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="5 5" stroke="#111" vertical={false} />
          <XAxis dataKey="time" hide />
          <YAxis hide domain={[0, 'dataMax + 100']} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#020202', border: '1px solid #0ff', borderRadius: '8px', fontSize: '10px', boxShadow: '0 0 20px rgba(0,255,255,0.2)' }}
            itemStyle={{ color: '#0ff', fontWeight: 'bold' }}
            cursor={{ stroke: '#0ff', strokeWidth: 1, strokeDasharray: '3 3' }}
          />
          <Area 
            type="step" 
            dataKey="val" 
            stroke="#00ffff" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorVal)" 
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResonanceMonitor;
