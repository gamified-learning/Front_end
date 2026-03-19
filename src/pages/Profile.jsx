import React from 'react';
import Sidebar from '../components/Sidebar';

function Profile() {
    // Mock user data
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior",
        xp: "2,450",
        join_date: "Sept 2025",
        tier: "Gold Tier",
        missions_done: 42,
        accuracy: "94%"
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <main className="content-area">
                <header className="top-bar between">
                    <h2 className="gradient-text" style={{ fontSize: '2rem' }}>Explorer Profile</h2>
                    <div className="stats-bar">
                        <button className="btn btn-secondary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}>
                            Edit Profile <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                    </div>
                </header>

                <div className="grid-3" style={{ gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
                    {/* Profile Card */}
                    <div className="card" style={{ textAlign: 'center', height: 'fit-content', padding: '3rem 2rem' }}>
                        <div className="avatar"
                            style={{ width: '120px', height: '120px', margin: '0 auto 2rem', fontSize: '3.5rem', background: 'var(--primary-soft)', color: 'var(--primary)', borderRadius: '32px', border: '4px solid white', boxShadow: 'var(--shadow-md)' }}>
                            {user.initials}</div>
                        <h3 style={{ fontSize: '1.5rem' }}>{user.name}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2.5rem', fontWeight: 500 }}>
                            Joined {user.join_date} • {user.tier}</p>

                        <div
                            style={{ textAlign: 'left', background: 'var(--bg-main)', padding: '1.8rem', borderRadius: '20px', border: '1px solid var(--border)' }}>
                            <div className="between" style={{ marginBottom: '1.2rem' }}>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total XP</span>
                                <span style={{ fontWeight: 800, color: 'var(--primary)' }}>{user.xp}</span>
                            </div>
                            <div className="between" style={{ marginBottom: '1.2rem' }}>
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>Missions Done</span>
                                <span style={{ fontWeight: 800 }}>{user.missions_done}</span>
                            </div>
                            <div className="between">
                                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>Accuracy</span>
                                <span style={{ fontWeight: 800, color: 'var(--success)' }}>{user.accuracy}</span>
                            </div>
                        </div>
                    </div>

                    {/* Analysis */}
                    <div>
                        <div className="card" style={{ marginBottom: '2.5rem' }}>
                            <h3 style={{ marginBottom: '2rem' }}>Activity Intensity</h3>
                            <div
                                style={{ height: '220px', display: 'flex', alignItems: 'flex-end', gap: '1.2rem', padding: '2rem 1rem 0', borderBottom: '2px solid var(--border)' }}>
                                <div
                                    style={{ flex: 1, background: 'var(--primary-soft)', height: '40%', borderRadius: '12px 12px 0 0', position: 'relative' }}>
                                    <span
                                        style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>Mon</span>
                                </div>
                                <div
                                    style={{ flex: 1, background: 'var(--primary)', height: '85%', borderRadius: '12px 12px 0 0', position: 'relative' }}>
                                    <span
                                        style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>Tue</span>
                                </div>
                                <div
                                    style={{ flex: 1, background: 'var(--secondary)', height: '65%', borderRadius: '12px 12px 0 0', position: 'relative' }}>
                                    <span
                                        style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>Wed</span>
                                </div>
                                <div
                                    style={{ flex: 1, background: 'var(--accent)', height: '95%', borderRadius: '12px 12px 0 0', position: 'relative' }}>
                                    <span
                                        style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>Thu</span>
                                </div>
                                <div
                                    style={{ flex: 1, background: 'var(--primary)', height: '75%', borderRadius: '12px 12px 0 0', position: 'relative' }}>
                                    <span
                                        style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>Fri</span>
                                </div>
                            </div>
                            <p
                                style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', textAlign: 'center', fontWeight: 500 }}>
                                Learning hours recorded over the last 5 active cycles.</p>
                        </div>

                        <div className="card">
                            <h3 style={{ marginBottom: '1.5rem' }}>Recent Credentials</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div className="stat-box" style={{ margin: 0, padding: '1.5rem', background: 'var(--bg-main)' }}>
                                    <div className="avatar"
                                        style={{ width: '50px', height: '50px', background: 'var(--accent)', color: 'white' }}>
                                        <i className="fa-solid fa-award"></i></div>
                                    <div>
                                        <h4 style={{ fontSize: '1rem' }}>Algebra II Mastery</h4>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Mastered on Feb 3, 2026</p>
                                    </div>
                                </div>
                                <div className="stat-box" style={{ margin: 0, padding: '1.5rem', background: 'var(--bg-main)' }}>
                                    <div className="avatar"
                                        style={{ width: '50px', height: '50px', background: 'var(--primary)', color: 'white' }}>
                                        <i className="fa-solid fa-code"></i></div>
                                    <div>
                                        <h4 style={{ fontSize: '1rem' }}>Web Warrior Intro</h4>
                                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Mastered on Jan 30, 2026</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Profile;
