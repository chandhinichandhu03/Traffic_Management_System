import React, { createContext, useContext, useState, useEffect } from 'react';

const TrafficContext = createContext();

export const TrafficProvider = ({ children }) => {
    const [violations, setViolations] = useState([]);
    const [theme, setTheme] = useState('dark');
    const [stats, setStats] = useState({
        totalCars: 1284,
        violationsToday: 42,
        helmetViolations: 28,
        seatbeltViolations: 14,
        efficiency: "94%"
    });

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const addViolation = (violation) => {
        setViolations(prev => [violation, ...prev].slice(0, 50));
        setStats(prev => ({
            ...prev,
            violationsToday: prev.violationsToday + 1,
            helmetViolations: violation.type === 'Helmet' ? prev.helmetViolations + 1 : prev.helmetViolations,
            seatbeltViolations: violation.type === 'Seatbelt' ? prev.seatbeltViolations + 1 : prev.seatbeltViolations,
        }));
    };

    useEffect(() => {
        const interval = setInterval(() => {
            const types = ['Helmet', 'Seatbelt'];
            const locations = ['North Junction', 'West Expressway', 'City Center', 'Bridge Road'];

            if (Math.random() > 0.7) {
                addViolation({
                    id: Date.now(),
                    type: types[Math.floor(Math.random() * types.length)],
                    location: locations[Math.floor(Math.random() * locations.length)],
                    time: new Date().toLocaleTimeString(),
                    vehicleNo: `TN ${Math.floor(Math.random() * 99)} ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))} ${Math.floor(1000 + Math.random() * 8999)}`,
                    status: 'Pending',
                    image: `https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?w=400&h=300&fit=crop`
                });
            }
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <TrafficContext.Provider value={{ violations, stats, addViolation, theme, toggleTheme }}>
            <div className={theme}>
                {children}
            </div>
        </TrafficContext.Provider>
    );
};

export const useTraffic = () => useContext(TrafficContext);
