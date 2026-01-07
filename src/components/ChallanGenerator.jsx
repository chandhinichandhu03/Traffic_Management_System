import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { Download, FileText, MapPin, Calendar, DollarSign, Shield } from 'lucide-react';

const ChallanGenerator = ({ violation, onClose }) => {
    const challanRef = useRef(null);

    const fineAmounts = {
        'Helmet': 1000,
        'Seatbelt': 1000,
        'Both': 2000
    };

    const violationType = violation.violations.length > 1 ? 'Both' : violation.violations[0];
    const fineAmount = fineAmounts[violationType] || 1000;

    const downloadChallan = async () => {
        if (challanRef.current) {
            const canvas = await html2canvas(challanRef.current, {
                backgroundColor: '#ffffff',
                scale: 2
            });

            const link = document.createElement('a');
            link.download = `TN_Challan_${violation.vehicleNo.replace(/\s/g, '_')}_${Date.now()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-slate-900 rounded-2xl max-w-2xl w-full p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                    ✕
                </button>

                {/* Challan Document */}
                <div ref={challanRef} className="bg-white text-slate-900 p-8 rounded-xl">
                    {/* Header */}
                    <div className="border-b-4 border-blue-900 pb-4 mb-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <Shield className="text-blue-900" size={40} />
                                    <div>
                                        <h1 className="text-2xl font-bold text-blue-900">தமிழ்நாடு போக்குவரத்துத் துறை</h1>
                                        <h2 className="text-xl font-bold text-blue-800">TAMIL NADU TRANSPORT DEPARTMENT</h2>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-600 ml-14">Government of Tamil Nadu</p>
                            </div>
                            <div className="text-right">
                                <div className="bg-rose-600 text-white px-4 py-2 rounded font-bold text-lg">
                                    CHALLAN
                                </div>
                                <p className="text-xs mt-1 text-slate-600">Traffic Violation Notice</p>
                            </div>
                        </div>
                    </div>

                    {/* Challan Number */}
                    <div className="bg-blue-50 p-4 rounded-lg mb-6 border-l-4 border-blue-900">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-xs text-slate-600 uppercase font-bold">Challan Number</p>
                                <p className="text-xl font-bold text-blue-900 font-mono">TN-{Date.now().toString().slice(-10)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-slate-600 uppercase font-bold">Issue Date</p>
                                <p className="font-semibold">{new Date().toLocaleDateString('en-IN')}</p>
                            </div>
                        </div>
                    </div>

                    {/* Vehicle & Violation Details */}
                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-slate-600 uppercase font-bold mb-1 flex items-center gap-1">
                                    <FileText size={12} /> Vehicle Registration
                                </p>
                                <p className="text-2xl font-bold text-blue-900 font-mono">{violation.vehicleNo}</p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-600 uppercase font-bold mb-1 flex items-center gap-1">
                                    <MapPin size={12} /> Location
                                </p>
                                <p className="font-semibold">{violation.location}, Tamil Nadu</p>
                            </div>

                            <div>
                                <p className="text-xs text-slate-600 uppercase font-bold mb-1 flex items-center gap-1">
                                    <Calendar size={12} /> Date & Time
                                </p>
                                <p className="font-semibold">{violation.timestamp}</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-slate-600 uppercase font-bold mb-2">Violation(s) Detected</p>
                                <div className="space-y-2">
                                    {violation.violations.map((v, i) => (
                                        <div key={i} className="bg-rose-50 border border-rose-200 rounded p-3">
                                            <p className="font-bold text-rose-900">
                                                {v === 'Helmet' ? '🏍️ Riding Without Helmet' : '🚗 Driving Without Seatbelt'}
                                            </p>
                                            <p className="text-xs text-slate-600 mt-1">
                                                Section: {v === 'Helmet' ? '129/177 MVA' : '138(3)/177 MVA'}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-amber-50 border-2 border-amber-400 rounded-lg p-4">
                                <p className="text-xs text-slate-600 uppercase font-bold mb-1 flex items-center gap-1">
                                    <DollarSign size={12} /> Fine Amount
                                </p>
                                <p className="text-3xl font-bold text-amber-900">₹{fineAmount}/-</p>
                            </div>
                        </div>
                    </div>

                    {/* Evidence */}
                    {violation.image && (
                        <div className="mb-6">
                            <p className="text-xs text-slate-600 uppercase font-bold mb-2">Photographic Evidence</p>
                            <div className="border-2 border-slate-300 rounded-lg overflow-hidden">
                                <img src={violation.image} alt="Evidence" className="w-full h-48 object-cover" />
                            </div>
                        </div>
                    )}

                    {/* Payment Instructions */}
                    <div className="bg-slate-100 p-4 rounded-lg mb-6">
                        <h3 className="font-bold text-sm mb-2">PAYMENT INSTRUCTIONS / கட்டண வழிமுறைகள்</h3>
                        <ul className="text-xs space-y-1 text-slate-700">
                            <li>• Pay online: www.tnpolice.gov.in or Parivahan App</li>
                            <li>• Pay at nearest RTO office within 60 days</li>
                            <li>• Late payment attracts additional penalty</li>
                            <li>• Keep this challan for your records</li>
                        </ul>
                    </div>

                    {/* Footer */}
                    <div className="border-t-2 border-slate-300 pt-4 text-center">
                        <p className="text-xs text-slate-600 mb-2">
                            This is a computer-generated challan issued under Motor Vehicles Act, 1988
                        </p>
                        <p className="text-xs font-bold text-blue-900">
                            DRIVE SAFE • FOLLOW RULES • SAVE LIVES
                        </p>
                        <p className="text-xs text-slate-500 mt-2">
                            For queries: 1800-425-0050 | www.tn.gov.in/transport
                        </p>
                    </div>
                </div>

                {/* Download Button */}
                <div className="mt-6 flex gap-4">
                    <button
                        onClick={downloadChallan}
                        className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                    >
                        <Download size={20} />
                        Download Challan
                    </button>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 bg-white/10 hover:bg-white/20 font-bold rounded-lg transition-all"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChallanGenerator;
