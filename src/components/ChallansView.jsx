import React, { useState } from 'react';
import { useTraffic } from '../context/TrafficContext';
import { FileText, Search, Filter, Download, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';
import ChallanGenerator from './ChallanGenerator';

const ChallansView = () => {
    const { violations } = useTraffic();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedChallan, setSelectedChallan] = useState(null);
    const [filterStatus, setFilterStatus] = useState('All');

    const challans = violations.map((v, i) => ({
        ...v,
        challanNo: `TN-${Date.now().toString().slice(-10) + i}`,
        fineAmount: v.type === 'Helmet' ? 1000 : 1000,
        status: ['Pending', 'Paid', 'Overdue'][Math.floor(Math.random() * 3)],
        issueDate: new Date(Date.now() - Math.random() * 86400000 * 7).toLocaleDateString()
    }));

    const filteredChallans = challans.filter(c => {
        const matchesSearch = c.vehicleNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.challanNo.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === 'All' || c.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    const stats = {
        total: challans.length,
        pending: challans.filter(c => c.status === 'Pending').length,
        paid: challans.filter(c => c.status === 'Paid').length,
        overdue: challans.filter(c => c.status === 'Overdue').length,
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold mb-2">Challan Management</h2>
                    <p className="text-slate-400">View and manage all traffic violation challans</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-card p-4 border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <FileText className="text-cyan-400" size={20} />
                        <p className="text-xs text-slate-500 uppercase font-bold">Total Challans</p>
                    </div>
                    <p className="text-2xl font-bold">{stats.total}</p>
                </div>
                <div className="glass-card p-4 border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <Clock className="text-amber-400" size={20} />
                        <p className="text-xs text-slate-500 uppercase font-bold">Pending</p>
                    </div>
                    <p className="text-2xl font-bold text-amber-400">{stats.pending}</p>
                </div>
                <div className="glass-card p-4 border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <CheckCircle className="text-emerald-400" size={20} />
                        <p className="text-xs text-slate-500 uppercase font-bold">Paid</p>
                    </div>
                    <p className="text-2xl font-bold text-emerald-400">{stats.paid}</p>
                </div>
                <div className="glass-card p-4 border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <XCircle className="text-rose-400" size={20} />
                        <p className="text-xs text-slate-500 uppercase font-bold">Overdue</p>
                    </div>
                    <p className="text-2xl font-bold text-rose-400">{stats.overdue}</p>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="glass-card p-4 border-white/5 flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px] relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by vehicle number or challan ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg outline-none focus:border-cyan-500/50 transition-colors"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-slate-400" />
                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg outline-none focus:border-cyan-500/50 transition-colors"
                    >
                        <option>All</option>
                        <option>Pending</option>
                        <option>Paid</option>
                        <option>Overdue</option>
                    </select>
                </div>
            </div>

            {/* Challans Table */}
            <div className="glass-card border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Challan ID</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Vehicle No</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Violation</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Location</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Date</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Fine</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredChallans.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="px-6 py-12 text-center text-slate-500">
                                        No challans found
                                    </td>
                                </tr>
                            ) : (
                                filteredChallans.map((challan, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 font-mono text-sm text-cyan-400">{challan.challanNo}</td>
                                        <td className="px-6 py-4 font-semibold">{challan.vehicleNo}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-rose-500/20 text-rose-400 rounded text-xs font-bold">
                                                {challan.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-400">{challan.location}</td>
                                        <td className="px-6 py-4 text-sm">{challan.issueDate}</td>
                                        <td className="px-6 py-4 font-bold">₹{challan.fineAmount}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${challan.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400' :
                                                    challan.status === 'Pending' ? 'bg-amber-500/20 text-amber-400' :
                                                        'bg-rose-500/20 text-rose-400'
                                                }`}>
                                                {challan.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => setSelectedChallan(challan)}
                                                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                                title="View Challan"
                                            >
                                                <Eye size={18} className="text-cyan-400" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Challan Modal */}
            {selectedChallan && (
                <ChallanGenerator
                    violation={{
                        ...selectedChallan,
                        violations: [selectedChallan.type],
                        timestamp: `${selectedChallan.issueDate} ${selectedChallan.time}`
                    }}
                    onClose={() => setSelectedChallan(null)}
                />
            )}
        </div>
    );
};

export default ChallansView;
