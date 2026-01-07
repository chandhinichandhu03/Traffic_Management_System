import React from 'react';
import { useTraffic } from '../context/TrafficContext';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, FileText, MapPin, Clock, User, CheckCircle } from 'lucide-react';

const ViolationAlerts = () => {
    const { violations } = useTraffic();

    return (
        <div className="glass-card flex flex-col h-[700px] border-white/5">
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-2">
                    <AlertCircle size={18} className="text-rose-500" />
                    <h3 className="font-bold text-sm">REAL-TIME VIOLATIONS</h3>
                </div>
                <span className="text-[10px] bg-rose-500/20 text-rose-500 px-2 py-1 rounded font-bold uppercase">Live</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence initial={false}>
                    {violations.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4 opacity-50">
                            <div className="w-16 h-16 rounded-full border-2 border-dashed border-slate-700 flex items-center justify-center">
                                <Clock size={24} />
                            </div>
                            <p className="text-xs font-medium italic">Waiting for detection events...</p>
                        </div>
                    ) : (
                        violations.map((v) => (
                            <motion.div
                                key={v.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-slate-900 border border-white/5 rounded-xl overflow-hidden hover:border-cyan-500/30 transition-colors group"
                            >
                                <div className="flex gap-4 p-3 font-outfit">
                                    <div className="w-20 h-20 bg-slate-800 rounded-lg overflow-hidden shrink-0 relative">
                                        <img src={v.image} alt="Violation" className="w-full h-full object-cover" />
                                        <div className="absolute top-0 left-0 bg-rose-500 text-[8px] font-bold px-1 uppercase">
                                            {v.type}
                                        </div>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="text-xs font-bold text-cyan-400 truncate">{v.vehicleNo}</p>
                                            <span className="text-[10px] text-slate-500">{v.time}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-slate-400 mb-2">
                                            <MapPin size={10} />
                                            <p className="text-[10px] truncate">{v.location}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button className="flex-1 py-1 rounded-md bg-white/5 group-hover:bg-cyan-500 group-hover:text-slate-900 text-[10px] font-bold transition-all flex items-center justify-center gap-1">
                                                <FileText size={10} />
                                                CHALLAN
                                            </button>
                                            <button className="p-1 rounded-md bg-white/5 hover:bg-emerald-500/20 hover:text-emerald-400 transition-all">
                                                <CheckCircle size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            <div className="p-3 border-t border-white/5 bg-slate-950/50">
                <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-colors">
                    VIEW ALL CHALLANS
                </button>
            </div>
        </div>
    );
};

export default ViolationAlerts;
