import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

function Courses() {
    // Mock user data
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior",
        xp: "2,450"
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', width: '100%' }}>
                <main className="content-area">
                    <header className="top-bar between">
                        <h2 style={{ fontSize: '2rem' }}>Mission <span className="gradient-text">Library</span></h2>
                        <div className="stats-bar">
                            <div className="stat-chip"><i className="fa-solid fa-star" style={{ color: 'var(--primary)' }}></i> {user.xp} XP
                            </div>
                        </div>
                    </header>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
                        <span className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>All Missions</span>
                        <span className="btn btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>Science</span>
                        <span className="btn btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>Languages</span>
                        <span className="btn btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>Coding</span>
                    </div>

                    <div className="grid-3">
                        <div className="card">
                            <div
                                style={{ height: '160px', background: 'var(--primary-soft)', borderRadius: '16px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <i className="fa-solid fa-calculator"
                                    style={{ fontSize: '3.5rem', color: 'var(--primary)', opacity: 0.4 }}></i>
                            </div>
                            <h3>Mastering Algebra II</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Unravel the mysteries
                                of linear systems and functions.</p>
                            <div className="prog-wrapper" style={{ margin: '0.5rem 0 1.5rem' }}>
                                <div className="prog-label"><span>Current Status</span><span>33%</span></div>
                                <div className="prog-bar">
                                    <div className="prog-fill" style={{ width: '33%' }}></div>
                                </div>
                            </div>
                            <div className="between">
                                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)' }}><i
                                    className="fa-solid fa-bolt"></i> 4,500 XP</span>
                                <Link to="/course" className="btn btn-primary"
                                    style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}>Resume</Link>
                            </div>
                        </div>

                        <div className="card">
                            <div
                                style={{ height: '160px', background: 'var(--secondary-soft)', borderRadius: '16px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <i className="fa-solid fa-dna"
                                    style={{ fontSize: '3.5rem', color: 'var(--secondary)', opacity: 0.4 }}></i>
                            </div>
                            <h3>Biology Foundations</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Explore the building
                                blocks of life itself.</p>
                            <div className="prog-wrapper" style={{ margin: '0.5rem 0 1.5rem' }}>
                                <div className="prog-label"><span>Status</span><span>0%</span></div>
                                <div className="prog-bar">
                                    <div className="prog-fill" style={{ width: '0%' }}></div>
                                </div>
                            </div>
                            <div className="between">
                                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)' }}><i
                                    className="fa-solid fa-bolt"></i> 6,000 XP</span>
                                <Link to="/course" className="btn btn-ghost"
                                    style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}>Enlist</Link>
                            </div>
                        </div>

                        <div className="card">
                            <div
                                style={{ height: '160px', background: 'var(--success-soft)', borderRadius: '16px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <i className="fa-solid fa-globe"
                                    style={{ fontSize: '3.5rem', color: 'var(--success)', opacity: 0.4 }}></i>
                            </div>
                            <h3>World History</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Travel through time
                                to understand the modern world.</p>
                            <div className="prog-wrapper" style={{ margin: '0.5rem 0 1.5rem' }}>
                                <div className="prog-label"><span>Status</span><span>12%</span></div>
                                <div className="prog-bar">
                                    <div className="prog-fill" style={{ width: '12%' }}></div>
                                </div>
                            </div>
                            <div className="between">
                                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent)' }}><i
                                    className="fa-solid fa-bolt"></i> 3,500 XP</span>
                                <Link to="/course" className="btn btn-ghost"
                                    style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}>Enter</Link>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Courses;
