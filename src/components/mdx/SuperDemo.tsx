// components/mdx/SuperDemo.tsx
'use client'; // Marcamos como cliente porque usaremos interactividad

import React from 'react';

/* Replaced react-lite-youtube-embed with a native iframe embed to avoid missing types/package */
/* Removed dependency on 'recharts' to avoid missing types; using a lightweight inline SVG chart */
type DataPoint = { etapa: string; latencia: number; fps: number };

function ResponsiveContainer({ children }: { children: React.ReactNode }) {
  return <div className="w-full h-full">{children}</div>;
}

function computePaths(data: DataPoint[]) {
  const width = 800;
  const height = 300;
  const padding = 50;
  const xStep = (width - padding * 2) / Math.max(1, data.length - 1);
  const maxY = Math.max(...data.map(d => Math.max(d.latencia, d.fps)));
  const yScale = (val: number) => padding + (height - padding * 2) * (1 - val / maxY);
  const latPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${padding + i * xStep} ${yScale(d.latencia)}`).join(' ');
  const fpsPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${padding + i * xStep} ${yScale(d.fps)}`).join(' ');
  const points = data.map((d, i) => ({
    x: padding + i * xStep,
    latY: yScale(d.latencia),
    fpsY: yScale(d.fps),
    label: d.etapa,
    lat: d.latencia,
    fps: d.fps,
  }));
  return { width, height, padding, latPath, fpsPath, points };
}

// Imaginemos que estos datos vinieron de tu análisis en Python (un JSON)
const performanceData: DataPoint[] = [
  { etapa: 'Inicio', latencia: 120, fps: 30 },
  { etapa: 'Carga', latencia: 180, fps: 25 },
  { etapa: 'Procesamiento', latencia: 250, fps: 15 },
  { etapa: 'Optimización V1', latencia: 150, fps: 40 },
  { etapa: 'Optimización Final', latencia: 50, fps: 60 },
];

const chartSpec = computePaths(performanceData);

// Un tooltip personalizado para que se vea genial en modo oscuro
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 border border-gray-700 p-3 rounded-lg shadow-xl">
        <p className="text-gray-300 font-bold mb-1">{label}</p>
        <p className="text-blue-400 text-sm">
          Latencia: <span className="font-mono">{payload[0].value}ms</span>
        </p>
        <p className="text-green-400 text-sm">
          FPS: <span className="font-mono">{payload[1].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function SuperDemo({ videoId, title }: { videoId: string; title: string }) {
  return (
    <div className="my-12 border border-gray-800 rounded-2xl overflow-hidden bg-[#0a0a0a] shadow-2xl ring-1 ring-white/10">
      <div className="p-6 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-black">
        <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          {title}
        </h3>
        <p className="text-gray-400 mt-2 text-sm">
          Demo interactiva: Video del resultado y métricas de rendimiento en tiempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5">
        {/* Columna del Video (3/5 del espacio en desktop) */}
        <div className="lg:col-span-3 p-6 border-b lg:border-b-0 lg:border-r border-gray-800">
          <div className="rounded-xl overflow-hidden shadow-lg ring-1 ring-white/5">
            <div className="relative pt-[56.25%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Columna del Chart (2/5 del espacio en desktop) */}
        <div className="lg:col-span-2 p-6">
          <div className="h-[300px] w-full">
            <div className="w-full h-full">
              <svg viewBox={`0 0 ${chartSpec.width} ${chartSpec.height}`} preserveAspectRatio="none" className="w-full h-full">
                <rect x="0" y="0" width="100%" height="100%" fill="transparent" />
                <g stroke="#333" strokeDasharray="3 3">
                  <line x1={chartSpec.padding} y1={chartSpec.padding} x2={chartSpec.width - chartSpec.padding} y2={chartSpec.padding} />
                  <line x1={chartSpec.padding} y1={chartSpec.padding + (chartSpec.height - chartSpec.padding * 2) / 2} x2={chartSpec.width - chartSpec.padding} y2={chartSpec.padding + (chartSpec.height - chartSpec.padding * 2) / 2} />
                  <line x1={chartSpec.padding} y1={chartSpec.height - chartSpec.padding} x2={chartSpec.width - chartSpec.padding} y2={chartSpec.height - chartSpec.padding} />
                </g>

                <path d={chartSpec.latPath} fill="none" stroke="#60A5FA" strokeWidth="3" />
                <path d={chartSpec.fpsPath} fill="none" stroke="#34D399" strokeWidth="3" />

                {chartSpec.points.map((p, idx) => (
                  <g key={idx}>
                    <circle cx={p.x} cy={p.latY} r={4} fill="#60A5FA" stroke="#0a0a0a" strokeWidth={2} />
                    <circle cx={p.x} cy={p.fpsY} r={4} fill="#34D399" stroke="#0a0a0a" strokeWidth={2} />
                    <text x={p.x} y={chartSpec.height - chartSpec.padding + 14} fill="#888" fontSize={12} textAnchor="middle">{p.label}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-900/30 p-3 text-center border-t border-gray-800">
         <code className="text-xs text-purple-400 font-mono">Componente: {'<SuperDemo />'} | Datos: Python + Pandas</code>
      </div>
    </div>
  );
}