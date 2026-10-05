'use client'

import React from 'react';
import { ChevronDown } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, LabelList } from 'recharts';
import { useAppSelector } from '@/lib/store/hooks';

// Encapsulate SVGs Pattern definitions inside the component that needs them natively.
const PatternDefs = () => (
  <svg width="0" height="0">
    <defs>
      <pattern id="rechart-dots" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#f8fafc" />
        <circle cx="2" cy="2" r="1.2" fill="#1c1c1c" opacity="0.15" />
      </pattern>
      <pattern id="rechart-stripes" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#f8fafc" />
        <line x1="0" y1="0" x2="0" y2="6" stroke="#1c1c1c" strokeWidth="2" opacity="0.15" />
      </pattern>
    </defs>
  </svg>
);

/**
 * ProfileAnalytics Component
 * Now reads analytics from Redux — zero props required.
 */
export default function ProfileAnalytics() {
  const analytics = useAppSelector((s) => s.dashboard.activeProfile.analytics);

  // Transform topCharts structure to horizontal bar spec for Recharts
  const topChartData = [{ name: 'Row' }];
  analytics.topCharts.forEach((chart, i) => {
    (topChartData[0] as any)[`val${i}`] = chart.value;
  });

  return (
    <div>
      {/* Tabs */}
      <nav className="flex justify-end gap-2" aria-label="Analytics tabs">
        <button className="bg-primary/40 px-10 py-3  rounded-t-2xl text-sm font-black text-slate-800 cursor-pointer">Analytics</button>
        <button className="bg-primary/20 px-10 py-3 rounded-t-2xl text-sm font-bold text-slate-400 hover:bg-primary/30 transition-colors cursor-pointer">General</button>
        <button className="bg-primary/20 px-10 py-3 rounded-t-2xl text-sm font-bold text-slate-400 hover:bg-primary/30 transition-colors cursor-pointer">Summary</button>
      </nav>
      <section className="bg-primary/40 p-8 mb-6 border border-white/20">
        <PatternDefs />



        {/* Top Charts Area */}
        <div className="flex flex-col md:flex-row items-start gap-8 xl:gap-12 mb-12">
          {/* Average Score (Left) */}
          <div className="w-full md:w-1/3 shrink-0">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="text-sm font-bold text-slate-500">Average score</h4>
              <span className="bg-crm-green px-2 py-0.5 rounded-md text-[10px] font-bold text-slate-800 shadow-sm">
                {analytics.averageScore.change}
              </span>
            </div>
            <div className="flex items-end gap-4">
              <span className="text-7xl font-light text-slate-800 tracking-tighter leading-none">
                {analytics.averageScore.value}
              </span>
              <button className="xl:flex items-center gap-1 bg-primary border border-white rounded-lg px-4 py-2 shadow-sm text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors mb-1 hidden focus:outline-none focus:ring-2 focus:ring-slate-300">
                Last weeks <ChevronDown size={14} className="ml-1 opacity-60" />
              </button>
            </div>
          </div>

          {/* Top Bar Chart (Right - Recharts) */}
          <div className="flex-1 w-full h-[88px] relative top-[-6px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={topChartData} margin={{ top: 24, right: 0, bottom: 0, left: 0 }}>
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" hide />
                {analytics.topCharts.map((chart, i) => {
                  const fill = chart.color === 'yellow' ? '#FBEA69' :
                    chart.color === 'gray' ? '#E2E8F0' :
                      chart.pattern === 'dots' ? 'url(#rechart-dots)' : 'url(#rechart-stripes)';
                  return (
                    <Bar
                      key={chart.id}
                      dataKey={`val${i}`}
                      stackId="a"
                      fill={fill}
                      isAnimationActive={true}
                      opacity={chart.color === 'gray' ? 0.6 : 1}
                      radius={
                        i === 0 ? [8, 2, 2, 8] :
                          i === analytics.topCharts.length - 1 ? [2, 8, 8, 2] : [2, 2, 2, 2]
                      }
                    >
                      <LabelList dataKey={`val${i}`} position="top" fill="#1e293b" fontSize={12} fontWeight={900} offset={8} />
                    </Bar>
                  );
                })}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {analytics.metrics.map((metric) => (
            <div key={metric.id} className="space-y-3">
              <h4 className="text-sm font-black text-slate-500 tracking-tight">{metric.label}</h4>
              <span className="text-6xl font-light text-slate-800 tracking-tighter block leading-none">{metric.value}</span>

              <div className="flex items-center gap-2">
                {/* Recharts dynamic progress bar */}
                <div className="flex-1 h-7">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={[{ name: 'prog', base: 100 - (metric.progress || 50), val: metric.progress || 50 }]}
                      margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                    >
                      <XAxis type="number" domain={[0, 100]} hide />
                      <YAxis type="category" dataKey="name" hide />
                      <Bar dataKey="base" stackId="a" fill="url(#rechart-dots)" radius={[8, 0, 0, 8]} isAnimationActive={true} />
                      <Bar
                        dataKey="val"
                        stackId="a"
                        fill={metric.color === 'yellow' ? '#FBEA69' : metric.color === 'red' ? '#FEA481' : '#D2F56C'}
                        radius={[0, 8, 8, 0]}
                        isAnimationActive={true}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                {/* Indicator Box */}
                {metric.indicator && (
                  <div className="px-2 h-7 rounded-lg bg-crm-green flex items-center justify-center min-w-[36px] shadow-sm shrink-0">
                    <span className="text-[10px] font-black text-slate-800">{metric.indicator}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
