import React from 'react';
import Sidebar from '../components/Sidebar';

function Leaderboard() {
    // Mock user and leaderboard data
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior",
        xp: "2,450",
        level: 12
    };

    const topRankers = {
        rank1: { name: "Sarah Chen", initial: "SC", xp: "128,450" },
        rank2: { name: "Marcus J.", initial: "MJ", xp: "94,200" },
        rank3: { name: "Emma Wong", initial: "EW", xp: "82,150" }
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <main className="content-area">
                <header className="top-bar between">
                    <h2 className="gradient-text" style={{ fontSize: '2rem' }}>Global Hall of Fame</h2>
                    <div className="stats-bar">
                        <div className="stat-chip"><i className="fa-solid fa-users" style={{ color: 'var(--primary)' }}></i> 15,240 Total Players</div>
                    </div>
                </header>

                <div className="grid-3" style={{ marginBottom: '4rem', alignItems: 'flex-end' }}>
                    {/* Rank 2 */}
                    <div className="card"
                        style={{ textAlign: 'center', height: '320px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--bg-main)', border: 'none' }}>
                        <div className="avatar"
                            style={{ width: '80px', height: '80px', margin: '0 auto 1.5rem', fontSize: '2rem', background: 'white', border: '4px solid var(--border)' }}>
                            {topRankers.rank2.initial}
                        </div>
                        <h4>{topRankers.rank2.name}</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 600 }}>#2 • {topRankers.rank2.xp} XP</p>
                    </div>
                    {/* Rank 1 */}
                    <div className="card"
                        style={{ textAlign: 'center', height: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', border: '2px solid var(--accent)', background: 'var(--accent-soft)' }}>
                        <i className="fa-solid fa-crown"
                            style={{ color: 'var(--accent)', fontSize: '2.5rem', marginBottom: '1.5rem' }}></i>
                        <div className="avatar"
                            style={{ width: '100px', height: '100px', margin: '0 auto 1.5rem', fontSize: '2.5rem', background: 'white', border: '4px solid var(--accent)' }}>
                            {topRankers.rank1.initial}
                        </div>
                        <h4 style={{ fontSize: '1.25rem' }}>{topRankers.rank1.name}</h4>
                        <p style={{ color: 'var(--accent)', fontWeight: 800, fontSize: '1.1rem' }}>Winner • {topRankers.rank1.xp} XP</p>
                    </div>
                    {/* Rank 3 */}
                    <div className="card"
                        style={{ textAlign: 'center', height: '280px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--bg-main)', border: 'none' }}>
                        <div className="avatar"
                            style={{ width: '70px', height: '70px', margin: '0 auto 1.5rem', fontSize: '1.8rem', background: 'white', border: '4px solid #d1a684' }}>
                            {topRankers.rank3.initial}
                        </div>
                        <h4>{topRankers.rank3.name}</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600 }}>#3 • {topRankers.rank3.xp} XP</p>
                    </div>
                </div>

                <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                    <table className="list-table">
                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Explorer Name</th>
                                <th>Badges Unlocked</th>
                                <th>Total XP</th>
                                <th>Current Level</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ fontWeight: 800, color: 'var(--primary)' }}>#4</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div className="avatar"
                                            style={{ width: '36px', height: '36px', fontSize: '0.85rem', background: 'var(--secondary-soft)', color: 'var(--secondary)' }}>
                                            D</div>
                                        <span style={{ fontWeight: 600 }}>David Miller</span>
                                    </div>
                                </td>
                                <td><span style={{ color: 'var(--accent)', fontWeight: 700 }}><i className="fa-solid fa-medal"></i> 42</span></td>
                                <td style={{ fontWeight: 700 }}>64,120</td>
                                <td><span
                                    style={{ background: 'var(--primary-soft)', color: 'var(--primary)', padding: '5px 12px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700 }}>Level
                                    45</span></td>
                            </tr>
                            <tr style={{ background: 'var(--primary-soft)' }}>
                                <td style={{ fontWeight: 800, color: 'var(--primary)' }}>#424</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div className="avatar"
                                            style={{ width: '36px', height: '36px', fontSize: '0.85rem', background: 'white', border: '1px solid var(--primary)' }}>
                                            {user.initials}</div>
                                        <span style={{ fontWeight: 800, color: 'var(--primary)' }}>{user.name} (You)</span>
                                    </div>
                                </td>
                                <td><span style={{ color: 'var(--accent)', fontWeight: 700 }}><i className="fa-solid fa-medal"></i> 18</span></td>
                                <td style={{ fontWeight: 800, color: 'var(--primary)' }}>{user.xp}</td>
                                <td><span
                                    style={{ background: 'var(--primary)', color: 'white', padding: '5px 12px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700 }}>Level {user.level}</span></td>
                            </tr>
                            <tr>
                                <td style={{ fontWeight: 800, color: 'var(--text-muted)' }}>#425</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div className="avatar"
                                            style={{ width: '36px', height: '36px', fontSize: '0.85rem', background: 'var(--success-soft)', color: 'var(--success)' }}>
                                            EK</div>
                                        <span style={{ fontWeight: 600 }}>Elena Kostic</span>
                                    </div>
                                </td>
                                <td><span style={{ color: 'var(--accent)', fontWeight: 700 }}><i className="fa-solid fa-medal"></i> 14</span></td>
                                <td style={{ fontWeight: 700 }}>14,100</td>
                                <td><span
                                    style={{ background: 'var(--primary-soft)', color: 'var(--primary)', padding: '5px 12px', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 700 }}>Level
                                    14</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

export default Leaderboard;
