import React from 'react';
import { useTraffic } from '../context/TrafficContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, AlertTriangle, CheckCircle2 } from 'lucide-react';

const mockData = [
    { name: '06 AM', violations: 4, cars: 40 },
    { name: '08 AM', violations: 12, cars: 120 },
    { name: '10 AM', violations: 8, cars: 95 },
    { name: '12 PM', violations: 15, cars: 85 },
    { name: '02 PM', violations: 10, cars: 110 },
    { name: '04 PM', violations: 18, cars: 150 },
    { name: '06 PM', violations: 22, cars: 180 },
];

const Stats = () => {
    const { stats } = useTraffic();

    const cards = [
        { label: "Daily Traffic", value: stats.totalCars, icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
        { label: "Today's Violations", value: stats.violationsToday, icon: AlertTriangle, color: "text-rose-400", bg: "bg-rose-500/10" },
        { label: "Helmet Alerts", value: stats.helmetViolations, icon: TrendingUp, color: "text-cyan-400", bg: "bg-cyan-500/10" },
        { label: "System Health", value: "98.2%", icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {cards.map((card, i) => (
                    <div key={i} className="glass-card p-4 border-white/5">
                        <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center mb-3`}>
                            <card.icon className={card.color} size={20} />
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{card.label}</p>
                        <p className="text-xl font-bold mt-1">{card.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6 border-white/5 h-[300px]">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Traffic Density Flow</h4>
                    <div className="h-[200px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockData}>
                                <defs>
                                    <linearGradient id="colorCars" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', fontSize: '10px' }}
                                    itemStyle={{ color: '#06b6d4' }}
                                />
                                <Area type="monotone" dataKey="cars" stroke="#06b6d4" fillOpacity={1} fill="url(#colorCars)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card p-6 border-white/5 h-[300px]">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Violation Trends</h4>
                    <div className="h-[200px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={mockData}>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', fontSize: '10px' }}
                                    itemStyle={{ color: '#f43f5e' }}
                                />
                                <Bar dataKey="violations" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Stats;
