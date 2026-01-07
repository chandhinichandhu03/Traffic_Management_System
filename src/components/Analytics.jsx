import React from 'react';
import { useTraffic } from '../context/TrafficContext';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Activity, MapPin, Clock, AlertTriangle } from 'lucide-react';

const Analytics = () => {
    const { stats, violations } = useTraffic();

    const hourlyData = [
        { hour: '00:00', violations: 2, traffic: 15 },
        { hour: '04:00', violations: 1, traffic: 8 },
        { hour: '08:00', violations: 12, traffic: 145 },
        { hour: '12:00', violations: 15, traffic: 98 },
        { hour: '16:00', violations: 18, traffic: 167 },
        { hour: '20:00', violations: 22, traffic: 189 },
    ];

    const locationData = [
        { name: 'North Junction', violations: 45 },
        { name: 'West Expressway', violations: 32 },
        { name: 'City Center', violations: 28 },
        { name: 'Bridge Road', violations: 19 },
    ];

    const violationTypes = [
        { name: 'Helmet', value: stats.helmetViolations, color: '#06b6d4' },
        { name: 'Seatbelt', value: stats.seatbeltViolations, color: '#f43f5e' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold mb-2">Traffic Analytics Dashboard</h2>
                    <p className="text-slate-400">Comprehensive insights and violation trends</p>
                </div>
                <select className="glass-card px-4 py-2 rounded-lg border-white/10 outline-none">
                    <option>Last 24 Hours</option>
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                </select>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-card p-6 border-white/5">
                    <div className="flex items-center justify-between mb-4">
                        <Activity className="text-cyan-400" size={24} />
                        <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded font-bold">+12%</span>
                    </div>
                    <p className="text-2xl font-bold">{stats.totalCars}</p>
                    <p className="text-xs text-slate-500 uppercase font-bold">Total Vehicles</p>
                </div>

                <div className="glass-card p-6 border-white/5">
                    <div className="flex items-center justify-between mb-4">
                        <AlertTriangle className="text-rose-400" size={24} />
                        <span className="text-xs bg-rose-500/20 text-rose-400 px-2 py-1 rounded font-bold">+8%</span>
                    </div>
                    <p className="text-2xl font-bold">{stats.violationsToday}</p>
                    <p className="text-xs text-slate-500 uppercase font-bold">Violations Today</p>
                </div>

                <div className="glass-card p-6 border-white/5">
                    <div className="flex items-center justify-between mb-4">
                        <TrendingUp className="text-cyan-400" size={24} />
                        <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded font-bold">{stats.efficiency}</span>
                    </div>
                    <p className="text-2xl font-bold">94.2%</p>
                    <p className="text-xs text-slate-500 uppercase font-bold">Detection Accuracy</p>
                </div>

                <div className="glass-card p-6 border-white/5">
                    <div className="flex items-center justify-between mb-4">
                        <Clock className="text-indigo-400" size={24} />
                        <span className="text-xs bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded font-bold">14ms</span>
                    </div>
                    <p className="text-2xl font-bold">Real-time</p>
                    <p className="text-xs text-slate-500 uppercase font-bold">Processing Speed</p>
                </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-card p-6 border-white/5">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <TrendingUp size={18} className="text-cyan-400" />
                        Hourly Violation Trends
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={hourlyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                            <XAxis dataKey="hour" stroke="#94a3b8" style={{ fontSize: '12px' }} />
                            <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                                itemStyle={{ color: '#06b6d4' }}
                            />
                            <Line type="monotone" dataKey="violations" stroke="#f43f5e" strokeWidth={3} dot={{ fill: '#f43f5e', r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="glass-card p-6 border-white/5">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <Activity size={18} className="text-cyan-400" />
                        Violation Type Distribution
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={violationTypes}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {violationTypes.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-card p-6 border-white/5">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <MapPin size={18} className="text-cyan-400" />
                        Violations by Location
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={locationData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                            <XAxis dataKey="name" stroke="#94a3b8" style={{ fontSize: '11px' }} />
                            <YAxis stroke="#94a3b8" style={{ fontSize: '12px' }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                                itemStyle={{ color: '#06b6d4' }}
                            />
                            <Bar dataKey="violations" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="glass-card p-6 border-white/5">
                    <h3 className="font-bold mb-6">Recent Activity Log</h3>
                    <div className="space-y-3 max-h-[300px] overflow-y-auto">
                        {violations.slice(0, 8).map((v, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg border border-white/5">
                                <div className={`w-2 h-2 rounded-full ${v.type === 'Helmet' ? 'bg-cyan-400' : 'bg-rose-400'}`}></div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold truncate">{v.vehicleNo}</p>
                                    <p className="text-xs text-slate-500">{v.location}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-slate-400">{v.time}</p>
                                    <p className="text-xs text-rose-400">{v.type}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
