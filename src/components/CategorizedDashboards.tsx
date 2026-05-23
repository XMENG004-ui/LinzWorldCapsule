/* eslint-disable react-hooks/purity */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import React, { useState, useMemo } from "react";
import { Card } from "./ui/card";
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import { ChevronDown, BarChart2, LineChart } from "lucide-react";

interface Metric {
  id: string;
  title: string;
  value: string;
  trend: string;
  statusColor: string;
}

interface CategorizedDashboardsProps {
  activeMetric: Metric;
}

const TIME_RANGES = [
  { id: '24h', label: '近24小时', points: 24, getLabel: (i: number) => `${i}:00` },
  { id: '7d', label: '近7天', points: 7, getLabel: (i: number) => `Day ${i + 1}` },
  { id: '30d', label: '近30天', points: 30, getLabel: (i: number) => `${i + 1}` },
  { id: '1y', label: '近1年', points: 12, getLabel: (i: number) => `M${i + 1}` }
];

export function CategorizedDashboards({ activeMetric }: CategorizedDashboardsProps) {
  const [timeRange, setTimeRange] = useState('24h');
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);

  const activeRange = TIME_RANGES.find(r => r.id === timeRange)!;

  // Generate dynamic mock data based on active metric ID and time range
  const mockData = useMemo(() => {
    // Determine scale based on metric id roughly
    let baseMin = 100, baseMax = 500;
    if (['m4', 'm6', 'm8'].includes(activeMetric.id)) {
      baseMin = 10000; baseMax = 50000;
    } else if (['m2', 'm3', 'm7', 'm13'].includes(activeMetric.id)) {
      baseMin = 60; baseMax = 100; // Percentages
    } else if (['m9', 'm10', 'm11'].includes(activeMetric.id)) {
      baseMin = 0; baseMax = 20; // Anomaly counts
    }
    
    return Array.from({ length: activeRange.points }).map((_, i) => ({
      time: activeRange.getLabel(i),
      value: Math.floor(Math.random() * (baseMax - baseMin + 1)) + baseMin,
      vsPrev: (Math.random() * 10 - 5).toFixed(1)
    }));
  }, [activeMetric.id, timeRange]);

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#151a21] border border-[#44484f]/20 p-3 rounded-sm shadow-xl z-50">
          <p className="font-display text-[0.6875rem] uppercase tracking-[0.1em] text-text-max/60 mb-1">{label}</p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${activeMetric.statusColor}`} />
            <p className="font-mono text-text-max font-bold">
              {payload[0].value.toLocaleString()} 
              {['m2','m3','m7','m13'].includes(activeMetric.id) ? '%' : ''}
            </p>
          </div>
          <p className="text-[10px] text-text-max/40 mt-1 font-mono">Vs. previous period: {payload[0]?.payload?.vsPrev || '0.0'}%</p>
        </div>
      );
    }
    return null;
  };

  // Convert tailwind class 'bg-primary' to actual hex for SVG
  const getHexColor = (colorClass: string) => {
    switch(colorClass) {
      case 'bg-red-500': return '#ef4444';
      case 'bg-tertiary': return '#a0ffc3';
      case 'bg-secondary': return '#d8b4fe';
      default: return '#8ff5ff'; // primary
    }
  };
  const hexColor = getHexColor(activeMetric.statusColor);

  return (
    <Card className="bg-surface-base border-none rounded-none shadow-none mt-4 pb-8">
      {/* Chart Controls Bar */}
      <div className="flex items-center justify-between mb-2">
        {/* Time Selector Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setIsTimeDropdownOpen(!isTimeDropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#1b2028] border border-[#44484f]/20 hover:bg-[#151a21] rounded-sm text-sm font-mono text-text-max transition-colors"
          >
            {activeRange.label}
            <ChevronDown className="w-4 h-4 opacity-50" />
          </button>
          
          {isTimeDropdownOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setIsTimeDropdownOpen(false)} />
              <div className="absolute top-full left-0 mt-1 w-32 bg-[#151a21] border border-[#44484f]/20 shadow-xl rounded-sm z-20 py-1 flex flex-col animate-in fade-in slide-in-from-top-2 duration-150">
                {TIME_RANGES.map(range => (
                  <button
                    key={range.id}
                    onClick={() => {
                      setTimeRange(range.id);
                      setIsTimeDropdownOpen(false);
                    }}
                    className={`text-left px-3 py-2 text-sm font-mono transition-colors
                      ${timeRange === range.id ? 'bg-primary/10 text-primary' : 'text-text-max/70 hover:bg-surface-high hover:text-text-max'}
                    `}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* View Mode Toggle */}
        <div className="flex bg-[#1b2028] p-1 rounded-sm border border-[#44484f]/20">
          <button
            onClick={() => setChartType('line')}
            className={`p-1.5 rounded-sm transition-colors ${chartType === 'line' ? 'bg-surface-base text-primary shadow-sm' : 'text-text-max/50 hover:text-text-max'}`}
            title="Line Chart"
          >
            <LineChart className="w-4 h-4" />
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`p-1.5 rounded-sm transition-colors ${chartType === 'bar' ? 'bg-surface-base text-primary shadow-sm' : 'text-text-max/50 hover:text-text-max'}`}
            title="Bar Chart"
          >
            <BarChart2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 ml-1">
        <h3 className="font-sans text-base font-semibold text-text-max/90">
          {activeMetric.title} 趋势分析
        </h3>
        <div className={`w-2 h-2 rounded-full ${activeMetric.statusColor}`} />
      </div>
      
      {/* Chart Render Area */}
      <div className="h-[350px] w-full bg-[#151a21]/30 border border-[#44484f]/20 p-4 rounded-sm relative">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <AreaChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={hexColor} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={hexColor} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#44484f" strokeOpacity={0.2} vertical={false} />
              <XAxis dataKey="time" stroke="#44484f" tick={{ fill: 'rgba(241, 243, 252, 0.4)', fontSize: 11, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} />
              <YAxis stroke="#44484f" tick={{ fill: 'rgba(241, 243, 252, 0.4)', fontSize: 11, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(143,245,255,0.1)', strokeWidth: 2 }} />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={hexColor} 
                strokeWidth={2} 
                fillOpacity={1} 
                fill="url(#colorValue)"
                animationDuration={500}
              />
            </AreaChart>
          ) : (
            <BarChart data={mockData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#44484f" strokeOpacity={0.2} vertical={false} />
              <XAxis dataKey="time" stroke="#44484f" tick={{ fill: 'rgba(241, 243, 252, 0.4)', fontSize: 11, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} />
              <YAxis stroke="#44484f" tick={{ fill: 'rgba(241, 243, 252, 0.4)', fontSize: 11, fontFamily: 'var(--font-mono)' }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(143,245,255,0.05)' }} />
              <Bar 
                dataKey="value" 
                fill={hexColor} 
                radius={[2, 2, 0, 0]}
                animationDuration={500}
                fillOpacity={0.8}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
