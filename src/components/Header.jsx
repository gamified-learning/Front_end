import React from 'react';

function Header() {
    return (
        <header className="top-bar between">
            <div className="search-box">
                <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--text-muted)' }}></i>
                <input type="text" placeholder="Find your next mission..." />
            </div>
            <div className="stats-bar">
                <div className="stat-chip">
                    <i className="fa-solid fa-fire" style={{ color: 'var(--secondary)' }}></i>
                    <span>12 Day Streak</span>
                </div>
                <div className="stat-chip">
                    <i className="fa-solid fa-star" style={{ color: 'var(--primary)' }}></i>
                    <span style={{ fontWeight: 700 }}>2,450 XP</span>
                </div>
                <div className="avatar"
                    style={{ width: '40px', height: '40px', cursor: 'pointer', border: '1px solid var(--border)', background: 'white' }}>
                    <i className="fa-solid fa-bell" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}></i>
                </div>
            </div>
        </header>
    );
}

export default Header;
