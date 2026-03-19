import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <>
            <nav className="landing-nav">
                <Link to="/" className="logo">
                    <i className="fa-solid fa-gamepad"></i>
                    LEARN<span>PLAY</span>
                </Link>
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/dashboard" className="nav-item">Student Portal</Link>
                    <Link to="/study-lab" className="nav-item">Study Lab</Link>
                    <Link to="/teacher" className="nav-item">Teacher Hub</Link>
                    <Link to="/dashboard" className="btn btn-primary">Login / Sign Up</Link>
                </div>
            </nav>

            <header className="hero content-area" style={{ margin: '0 auto' }}>
                <h1 className="gradient-text">Level Up Your <br />Learning Journey</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 3rem' }}>
                    Experience the world's most engaging educational platform. Earn XP, collect badges, and climb the
                    leaderboard while mastering new skills.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/dashboard" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
                        Get Started for Free <i className="fa-solid fa-rocket"></i>
                    </Link>
                    <Link to="/courses" className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>Explore Missions</Link>
                </div>
            </header>

            <section className="content-area" style={{ margin: '0 auto', paddingTop: '0' }}>
                <div className="grid-3">
                    <div className="card" style={{ textAlign: 'center' }}>
                        <i className="fa-solid fa-trophy" style={{ fontSize: '3rem', color: 'var(--accent)', marginBottom: '1.5rem', display: 'block' }}></i>
                        <h3>Compete & Win</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Join global tournaments and climb the ranks on the live leaderboard.</p>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <i className="fa-solid fa-medal" style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1.5rem', display: 'block' }}></i>
                        <h3>Collect Badges</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Unlock rare achievements and build your specialized skill inventory.</p>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <i className="fa-solid fa-chart-line" style={{ fontSize: '3rem', color: 'var(--success)', marginBottom: '1.5rem', display: 'block' }}></i>
                        <h3>Track Growth</h3>
                        <p style={{ color: 'var(--text-muted)' }}>Detailed analytics and level progression paths for every subject.</p>
                    </div>
                </div>
            </section>

            <footer style={{ padding: '4rem 5%', textAlign: 'center', borderTop: '1px solid var(--border)', marginTop: '4rem', color: 'var(--text-muted)' }}>
                <p>&copy; 2026 LEARNPLAY Gamified Learning System. All Rights Reserved.</p>
            </footer>
        </>
    );
}

export default Home;
