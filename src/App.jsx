import React, { useState } from 'react';
import { TrafficProvider } from './context/TrafficContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LiveFeed from './components/LiveFeed';
import Stats from './components/Stats';
import ViolationAlerts from './components/ViolationAlerts';
import ImageUpload from './components/ImageUpload';
import ChallanGenerator from './components/ChallanGenerator';
import Analytics from './components/Analytics';
import ChallansView from './components/ChallansView';
import Emergency from './components/Emergency';
import Login from './components/Login';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [activeView, setActiveView] = useState('dashboard');
    const [selectedViolation, setSelectedViolation] = useState(null);

    const handleLogin = (userData) => {
        setUser(userData);
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setUser(null);
        setIsAuthenticated(false);
        setActiveView('dashboard');
    };

    const handleDetection = (result) => {
        if (result.violations[0] !== 'No Violation') {
            setSelectedViolation(result);
        }
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <TrafficProvider>
            <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-cyan-500/30 transition-colors duration-500">
                <Navbar activeView={activeView} setActiveView={setActiveView} onLogout={handleLogout} />
                <main className="container mx-auto px-4 pt-24 pb-12">
                    {activeView === 'dashboard' && (
                        <>
                            <Hero />

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
                                <div className="lg:col-span-2 space-y-8">
                                    <ImageUpload onDetection={handleDetection} />
                                    <LiveFeed />
                                    <Stats />
                                </div>
                                <div className="lg:col-span-1">
                                    <ViolationAlerts />
                                </div>
                            </div>
                        </>
                    )}

                    {activeView === 'analytics' && <Analytics />}
                    {activeView === 'challans' && <ChallansView />}
                    {activeView === 'emergency' && <Emergency />}
                </main>

                <footer className="border-t border-white/5 py-8 text-center text-slate-500 text-sm">
                    <p>© 2026 Zero Violation Point - AI Traffic Management System. Created for Hackathon Excellence.</p>
                </footer>

                {selectedViolation && (
                    <ChallanGenerator
                        violation={selectedViolation}
                        onClose={() => setSelectedViolation(null)}
                    />
                )}
            </div>
        </TrafficProvider>
    );
}

export default App;
