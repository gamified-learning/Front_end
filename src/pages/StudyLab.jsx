import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

function StudyLab() {
    // Mock user data
    const user = {
        name: "Alex",
        initials: "AL",
        rank: "Warrior",
        credits: 1250
    };

    const [messages, setMessages] = useState([
        { id: 1, type: 'ai', text: `👋 Hello ${user.name}! I've analyzed your Algebra notes. Would you like a **summary** of the principal concepts or a **knowledge quiz**?` },
        { id: 2, type: 'user', text: "Can you give me a summary of Slope-Intercept Form?" },
        {
            id: 3, type: 'ai', isComplex: true, content: (
                <>
                    Certainly! Here is a summary of the topic based on your notes:
                    <div className="summary-card" style={{ marginTop: '0.8rem' }}>
                        <h4 style={{ color: 'var(--secondary)', marginBottom: '0.5rem' }}><i className="fa-solid fa-bolt"></i> Quick Summary</h4>
                        <p style={{ fontSize: '0.9rem', marginBottom: '0.8rem' }}>The Slope-Intercept Form is defined as **y = mx + b**.</p>
                        <ul className="nav-menu" style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <li>• **m** represents the slope (steepness).</li>
                            <li>• **b** represents the y-intercept (starting point).</li>
                            <li>• It is the most common way to represent linear functions.</li>
                        </ul>
                    </div>
                </>
            )
        },
        { id: 4, type: 'user', text: "How do I find 'b' if I have a point and 'm'?" }
    ]);
    const [inputValue, setInputValue] = useState('');
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newUserMessage = { id: Date.now(), type: 'user', text: inputValue };
        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');

        // Simulate AI Response
        setTimeout(() => {
            const tempId = Date.now() + 1;
            setMessages(prev => [...prev, { id: tempId, type: 'ai', text: 'Searching your notes... 🔍', isTemp: true }]);

            setTimeout(() => {
                setMessages(prev => prev.map(msg => {
                    if (msg.id === tempId) {
                        return {
                            id: tempId,
                            type: 'ai',
                            text: `Based on your Algebra notes, "${newUserMessage.text}" is an excellent question! I've found relevant sections regarding linear equations and functions. Would you like me to explain this specifically or provide an example? 💡`
                        };
                    }
                    return msg;
                }));
            }, 1000);
        }, 500);
    };

    return (
        <div className="main-wrapper">
            <Sidebar name={user.name} rank={user.rank} initials={user.initials} />

            <main className="content-area">
                <header className="top-bar between">
                    <h2 style={{ fontSize: '2rem' }}>Research <span className="gradient-text">Study Lab</span></h2>
                    <div className="stats-bar">
                        <div className="stat-chip"><i className="fa-solid fa-brain" style={{ color: 'var(--primary)' }}></i> AI Credits: {user.credits}</div>
                    </div>
                </header>

                <div className="grid-2" style={{ gridTemplateColumns: '1fr 1.2fr', gap: '3rem', alignItems: 'start' }}>
                    {/* Left Column: Upload & Resource Library */}
                    <section>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.3rem' }}>Upload Knowledge Base</h3>
                        <div className="upload-zone">
                            <i className="fa-solid fa-cloud-arrow-up"
                                style={{ fontSize: '3.5rem', color: 'var(--primary)', marginBottom: '1.5rem', display: 'block' }}></i>
                            <h4 style={{ marginBottom: '0.5rem' }}>Drop your notes here</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Supports PDF, Images, and Text Files (Max 20MB)</p>
                            <button className="btn btn-secondary" style={{ marginTop: '2rem', padding: '0.8rem 1.5rem' }}>Browse Files</button>
                        </div>

                        <h3 style={{ margin: '3rem 0 1.5rem', fontSize: '1.3rem' }}>My Uploaded Resources</h3>
                        <div className="card" style={{ padding: '1rem' }}>
                            <div className="stat-box" style={{ margin: 0, background: 'var(--bg-main)', border: '1px solid var(--border)' }}>
                                <div className="avatar" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}><i
                                    className="fa-solid fa-file-pdf"></i></div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: '0.95rem' }}>Algebra_Lecture_Notes.pdf</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Uploaded 2 days ago</p>
                                </div>
                                <i className="fa-solid fa-ellipsis-vertical" style={{ color: 'var(--text-muted)', cursor: 'pointer' }}></i>
                            </div>
                            <div className="stat-box"
                                style={{ margin: '1rem 0 0', background: 'var(--bg-main)', border: '1px solid var(--border)' }}>
                                <div className="avatar" style={{ background: 'var(--secondary-soft)', color: 'var(--secondary)' }}><i
                                    className="fa-solid fa-image"></i></div>
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: '0.95rem' }}>Graph_Linear_Function.jpg</h4>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Uploaded yesterday</p>
                                </div>
                                <i className="fa-solid fa-ellipsis-vertical" style={{ color: 'var(--text-muted)', cursor: 'pointer' }}></i>
                            </div>
                        </div>
                    </section>

                    {/* Right Column: AI Assistant & Summaries */}
                    <section>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.3rem' }}>AI Study Assistant</h3>
                        <div className="card" style={{ padding: '1.5rem' }}>
                            <div className="chat-container">
                                {messages.map(msg => (
                                    <div key={msg.id} className={`message ${msg.type}`}>
                                        {msg.isComplex ? msg.content : msg.text}
                                    </div>
                                ))}
                                <div ref={chatEndRef} />
                            </div>

                            <div className="chat-input-area">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask anything about your notes..."
                                />
                                <button onClick={handleSend} className="btn btn-primary"
                                    style={{ padding: 0, width: '50px', height: '50px', justifyContent: 'center' }}>
                                    <i className="fa-solid fa-paper-plane" style={{ margin: 0 }}></i>
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}

export default StudyLab;
