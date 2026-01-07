import React, { useState } from 'react';
import { Shield, Bell, Settings, User, Activity, Moon, Sun, AlertCircle, Clock, Check, LogOut } from 'lucide-react';
import { useTraffic } from '../context/TrafficContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ activeView, setActiveView, onLogout }) => {
    const { theme, toggleTheme, violations } = useTraffic();
    const [showNotifications, setShowNotifications] = useState(false);

    const navItems = [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'analytics', label: 'Analytics' },
        { id: 'challans', label: 'Challans' },
        { id: 'emergency', label: 'Emergency' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
            <div className={`max-w-7xl mx-auto glass-card flex items-center justify-between px-6 py-3 border-white/5 ${theme === 'light' ? 'bg-white/80 text-slate-900 border-slate-200 shadow-lg' : 'bg-white/5 text-white border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.5)]'}`}>
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                        <Shield className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg leading-tight tracking-tight">
                            ZERO<span className="text-cyan-400">VIOLATION</span>
                        </h1>
                        <p className={`text-[10px] uppercase tracking-widest font-semibold ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>AI Traffic System</p>
                    </div>
                </div>

                <div className="hidden md:flex items-center gap-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveView(item.id)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeView === item.id
                                ? 'bg-cyan-500/10 text-cyan-400'
                                : theme === 'light' ? 'text-slate-600 hover:bg-slate-100 hover:text-cyan-500' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleTheme}
                        className={`p-2.5 transition-colors rounded-xl ${theme === 'light' ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-white/5'}`}
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className={`p-2.5 transition-colors rounded-xl relative ${theme === 'light' ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-white/5'}`}
                        >
                            <Bell size={20} />
                            {violations.length > 0 && (
                                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900 animate-pulse"></span>
                            )}
                        </button>

                        <AnimatePresence>
                            {showNotifications && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className={`absolute right-0 mt-4 w-80 glass-card p-4 z-50 overflow-hidden ${theme === 'light' ? 'bg-white border-slate-200 shadow-2xl' : 'bg-slate-900/95 border-white/10'}`}
                                >
                                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                                        <h4 className="font-bold text-xs uppercase tracking-widest">Active Alerts</h4>
                                        <span className="text-[10px] bg-rose-500/20 text-rose-400 px-2 py-0.5 rounded-full font-bold">{violations.length} New</span>
                                    </div>
                                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                                        {violations.slice(0, 5).map((v) => (
                                            <div key={v.id} className="flex gap-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/5">
                                                <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center shrink-0">
                                                    <AlertCircle size={18} className="text-rose-500" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs font-bold truncate">{v.type} Detected</p>
                                                    <p className="text-[10px] text-slate-500 truncate">{v.location}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <Clock size={10} className="text-slate-600" />
                                                        <span className="text-[9px] text-slate-600 font-mono">{v.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => {
                                            setActiveView('challans');
                                            setShowNotifications(false);
                                        }}
                                        className="w-full mt-4 py-2 text-[10px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 rounded-lg transition-all"
                                    >
                                        Manage All Alerts
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className={`h-8 w-px mx-1 ${theme === 'light' ? 'bg-slate-200' : 'bg-white/10'}`}></div>

                    <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                            <p className={`text-xs font-bold ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Admin Unit</p>
                            <div className="flex items-center gap-1 justify-end">
                                <Activity size={10} className="text-emerald-500" />
                                <p className="text-[9px] text-emerald-500 font-bold tracking-tighter uppercase">Nexus Sync</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden border-2 transition-all ${theme === 'light' ? 'bg-slate-50 border-slate-200' : 'bg-slate-800 border-white/5'}`}>
                                <User size={20} className={theme === 'light' ? 'text-slate-600' : 'text-slate-400'} />
                            </div>
                            <button
                                onClick={onLogout}
                                className={`p-2.5 transition-colors rounded-xl text-rose-500 hover:bg-rose-500/10`}
                                title="Sign Out"
                            >
                                <LogOut size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
