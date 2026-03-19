import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

function Dashboard() {
    // Mock user data previously in template tags {{...}}
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior",
        xp: "2,450",
        level: 12,
        next_level: 13
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <main className="content-area">
                <Header />

                <section className="dashboard-content">
                    <div className="between" style={{ marginBottom: '2.5rem' }}>
                        <div>
                            <h2 style={{ fontSize: '2rem' }}>Hey there, <span className="gradient-text">{user.name}!</span> 👋</h2>
                            <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Ready to continue your journey? You're doing great.</p>
                        </div>
                        <Link to="/quiz" className="btn btn-primary">Start Daily Challenge</Link>
                    </div>

                    <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
                        {/* Level Stats */}
                        <div className="card">
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Current Level: {user.level}</h3>
                            <div className="prog-wrapper" style={{ margin: '1.5rem 0' }}>
                                <div className="prog-label">
                                    <span style={{ color: 'var(--primary)' }}>{user.rank} Rank</span>
                                    <span>85% completed</span>
                                </div>
                                <div className="prog-bar">
                                    <div className="prog-fill" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>You're almost at Level {user.next_level}! Keep it up.</p>
                        </div>

                        {/* Daily Quests */}
                        <div className="card">
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Daily Goals</h3>
                            <ul style={{ marginTop: '1rem' }}>
                                <li className="between" style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>
                                    <span style={{ color: 'var(--text-muted)', textDecoration: 'line-through' }}>Solve 5 Algebra problems</span>
                                    <i className="fa-solid fa-circle-check" style={{ color: 'var(--success)', fontSize: '1.1rem' }}></i>
                                </li>
                                <li className="between" style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>
                                    <span>Complete Physics Intro</span>
                                    <span style={{ background: 'var(--primary-soft)', color: 'var(--primary)', padding: '4px 10px', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 700 }}>Ongoing</span>
                                </li>
                                <li className="between" style={{ fontSize: '0.95rem' }}>
                                    <span>Practice Code Logic</span>
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>Not started</span>
                                </li>
                            </ul>
                        </div>

                        {/* Rank Stats */}
                        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Global Rank: #424</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>You are in the top 5% of explorers!</p>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <div className="badge-item unlocked" style={{ padding: 0 }}>
                                    <div className="badge-icon" style={{ width: '48px', height: '48px', fontSize: '1.1rem', margin: 0 }}>
                                        <i className="fa-solid fa-crown"></i>
                                    </div>
                                </div>
                                <div className="badge-item unlocked" style={{ padding: 0 }}>
                                    <div className="badge-icon" style={{ width: '48px', height: '48px', fontSize: '1.1rem', margin: 0 }}>
                                        <i className="fa-solid fa-shield"></i>
                                    </div>
                                </div>
                                <div className="badge-item" style={{ padding: 0 }}>
                                    <div className="badge-icon" style={{ width: '48px', height: '48px', fontSize: '1.1rem', margin: 0, background: 'var(--bg-main)' }}>
                                        <i className="fa-solid fa-rocket" style={{ opacity: 0.2 }}></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Missions */}
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.4rem' }}>On Your Radar</h3>
                    <div className="grid-2">
                        <div className="mission-card">
                            <div>
                                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Active Quest
                                </span>
                                <h4 style={{ fontSize: '1.1rem', marginTop: '4px' }}>Mastering Algebra II</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Mission 4 of 12 • 450 XP for next level</p>
                            </div>
                            <Link to="/course" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>Continue</Link>
                        </div>
                        <div className="mission-card">
                            <div>
                                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    New Opportunity
                                </span>
                                <h4 style={{ fontSize: '1.1rem', marginTop: '4px' }}>Intro to UX Design</h4>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Level 1 Skills • Possible 1,200 XP</p>
                            </div>
                            <Link to="/course" className="btn btn-ghost" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>Get Started</Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
