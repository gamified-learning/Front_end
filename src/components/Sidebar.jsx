import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar({ name, rank, initials }) {
    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <aside className="sidebar">
            <Link to="/" className="logo">
                <i className="fa-solid fa-gamepad"></i>
                <span>LEARNPLAY</span>
            </Link>
            <nav className="nav-menu">
                <Link to="/dashboard" className={`nav-item ${currentPath === '/dashboard' ? 'active' : ''}`}>
                    <i className="fa-solid fa-house"></i>
                    <span>Dashboard</span>
                </Link>
                <Link to="/courses" className={`nav-item ${currentPath === '/courses' ? 'active' : ''}`}>
                    <i className="fa-solid fa-book-open"></i>
                    <span>My Missions</span>
                </Link>
                <Link to="/study-lab" className={`nav-item ${currentPath === '/study-lab' ? 'active' : ''}`}>
                    <i className="fa-solid fa-microscope"></i>
                    <span>Study Lab</span>
                </Link>
                <Link to="/leaderboard" className={`nav-item ${currentPath === '/leaderboard' ? 'active' : ''}`}>
                    <i className="fa-solid fa-ranking-star"></i>
                    <span>Leaderboard</span>
                </Link>
                <Link to="/rewards" className={`nav-item ${currentPath === '/rewards' ? 'active' : ''}`}>
                    <i className="fa-solid fa-medal"></i>
                    <span>Achievements</span>
                </Link>
                <Link to="/profile" className={`nav-item ${currentPath === '/profile' ? 'active' : ''}`}>
                    <i className="fa-solid fa-user-gear"></i>
                    <span>My Profile</span>
                </Link>
                <div style={{ height: '1px', background: 'var(--border)', margin: '1.5rem 0' }}></div>
                <Link to="/teacher" className={`nav-item ${currentPath === '/teacher' ? 'active' : ''}`}>
                    <i className="fa-solid fa-chalkboard-user"></i>
                    <span>Teacher Hub</span>
                </Link>
            </nav>

            <div className="user-preview">
                <div className="avatar">
                    {initials || 'JD'}
                </div>
                <div className="u-info">
                    <p className="u-name" style={{ fontWeight: 700, fontSize: '0.9rem' }}>{name || 'Student Name'}</p>
                    <p className="u-name" style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{rank || 'Novice'}</p>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
