import React from 'react';
import { Link } from 'react-router-dom';

function Teacher() {
    // Mock teacher and class data
    const teacher = {
        name: "Dr. Eleanor Vance",
        initials: "EV",
        role: "Lead Educator"
    };

    const classStats = {
        student_count: 24,
        student_name: "Alex",
        student_initials: "AL",
        student_recent_xp: "850"
    };

    return (
        <div className="main-wrapper">
            <aside className="sidebar">
                <Link to="/" className="logo"><i className="fa-solid fa-gamepad"></i> <span>LEARNPLAY</span></Link>
                <nav className="nav-menu">
                    <Link to="/teacher" className="nav-item active" style={{ background: 'var(--secondary-soft)', color: 'var(--secondary)' }}>
                        <i className="fa-solid fa-chart-pie"></i>
                        <span>Class Metrics</span>
                    </Link>
                    <Link to="/dashboard" className="nav-item">
                        <i className="fa-solid fa-user-graduate"></i>
                        <span>Student View</span>
                    </Link>
                    <Link to="/study-lab" className="nav-item">
                        <i className="fa-solid fa-microscope"></i>
                        <span>Study Lab</span>
                    </Link>
                    <div className="divider" style={{ height: '1px', background: 'var(--border)', margin: '1.5rem 0' }}></div>
                    <a href="#" className="nav-item"><i className="fa-solid fa-users-gear"></i> <span>Manage Groups</span></a>
                    <a href="#" className="nav-item"><i className="fa-solid fa-file-circle-plus"></i> <span>New Assignment</span></a>
                </nav>
                <div className="user-preview">
                    <div className="avatar" style={{ background: 'var(--secondary-soft)', color: 'var(--secondary)' }}>
                        {teacher.initials}</div>
                    <div className="u-info">
                        <p className="u-name" style={{ fontWeight: 700, fontSize: '0.9rem' }}>{teacher.name}</p>
                        <p className="u-name" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{teacher.role}</p>
                    </div>
                </div>
            </aside>

            <main className="content-area">
                <header className="top-bar between">
                    <h2 style={{ fontSize: '2rem' }}>Teacher Hub: <span className="gradient-text">Advanced Algebra II</span></h2>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="stat-chip"
                            style={{ background: 'var(--secondary-soft)', color: 'var(--secondary)', borderColor: 'var(--secondary)' }}>
                            <i className="fa-solid fa-user-group"></i> {classStats.student_count} Students Active
                        </div>
                    </div>
                </header>

                {/* Overview Stats */}
                <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
                    <div className="card" style={{ borderTop: '5px solid var(--success)' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>Average Completion</p>
                        <h2 style={{ fontSize: '2.8rem', margin: '0.5rem 0' }}>78%</h2>
                        <p style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 700 }}><i
                            className="fa-solid fa-arrow-up"></i> 12% Growth</p>
                    </div>
                    <div className="card" style={{ borderTop: '5px solid var(--accent)' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>Engagement Score</p>
                        <h2 style={{ fontSize: '2.8rem', margin: '0.5rem 0' }}>4.8/5</h2>
                        <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 700 }}><i
                            className="fa-solid fa-fire"></i> High Activity</p>
                    </div>
                    <div className="card" style={{ borderTop: '5px solid var(--primary)' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>Active Missions</p>
                        <h2 style={{ fontSize: '2.8rem', margin: '0.5rem 0' }}>12</h2>
                        <p style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700 }}><i
                            className="fa-solid fa-rocket"></i> 3 Pending Re-eval</p>
                    </div>
                </div>

                <div className="between" style={{ marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.4rem' }}>Explorer Performance Report</h3>
                    <a href="#" style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 700 }}>Full Analytics <i
                        className="fa-solid fa-chevron-right"></i></a>
                </div>

                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <table className="list-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Current Mission</th>
                                <th>Engagement Bonus</th>
                                <th>XP Growth (Today)</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div className="avatar"
                                            style={{ width: '36px', height: '36px', fontSize: '0.85rem', background: 'var(--secondary-soft)', color: 'var(--secondary)' }}>
                                            S</div>
                                        <span style={{ fontWeight: 600 }}>Sarah Jenkins</span>
                                    </div>
                                </td>
                                <td>Logic Gates IV</td>
                                <td><span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.85rem' }}><i
                                    className="fa-solid fa-fire"></i> 15% Boost</span></td>
                                <td style={{ fontWeight: 800 }}>+1,250</td>
                                <td><button className="btn btn-ghost"
                                    style={{ padding: '6px 15px', fontSize: '0.8rem', borderRadius: '8px' }}>Contact</button>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div className="avatar"
                                            style={{ width: '36px', height: '36px', fontSize: '0.85rem', background: 'var(--primary-soft)', color: 'var(--primary)' }}>
                                            {classStats.student_initials}</div>
                                        <span style={{ fontWeight: 600 }}>{classStats.student_name}</span>
                                    </div>
                                </td>
                                <td>Algebra II: Linear</td>
                                <td><span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '0.85rem' }}><i
                                    className="fa-solid fa-shield"></i> 5% Def</span></td>
                                <td style={{ fontWeight: 800 }}>+{classStats.student_recent_xp}</td>
                                <td><button className="btn btn-ghost"
                                    style={{ padding: '6px 15px', fontSize: '0.8rem', borderRadius: '8px' }}>Contact</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div
                    style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>
                    <p>Generated by LEARNPLAY Administrator. Class: Section B (2026 Batch).</p>
                </div>
            </main>
        </div>
    );
}

export default Teacher;
