"use client"; // Muy importante: los gráficos son interactivos
import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function DataChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Leemos el JSON que generó Python
    fetch('/data/analysis.json')
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  if (data.length === 0) return <p className="text-gray-500">Cargando datos del laboratorio...</p>;

  return (
    <div className="h-80 w-full bg-[#0a0a0a] p-6 rounded-2xl border border-white/10 my-8">
      <h4 className="text-sm font-mono text-blue-400 mb-4 uppercase tracking-widest">Revenue por Día</h4>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#222" />
          <XAxis dataKey="day" stroke="#666" fontSize={12} />
          <YAxis stroke="#666" fontSize={12} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
            itemStyle={{ color: '#60a5fa' }}
          />
          <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}