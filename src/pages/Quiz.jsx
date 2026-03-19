import React from 'react';
import Sidebar from '../components/Sidebar';

function Quiz() {
    // Mock user data
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior"
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <main className="content-area">
                <header className="top-bar between">
                    <div>
                        <h3 style={{ fontSize: '1.6rem' }}>Quest: <span className="gradient-text">Linear Format Mastery</span></h3>
                        <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginTop: '5px' }}>Question 4 of 10 • Mastery Training</p>
                    </div>
                    <div className="stat-chip"
                        style={{ background: 'var(--danger-soft)', color: 'var(--danger)', borderColor: 'var(--danger)', fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', padding: '0.8rem 1.5rem' }}>
                        <i className="fa-solid fa-clock"></i> 08:45
                    </div>
                </header>

                <div className="prog-wrapper" style={{ margin: '0 0 3.5rem' }}>
                    <div className="prog-label"><span>Phase Progress</span><span>40%</span></div>
                    <div className="prog-bar">
                        <div className="prog-fill" style={{ width: '40%' }}></div>
                    </div>
                </div>

                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <div className="card" style={{ padding: '3.5rem', marginBottom: '2.5rem', textAlign: 'center' }}>
                        <h2 style={{ marginBottom: '3rem', fontSize: '1.8rem', lineHeight: 1.4, color: 'var(--text-main)' }}>
                            "Which of the following represents the <span style={{ textDecoration: 'underline', textUnderlineOffset: '8px', fontWeight: 800, color: 'var(--primary)' }}>slope-intercept</span> form of a linear equation?"
                        </h2>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <label className="btn btn-secondary"
                                style={{ justifyContent: 'center', padding: '1.8rem', cursor: 'pointer', borderRadius: '20px', fontSize: '1.2rem', fontFamily: 'monospace' }}>
                                <input type="radio" name="quiz" style={{ display: 'none' }} />
                                <span>Ax + By = C</span>
                            </label>
                            <label className="btn btn-secondary"
                                style={{ justifyContent: 'center', padding: '1.8rem', cursor: 'pointer', borderRadius: '20px', borderColor: 'var(--primary)', background: 'var(--primary-soft)', color: 'var(--primary)', fontSize: '1.2rem', fontFamily: 'monospace' }}>
                                <input type="radio" name="quiz" style={{ display: 'none' }} defaultChecked />
                                <span>y = mx + b</span>
                            </label>
                            <label className="btn btn-secondary"
                                style={{ justifyContent: 'center', padding: '1.8rem', cursor: 'pointer', borderRadius: '20px', fontSize: '1.2rem', fontFamily: 'monospace' }}>
                                <input type="radio" name="quiz" style={{ display: 'none' }} />
                                <span>(y - y1) = m(x - x1)</span>
                            </label>
                            <label className="btn btn-secondary"
                                style={{ justifyContent: 'center', padding: '1.8rem', cursor: 'pointer', borderRadius: '20px', fontSize: '1.2rem', fontFamily: 'monospace' }}>
                                <input type="radio" name="quiz" style={{ display: 'none' }} />
                                <span>y = a(x - h)² + k</span>
                            </label>
                        </div>
                    </div>

                    <div className="between">
                        <button className="btn btn-secondary" style={{ padding: '1rem 2.5rem' }}><i className="fa-solid fa-chevron-left"></i> Previous</button>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-ghost"
                                style={{ color: 'var(--accent)', borderColor: 'var(--accent)', fontWeight: 700 }}>
                                Use Insight (-50 XP) <i className="fa-solid fa-wand-magic-sparkles"></i>
                            </button>
                            <button className="btn btn-primary" style={{ padding: '1rem 3.5rem', fontSize: '1.1rem' }}>
                                Submit Answer <i className="fa-solid fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Quiz;
