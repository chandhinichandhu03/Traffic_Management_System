import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Video, MapPin, Scan, Search, Activity, Thermometer, Wind, Layers, Maximize, Target } from 'lucide-react';
import { useTraffic } from '../context/TrafficContext';

const LiveFeed = () => {
    const { theme } = useTraffic();
    const [searchQuery, setSearchQuery] = useState('');
    const [location, setLocation] = useState('Anna Salai, Chennai');
    const [viewMode, setViewMode] = useState('k'); // 'k' for satellite, 'm' for roadmap
    const [density, setDensity] = useState(65);
    const [isSearching, setIsSearching] = useState(false);
    const [coords, setCoords] = useState({ lat: '13.0827', lng: '80.2707' });

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchQuery) return;

        setIsSearching(true);
        // Optimized for rapid access (reduced artificial delay)
        setTimeout(() => {
            setLocation(searchQuery);
            const calculatedDensity = Math.min(100, Math.max(15, (searchQuery.length * 5) + Math.floor(Math.random() * 20)));
            setDensity(calculatedDensity);

            setCoords({
                lat: (10 + Math.random() * 20).toFixed(4),
                lng: (70 + Math.random() * 20).toFixed(4)
            });

            setIsSearching(false);
        }, 300); // Reduced from 1500ms to 300ms for rapid response
    };

    return (
        <div className={`glass-card overflow-hidden transition-all duration-500 ${theme === 'light' ? 'bg-white border-slate-200' : 'bg-white/5 border-white/5'}`}>
            <div className={`p-4 border-b flex items-center justify-between ${theme === 'light' ? 'border-slate-100' : 'border-white/5'}`}>
                <div className="flex items-center gap-2">
                    <Monitor size={18} className="text-cyan-500" />
                    <h3 className={`font-bold text-xs tracking-wider uppercase ${theme === 'light' ? 'text-slate-700' : 'text-slate-200'}`}>GLOBAL LIVE MONITORING</h3>
                </div>

                <form onSubmit={handleSearch} className="relative flex-1 max-w-sm mx-4">
                    <input
                        type="text"
                        placeholder="Search global location (e.g. Times Square, London Eye)..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full pl-10 pr-4 py-1.5 rounded-lg text-xs outline-none transition-all border ${theme === 'light'
                            ? 'bg-slate-50 border-slate-200 focus:border-cyan-500 text-slate-800'
                            : 'bg-white/5 border-white/10 focus:border-cyan-500 text-white'
                            }`}
                    />
                    <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'}`} size={14} />
                </form>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setViewMode(viewMode === 'k' ? 'm' : 'k')}
                        className={`p-2 rounded-lg transition-all ${theme === 'light' ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
                        title="Toggle Map/Satellite"
                    >
                        <Layers size={14} />
                    </button>
                    <div className="flex items-center gap-2 bg-rose-500/10 px-2 py-1 rounded-md">
                        <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
                        <span className="text-[10px] font-bold text-rose-500">LIVE FEED</span>
                    </div>
                </div>
            </div>

            <div className="aspect-video relative bg-black group overflow-hidden">
                <AnimatePresence>
                    {isSearching ? (
                        <motion.div
                            key="loader"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="absolute inset-0 z-50 bg-black/80 flex flex-col items-center justify-center space-y-4"
                        >
                            <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div>
                            <p className="text-cyan-500 font-mono text-xs animate-pulse tracking-[0.2em]">ACQUIRING SATELLITE LOCK...</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="feed"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0"
                        >
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                style={{ border: 0, opacity: 0.7 }}
                                src={`https://maps.google.com/maps?q=${location}&t=${viewMode}&z=18&ie=UTF8&iwloc=&output=embed`}
                                allowFullScreen
                                loading="lazy"
                            ></iframe>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="absolute inset-0 p-4 pointer-events-none flex flex-col justify-between z-10">
                    <div className="flex justify-between items-start">
                        <div className="space-y-2">
                            <div className="bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded-lg pointer-events-auto">
                                <div className="flex items-center gap-2 mb-1">
                                    <Target size={12} className="text-rose-500 animate-pulse" />
                                    <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{location}</span>
                                </div>
                                <p className="text-[9px] text-slate-400 font-mono tracking-tighter">LAT: {coords.lat}° N | LNG: {coords.lng}° E</p>
                            </div>
                            <div className="bg-cyan-500/80 text-black px-2 py-0.5 rounded font-bold text-[9px] inline-block tracking-widest">
                                {viewMode === 'k' ? 'SATELLITE INTERCEPT' : 'VECTOR MAP MODE'}
                            </div>
                        </div>

                        <div className="bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded-lg text-right">
                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Global Timestamp</p>
                            <p className="text-xs font-mono font-bold text-cyan-400">{new Date().toUTCString()}</p>
                            <div className="mt-2 flex items-center justify-end gap-3 text-[9px] text-emerald-400 font-bold uppercase tracking-tighter">
                                <Activity size={10} />
                                Neural Link Active
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-end">
                        <div className="w-56 bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded-lg">
                            <div className="flex justify-between items-center mb-1.5">
                                <span className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.1em]">Target Density</span>
                                <span className={`text-[10px] font-bold ${density > 80 ? 'text-rose-400' : density > 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                    {density}%
                                </span>
                            </div>
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${density}%` }}
                                    className={`h-full rounded-full transition-all duration-1000 ${density > 80 ? 'bg-rose-500 shadow-[0_0_8px_#f43f5e]' : density > 50 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                />
                            </div>
                            <div className="mt-2 grid grid-cols-2 gap-2">
                                <div className="text-[8px] text-slate-500 uppercase font-bold">Flow Status</div>
                                <div className={`text-[8px] font-bold uppercase text-right ${density > 80 ? 'text-rose-500' : 'text-emerald-500'}`}>
                                    {density > 80 ? 'Congested' : 'Fluid'}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <div className="bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded-lg flex items-center gap-3">
                                <Thermometer size={14} className="text-orange-400" />
                                <span className="text-[10px] font-bold text-white">32°C</span>
                            </div>
                            <div className="bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded-lg flex items-center gap-3">
                                <Wind size={14} className="text-cyan-400" />
                                <span className="text-[10px] font-bold text-white">12 KM/H</span>
                            </div>
                        </div>
                    </div>
                </div>

                <motion.div
                    animate={{ top: ['0%', '100%'] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 right-0 h-[2px] bg-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.4)] z-10 pointer-events-none"
                />
            </div>

            <div className={`p-4 grid grid-cols-4 gap-4 ${theme === 'light' ? 'bg-slate-50' : 'bg-white/5'}`}>
                {[
                    { label: "AI Object Count", val: Math.floor(density * 1.5) + " Units", color: "text-indigo-500" },
                    { label: "Scan Precision", val: "99.9%", color: "text-cyan-500" },
                    { label: "SAT Refresh", val: "0.2s", color: "text-emerald-500" },
                    { label: "System Load", val: (15 + Math.random() * 10).toFixed(1) + "%", color: "text-blue-500" }
                ].map((stat, i) => (
                    <div key={i} className={`text-center space-y-0.5 ${i !== 3 ? (theme === 'light' ? 'border-r border-slate-200' : 'border-r border-white/10') : ''}`}>
                        <p className={`text-[9px] uppercase font-bold tracking-widest ${theme === 'light' ? 'text-slate-500' : 'text-slate-500'}`}>{stat.label}</p>
                        <p className={`text-sm font-bold ${stat.color}`}>{stat.val}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LiveFeed;
