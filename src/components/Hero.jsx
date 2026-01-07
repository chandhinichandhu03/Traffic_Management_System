import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Database, Eye } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-900/20 border border-white/5 p-8 md:p-12">
            {/* Background Orbs */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/10 blur-[100px] rounded-full"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="max-w-2xl text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-6"
                    >
                        <Cpu size={14} />
                        <span>AI CORE v4.2 ENABLED</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold leading-tight mb-6"
                    >
                        Smart Traffic <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">Zero Violation</span> Vision
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-400 text-lg mb-8"
                    >
                        Next-generation traffic management utilizing advanced neural networks to track, detect, and enforce safety protocols in real-time.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap gap-4 justify-center md:justify-start"
                    >
                        <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-95">
                            Live Monitoring
                        </button>
                        <button className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 font-bold rounded-xl transition-all active:scale-95">
                            System Logs
                        </button>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, type: "spring" }}
                    className="relative group"
                >
                    <div className="absolute inset-0 bg-cyan-500/20 blur-3xl group-hover:bg-cyan-500/30 transition-all rounded-full"></div>
                    <div className="relative glass-card p-4 border-cyan-500/20">
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon: ShieldCheck, label: "Secure", value: "99.9%" },
                                { icon: Eye, label: "Accuracy", value: "98.4%" },
                                { icon: Database, label: "Uptime", value: "24/7" },
                                { icon: Cpu, label: "Latency", value: "14ms" }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-slate-900/50 p-4 rounded-xl border border-white/5 text-center">
                                    <item.icon className="mx-auto mb-2 text-cyan-400" size={24} />
                                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{item.label}</p>
                                    <p className="text-lg font-bold">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
