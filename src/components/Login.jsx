import React, { useState } from 'react';
import { Shield, Lock, User, ArrowRight, Scan, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        setTimeout(() => {
            if (username === 'admin' && password === 'traffic2026') {
                onLogin({ username, role: 'Administrator' });
            } else {
                setError('Invalid command identity or security cipher.');
            }
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Cyberpunk Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #06b6d4 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md glass-card p-8 relative z-10 border-white/10"
            >
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.5)] mx-auto mb-4">
                        <Shield className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        ZERO<span className="text-cyan-400">VIOLATION</span> <span className="font-light text-slate-400">AUTH</span>
                    </h1>
                    <p className="text-slate-500 text-xs uppercase tracking-[0.3em] mt-2 font-bold">AI Traffic Nexus v4.2</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold py-2 px-3 rounded-lg uppercase tracking-wider text-center"
                        >
                            {error}
                        </motion.div>
                    )}
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Command Identity</label>
                        <div className="relative group">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-cyan-400/50 transition-all font-mono text-sm text-cyan-50"
                                placeholder="Username"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Security Cipher</label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors" size={18} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-cyan-400/50 transition-all font-mono text-sm text-cyan-50"
                                placeholder="Password"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2 group overflow-hidden relative"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <>
                                ACCESS DASHBOARD
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 flex items-center justify-between px-2">
                    <div className="flex items-center gap-2">
                        <Scan size={14} className="text-emerald-500" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase">Biometric Ready</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Activity size={14} className="text-cyan-500" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">System: Stable</span>
                    </div>
                </div>
            </motion.div>

            <div className="absolute bottom-8 text-center text-[10px] text-slate-600 uppercase tracking-widest font-bold">
                Level 4 Security Clearance Required • © 2026 Global Traffic Defense
            </div>
        </div>
    );
};

export default Login;
