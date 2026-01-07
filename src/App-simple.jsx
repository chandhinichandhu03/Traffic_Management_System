import React from 'react';

function App() {
    return (
        <div style={{
            minHeight: '100vh',
            background: '#0f172a',
            color: 'white',
            padding: '40px',
            fontFamily: 'Arial, sans-serif'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                textAlign: 'center'
            }}>
                <h1 style={{ fontSize: '3em', marginBottom: '20px' }}>
                    ✅ Zero Violation Point
                </h1>
                <h2 style={{ color: '#06b6d4', marginBottom: '40px' }}>
                    AI Traffic Management System
                </h2>

                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    padding: '30px',
                    borderRadius: '20px',
                    marginBottom: '30px'
                }}>
                    <h3 style={{ color: '#10b981', marginBottom: '15px' }}>
                        🎉 Application is Working!
                    </h3>
                    <p style={{ fontSize: '1.2em', lineHeight: '1.8' }}>
                        The server is running successfully. This is a simplified version to confirm everything works.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '20px',
                    marginTop: '40px'
                }}>
                    <div style={{
                        background: 'rgba(6, 182, 212, 0.1)',
                        padding: '20px',
                        borderRadius: '15px',
                        borderLeft: '4px solid #06b6d4'
                    }}>
                        <h4 style={{ color: '#06b6d4' }}>📸 Image Upload</h4>
                        <p>Upload vehicle images for AI detection</p>
                    </div>

                    <div style={{
                        background: 'rgba(6, 182, 212, 0.1)',
                        padding: '20px',
                        borderRadius: '15px',
                        borderLeft: '4px solid #06b6d4'
                    }}>
                        <h4 style={{ color: '#06b6d4' }}>📄 Challan Generation</h4>
                        <p>Tamil Nadu RTO-style challans</p>
                    </div>

                    <div style={{
                        background: 'rgba(6, 182, 212, 0.1)',
                        padding: '20px',
                        borderRadius: '15px',
                        borderLeft: '4px solid #06b6d4'
                    }}>
                        <h4 style={{ color: '#06b6d4' }}>📊 Analytics</h4>
                        <p>Traffic violation insights</p>
                    </div>

                    <div style={{
                        background: 'rgba(6, 182, 212, 0.1)',
                        padding: '20px',
                        borderRadius: '15px',
                        borderLeft: '4px solid #06b6d4'
                    }}>
                        <h4 style={{ color: '#06b6d4' }}>🚨 Emergency</h4>
                        <p>Quick emergency response</p>
                    </div>
                </div>

                <div style={{
                    marginTop: '60px',
                    padding: '30px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    borderRadius: '15px',
                    border: '2px solid #10b981'
                }}>
                    <h3 style={{ color: '#10b981', marginBottom: '15px' }}>
                        ✅ Server Status: ONLINE
                    </h3>
                    <p>Your development server is running at:</p>
                    <p style={{
                        fontSize: '1.5em',
                        color: '#06b6d4',
                        fontWeight: 'bold',
                        margin: '15px 0'
                    }}>
                        http://localhost:5173/
                    </p>
                    <p style={{ color: '#94a3b8', fontSize: '0.9em' }}>
                        If you can see this page, React is working correctly!
                    </p>
                </div>

                <div style={{ marginTop: '40px', color: '#64748b', fontSize: '0.9em' }}>
                    <p>© 2026 Zero Violation Point - Hackathon Project</p>
                </div>
            </div>
        </div>
    );
}

export default App;
