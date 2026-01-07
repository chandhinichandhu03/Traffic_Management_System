import React from 'react';
import { Phone, Truck, Shield, AlertOctagon, MapPin, Clock, Radio, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const Emergency = () => {
    const emergencyContacts = [
        { name: 'Police Emergency', number: '100', icon: Shield, color: 'bg-blue-500', description: 'For immediate police assistance' },
        { name: 'Ambulance', number: '108', icon: Truck, color: 'bg-rose-500', description: 'Medical emergency services' },
        { name: 'Fire Service', number: '101', icon: AlertOctagon, color: 'bg-orange-500', description: 'Fire and rescue operations' },
        { name: 'Traffic Control', number: '103', icon: Radio, color: 'bg-cyan-500', description: 'Traffic-related emergencies' },
    ];

    const recentEmergencies = [
        { id: 1, type: 'Accident', location: 'Anna Salai, Chennai', time: '2 mins ago', status: 'Active' },
        { id: 2, type: 'Road Block', location: 'Coimbatore Bypass', time: '15 mins ago', status: 'Resolved' },
        { id: 3, type: 'Vehicle Fire', location: 'Madurai Ring Road', time: '1 hour ago', status: 'Active' },
    ];

    const handleCall = (number) => {
        window.location.href = `tel:${number}`;
    };

    const handleQuickAction = (action) => {
        alert(`Initiating: ${action}\nConnecting to emergency servers...`);
    };

    const handleViewDetails = (emergency) => {
        alert(`Emergency Details:\nType: ${emergency.type}\nLocation: ${emergency.location}\nStatus: ${emergency.status}\nReported: ${emergency.time}`);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                        <AlertOctagon className="text-rose-500" size={36} />
                        Emergency Response Center
                    </h2>
                    <p className="text-slate-400">Quick access to emergency services and live alerts</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-rose-500/20 border border-rose-500/30 rounded-lg">
                    <span className="w-3 h-3 bg-rose-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-bold text-rose-400">EMERGENCY MODE ACTIVE</span>
                </div>
            </div>

            {/* Emergency Contacts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {emergencyContacts.map((contact, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => handleCall(contact.number)}
                        className="glass-card p-6 border-white/5 hover:border-white/20 transition-all cursor-pointer group"
                    >
                        <div className={`w-16 h-16 ${contact.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                            <contact.icon size={32} className="text-white" />
                        </div>
                        <h3 className="font-bold text-lg mb-1">{contact.name}</h3>
                        <p className="text-3xl font-bold text-cyan-400 mb-2">{contact.number}</p>
                        <p className="text-xs text-slate-400">{contact.description}</p>
                        <button 
                            className="w-full mt-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleCall(contact.number);
                            }}
                        >
                            <Phone size={16} />
                            Call Now
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* Live Emergency Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-card p-6 border-white/5">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                        <Radio size={20} className="text-rose-500" />
                        Live Emergency Alerts
                    </h3>
                    <div className="space-y-4">
                        {recentEmergencies.map((emergency, i) => (
                            <div key={i} className="bg-slate-900/50 border border-white/5 rounded-xl p-4 hover:border-rose-500/30 transition-colors">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <AlertOctagon className="text-rose-500" size={24} />
                                        <div>
                                            <h4 className="font-bold text-lg">{emergency.type}</h4>
                                            <p className="text-sm text-slate-400 flex items-center gap-1">
                                                <MapPin size={12} />
                                                {emergency.location}
                                            </p>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${emergency.status === 'Active'
                                        ? 'bg-rose-500/20 text-rose-400'
                                        : 'bg-emerald-500/20 text-emerald-400'
                                        }`}>
                                        {emergency.status}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <p className="text-xs text-slate-500 flex items-center gap-1">
                                        <Clock size={12} />
                                        {emergency.time}
                                    </p>
                                    <button 
                                        onClick={() => handleViewDetails(emergency)}
                                        className="px-4 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg text-xs font-bold transition-all"
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card p-6 border-white/5">
                    <h3 className="font-bold mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                        <button 
                            onClick={() => handleQuickAction('Report Emergency')}
                            className="w-full py-3 bg-rose-500 hover:bg-rose-400 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                            <AlertOctagon size={18} />
                            Report Emergency
                        </button>
                        <button 
                            onClick={() => handleQuickAction('View Emergency Map')}
                            className="w-full py-3 bg-white/5 hover:bg-white/10 font-bold rounded-lg transition-all"
                        >
                            View Emergency Map
                        </button>
                        <button 
                            onClick={() => handleQuickAction('Emergency Protocols')}
                            className="w-full py-3 bg-white/5 hover:bg-white/10 font-bold rounded-lg transition-all"
                        >
                            Emergency Protocols
                        </button>
                        <button 
                            onClick={() => handleQuickAction('Contact Directory')}
                            className="w-full py-3 bg-white/5 hover:bg-white/10 font-bold rounded-lg transition-all"
                        >
                            Contact Directory
                        </button>
                    </div>

                    <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                        <h4 className="font-bold text-amber-400 mb-2 text-sm flex items-center gap-2">
                            <Info size={16} />
                            ⚠️ Important Notice
                        </h4>
                        <p className="text-xs text-slate-300">
                            For life-threatening emergencies, always call 108 (Ambulance) or 100 (Police) immediately.
                        </p>
                    </div>
                </div>
            </div>

            {/* Emergency Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-card p-4 border-white/5">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-2">Response Time</p>
                    <p className="text-2xl font-bold text-emerald-400">4.2 min</p>
                </div>
                <div className="glass-card p-4 border-white/5">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-2">Active Cases</p>
                    <p className="text-2xl font-bold text-rose-400">12</p>
                </div>
                <div className="glass-card p-4 border-white/5">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-2">Resolved Today</p>
                    <p className="text-2xl font-bold text-cyan-400">48</p>
                </div>
                <div className="glass-card p-4 border-white/5">
                    <p className="text-xs text-slate-500 uppercase font-bold mb-2">Units Available</p>
                    <p className="text-2xl font-bold text-indigo-400">24</p>
                </div>
            </div>
        </div>
    );
};

export default Emergency;
