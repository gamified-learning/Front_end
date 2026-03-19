import React from 'react';
import Sidebar from '../components/Sidebar';

function Rewards() {
    // Mock user data
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior",
        earned_badges: 18,
        total_badges: 124
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <main className="content-area">
                <header className="top-bar between">
                    <h2 style={{ fontSize: '2rem' }}>Unlocked <span className="gradient-text">Mastery</span></h2>
                    <div className="stat-chip"><i className="fa-solid fa-medal" style={{ color: 'var(--accent)' }}></i> {user.earned_badges} / {user.total_badges} Badges
                    </div>
                </header>

                <section style={{ marginBottom: '4rem' }}>
                    <h3 style={{ marginBottom: '2.5rem', color: 'var(--text-muted)', fontSize: '1.2rem' }}>My Badges</h3>
                    <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '2rem' }}>
                        {/* Unlocked */}
                        <div className="card badge-item unlocked" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
                            <div className="badge-icon" style={{ margin: '0 auto 1rem' }}><i className="fa-solid fa-fire"></i></div>
                            <h4 style={{ fontSize: '0.95rem' }}>7 Day Streak</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Bronze Tier</p>
                        </div>
                        <div className="card badge-item unlocked" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
                            <div className="badge-icon" style={{ margin: '0 auto 1rem' }}><i className="fa-solid fa-brain"></i></div>
                            <h4 style={{ fontSize: '0.95rem' }}>Logic Master</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Epic Tier</p>
                        </div>
                        <div className="card badge-item unlocked"
                            style={{ textAlign: 'center', padding: '2rem 1.5rem', borderColor: 'var(--primary)' }}>
                            <div className="badge-icon" style={{ margin: '0 auto 1rem' }}><i className="fa-solid fa-bolt"></i></div>
                            <h4 style={{ fontSize: '0.95rem' }}>Speed Learner</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Rare Tier</p>
                        </div>

                        {/* Locked */}
                        <div className="card badge-item" style={{ textAlign: 'center', padding: '2rem 1.5rem', opacity: 0.5 }}>
                            <div className="badge-icon" style={{ margin: '0 auto 1rem', background: 'var(--bg-main)' }}><i
                                className="fa-solid fa-crown" style={{ opacity: 0.2 }}></i></div>
                            <h4 style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Grandmaster</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Legendary</p>
                        </div>
                        <div className="card badge-item" style={{ textAlign: 'center', padding: '2rem 1.5rem', opacity: 0.5 }}>
                            <div className="badge-icon" style={{ margin: '0 auto 1rem', background: 'var(--bg-main)' }}><i
                                className="fa-solid fa-rocket" style={{ opacity: 0.2 }}></i></div>
                            <h4 style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>Finisher</h4>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Rare Tier</p>
                        </div>
                    </div>
                </section>

                <section>
                    <h3 style={{ marginBottom: '2.5rem', color: 'var(--text-muted)', fontSize: '1.2rem' }}>Physical Rewards</h3>
                    <div className="grid-2">
                        <div className="card between" style={{ padding: '1.5rem 2rem' }}>
                            <div style={{ display: 'flex', gap: '1.8rem', alignItems: 'center' }}>
                                <div className="avatar"
                                    style={{ width: '64px', height: '64px', background: 'var(--primary-soft)', color: 'var(--primary)', fontSize: '1.8rem', borderRadius: '16px' }}>
                                    <i className="fa-solid fa-certificate"></i>
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem' }}>Algebra Foundations</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Official Completion Certificate</p>
                                </div>
                            </div>
                            <span className="btn btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>Download PDF</span>
                        </div>
                        <div className="card between" style={{ padding: '1.5rem 2rem' }}>
                            <div style={{ display: 'flex', gap: '1.8rem', alignItems: 'center' }}>
                                <div className="avatar"
                                    style={{ width: '64px', height: '64px', background: 'var(--secondary-soft)', color: 'var(--secondary)', fontSize: '1.8rem', borderRadius: '16px' }}>
                                    <i className="fa-solid fa-shirt"></i>
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem' }}>Pro Explorer Skin</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Unlocked Avatar Clothing</p>
                                </div>
                            </div>
                            <span className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.85rem' }}>Equip Now</span>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Rewards;
