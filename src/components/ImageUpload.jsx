import React, { useState } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Image as ImageIcon, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ImageUpload = ({ onDetection }) => {
    const [uploadedImage, setUploadedImage] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [detectionResult, setDetectionResult] = useState(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setUploadedImage(event.target.result);
                processImage(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const processImage = (imageData) => {
        setIsProcessing(true);
        setDetectionResult(null);

        // Simulate AI processing
        setTimeout(() => {
            const violations = [];
            const hasHelmetViolation = Math.random() > 0.5;
            const hasSeatbeltViolation = Math.random() > 0.5;

            if (hasHelmetViolation) violations.push('Helmet');
            if (hasSeatbeltViolation) violations.push('Seatbelt');

            const result = {
                vehicleNo: `TN ${Math.floor(10 + Math.random() * 89)} ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))} ${Math.floor(1000 + Math.random() * 8999)}`,
                violations: violations.length > 0 ? violations : ['No Violation'],
                location: ['Chennai Central', 'Coimbatore Junction', 'Madurai Ring Road', 'Trichy Bypass'][Math.floor(Math.random() * 4)],
                confidence: (85 + Math.random() * 14).toFixed(1) + '%',
                timestamp: new Date().toLocaleString(),
                image: imageData
            };

            setDetectionResult(result);
            setIsProcessing(false);

            if (violations.length > 0 && onDetection) {
                onDetection(result);
            }
        }, 2000);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setUploadedImage(event.target.result);
                processImage(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const clearImage = () => {
        setUploadedImage(null);
        setDetectionResult(null);
        setIsProcessing(false);
    };

    const [showCamera, setShowCamera] = useState(false);
    const [cameraStream, setCameraStream] = useState(null);
    const [cameraError, setCameraError] = useState(null);
    const videoRef = React.useRef(null);

    const startCamera = async () => {
        try {
            setCameraError(null);
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            setCameraStream(stream);
            setShowCamera(true);
            // Wait for state update and ref to be attached
            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            }, 100);
        } catch (err) {
            console.error("Error accessing camera:", err);
            setCameraError("Could not access camera. Please check permissions.");
        }
    };

    const stopCamera = () => {
        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            setCameraStream(null);
        }
        setShowCamera(false);
        setCameraError(null);
    };

    const capturePhoto = () => {
        if (videoRef.current) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(videoRef.current, 0, 0);
            const dataUrl = canvas.toDataURL('image/jpeg');

            stopCamera();
            setUploadedImage(dataUrl);
            processImage(dataUrl);
        }
    };

    return (
        <div className="glass-card p-6 border-white/5">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <ImageIcon size={20} className="text-cyan-400" />
                    <h3 className="font-bold">AI IMAGE ANALYSIS</h3>
                </div>
                {(uploadedImage || showCamera) && (
                    <button onClick={showCamera ? stopCamera : clearImage} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <X size={18} />
                    </button>
                )}
            </div>

            {!uploadedImage && !showCamera ? (
                <div className="space-y-4">
                    <div
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-cyan-500/50 transition-colors cursor-pointer"
                    >
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="image-upload"
                        />
                        <label htmlFor="image-upload" className="cursor-pointer block">
                            <Upload className="mx-auto mb-4 text-slate-400" size={48} />
                            <p className="text-lg font-semibold mb-2">Upload Vehicle Image</p>
                            <p className="text-sm text-slate-400">Drag & drop or click to browse</p>
                        </label>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="h-px bg-white/10 flex-1"></div>
                        <span className="text-xs text-slate-500 font-bold">OR</span>
                        <div className="h-px bg-white/10 flex-1"></div>
                    </div>

                    <button
                        onClick={startCamera}
                        className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-center gap-3 transition-all group"
                    >
                        <div className="p-2 bg-cyan-500/20 rounded-lg group-hover:bg-cyan-500/30 transition-colors">
                            <Camera size={24} className="text-cyan-400" />
                        </div>
                        <div className="text-left">
                            <p className="font-bold">Use Camera</p>
                            <p className="text-xs text-slate-400">Capture directly from device</p>
                        </div>
                    </button>

                    {cameraError && (
                        <div className="p-3 bg-rose-500/20 border border-rose-500/30 rounded-lg flex items-center gap-2 text-rose-300 text-sm">
                            <AlertCircle size={16} />
                            {cameraError}
                        </div>
                    )}
                </div>
            ) : showCamera ? (
                <div className="space-y-4">
                    <div className="relative rounded-xl overflow-hidden bg-slate-950 aspect-video border border-white/10">
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 pointer-events-none">
                            <div className="absolute inset-0 border-2 border-white/10"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 border-2 border-cyan-500/50 rounded-lg">
                                <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyan-500"></div>
                                <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyan-500"></div>
                                <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-cyan-500"></div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyan-500"></div>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={capturePhoto}
                        className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                    >
                        <Camera size={20} />
                        Capture Photo
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="relative rounded-xl overflow-hidden bg-slate-900">
                        <img src={uploadedImage} alt="Uploaded" className="w-full h-64 object-cover" />
                        {isProcessing && (
                            <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                    <p className="text-sm font-bold">AI Processing...</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <AnimatePresence>
                        {detectionResult && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-slate-900 rounded-xl p-4 border border-white/10"
                            >
                                <div className="flex items-start gap-3 mb-4">
                                    {detectionResult.violations[0] === 'No Violation' ? (
                                        <CheckCircle className="text-emerald-400 shrink-0" size={24} />
                                    ) : (
                                        <AlertCircle className="text-rose-400 shrink-0" size={24} />
                                    )}
                                    <div className="flex-1">
                                        <h4 className="font-bold text-lg mb-1">Detection Results</h4>
                                        <p className="text-xs text-slate-400">Confidence: {detectionResult.confidence}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">Vehicle Number</p>
                                        <p className="font-mono font-bold text-cyan-400">{detectionResult.vehicleNo}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">Location</p>
                                        <p className="text-sm">{detectionResult.location}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">Timestamp</p>
                                        <p className="text-sm">{detectionResult.timestamp}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 uppercase font-bold mb-1">Violations</p>
                                        <div className="flex flex-wrap gap-1">
                                            {detectionResult.violations.map((v, i) => (
                                                <span
                                                    key={i}
                                                    className={`text-xs px-2 py-1 rounded ${v === 'No Violation'
                                                        ? 'bg-emerald-500/20 text-emerald-400'
                                                        : 'bg-rose-500/20 text-rose-400'
                                                        }`}
                                                >
                                                    {v}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {detectionResult.violations[0] !== 'No Violation' && (
                                    <button
                                        onClick={() => onDetection && onDetection(detectionResult)}
                                        className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-all"
                                    >
                                        Generate Challan
                                    </button>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default ImageUpload;
