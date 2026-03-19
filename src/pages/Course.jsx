import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

function Course() {
    // Mock user data
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior"
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', width: '100%' }}>
                <Header />
                <main className="content-area" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem', paddingTop: 0 }}>
                    <section>
                        <header className="top-bar" style={{ padding: 0, marginBottom: '2rem', border: 'none' }}>
                            <Link to="/courses"
                                style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '1.5rem' }}>
                                <i className="fa-solid fa-arrow-left"></i> Back to Mission Library
                            </Link>
                            <h3>Algebra II: <span className="gradient-text">Linear Equation Systems</span></h3>
                            <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.95rem' }}>Mission 4 • Advanced Skills Tier</p>
                        </header>

                        {/* Video Replacement Box */}
                        <div className="card"
                            style={{ padding: 0, overflow: 'hidden', height: '480px', background: '#e2e8f0', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2.5rem', border: 'none', borderRadius: '24px' }}>
                            <div style={{ textAlign: 'center', color: 'var(--text-main)' }}>
                                <i className="fa-solid fa-circle-play"
                                    style={{ fontSize: '6rem', color: 'var(--primary)', cursor: 'pointer', opacity: 0.9, transition: '0.3s' }}
                                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}></i>
                                <h4 style={{ marginTop: '1.5rem' }}>Mission Briefing #4</h4>
                                <p style={{ color: 'var(--text-muted)' }}>Mastering the Slope-Intercept Form</p>
                            </div>
                        </div>

                        <div className="card" style={{ lineHeight: 1.8 }}>
                            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Mission Intelligence</h4>
                            <p style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                                Linear equations are the backbone of engineering and architecture. Today, we're diving into the
                                <strong style={{ color: 'var(--primary)' }}> slope-intercept form (y = mx + b)</strong>. Understanding
                                this will unlock your ability to predict trends and calculate growth rates—essential knowledge
                                for any high-level warrior.
                            </p>
                            <div
                                style={{ background: 'var(--accent-soft)', padding: '1.8rem', borderRadius: '16px', borderLeft: '6px solid var(--accent)' }}>
                                <h5 style={{ color: 'var(--accent)', marginBottom: '0.5rem', fontWeight: 800 }}><i
                                    className="fa-solid fa-lightbulb"></i> PROPHET'S ADVICE</h5>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500 }}>Think of the slope (m)
                                    as your acceleration in a ground mission. The y-intercept (b) is your starting elevation.
                                    Simple but powerful.</p>
                            </div>
                        </div>
                    </section>

                    <aside>
                        <div className="card" style={{ marginTop: '0' }}>
                            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.3rem' }}>Project Summary</h3>
                            <div className="prog-wrapper" style={{ marginTop: 0 }}>
                                <div className="prog-label"><span>Current Progress</span><span>33%</span></div>
                                <div className="prog-bar">
                                    <div className="prog-fill" style={{ width: '33%' }}></div>
                                </div>
                            </div>

                            <h4
                                style={{ fontSize: '0.9rem', marginBottom: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
                                Mission Tasks</h4>
                            <ul className="nav-menu" style={{ gap: '0.8rem' }}>
                                <li className="nav-item" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
                                    <i className="fa-solid fa-circle-check"></i>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>The Intercept Mystery</span>
                                </li>
                                <li className="nav-item active">
                                    <i className="fa-solid fa-circle-play" style={{ color: 'var(--primary)' }}></i>
                                    <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Slope Mastery Training</span>
                                </li>
                                <li className="nav-item">
                                    <i className="fa-solid fa-lock" style={{ fontSize: '0.8rem' }}></i>
                                    <span style={{ fontSize: '0.9rem' }}>The Graphing Quest</span>
                                </li>
                                <li className="nav-item">
                                    <i className="fa-solid fa-lock" style={{ fontSize: '0.8rem' }}></i>
                                    <span style={{ fontSize: '0.9rem' }}>Final Boss Confrontation</span>
                                </li>
                            </ul>
                            <Link to="/quiz" className="btn btn-primary"
                                style={{ width: '100%', justifyContent: 'center', marginTop: '2rem', padding: '1.2rem' }}>Begin Next
                                Phase <i className="fa-solid fa-bolt"></i></Link>
                        </div>
                    </aside>
                </main>
            </div>
        </div>
    );
}

export default Course;
