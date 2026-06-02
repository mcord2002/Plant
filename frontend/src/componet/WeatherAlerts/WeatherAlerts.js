import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './WeatherAlerts.css';

const sampleAlerts = [
    { type: 'Heat', text: 'Tomorrow is extremely hot — water plants more.', icon: '🔥', action: 'Deep water in the morning; move pots to shade.' },
    { type: 'Rain', text: "Heavy rain expected — don’t water outdoor plants.", icon: '🌧️', action: 'Skip watering; ensure pots have drainage.' },
    { type: 'Cold', text: 'Cold night ahead — bring tropicals indoors.', icon: '❄️', action: 'Move near windows, avoid draft.' }
];

function WeatherAlerts() {
    const [zip, setZip] = useState('');
    const [alerts] = useState(sampleAlerts);

    return (
        <div className="wa-page">
            <nav className="wa-nav">
                <Link to="/" className="brand">🌿 FLORANEST</Link>
                <div className="wa-links">
                    <Link to="/ai-chatbot">AI Chatbot</Link>
                    <Link to="/smart-recommendation">Smart Recommendations</Link>
                    <Link to="/virtual-garden">Virtual Garden</Link>
                </div>
                <Link to="/cart" className="cart">🛒</Link>
            </nav>

            <header className="wa-hero">
                <p className="eyebrow">Weather-based Smart Alerts</p>
                <h1>Stay ahead of heatwaves, rain, and cold snaps</h1>
                <p className="lede">Hook into weather APIs to auto-alert watering and movement. Example alerts below.</p>
                <div className="zip-row">
                    <input value={zip} onChange={(e) => setZip(e.target.value)} placeholder="Enter city or ZIP" />
                    <button>Get Alerts</button>
                </div>
            </header>

            <main className="wa-content">
                <section className="panel">
                    <h2>Live / Sample Alerts</h2>
                    <div className="alerts-grid">
                        {alerts.map((a, idx) => (
                            <div key={idx} className="alert-card">
                                <div className="alert-head">
                                    <span className="icon">{a.icon}</span>
                                    <strong>{a.type}</strong>
                                </div>
                                <p className="text">{a.text}</p>
                                <p className="action">Action: {a.action}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="panel">
                    <h2>What we check</h2>
                    <ul className="bullets">
                        <li>Temperature spikes and heat index</li>
                        <li>Rain forecast and soil saturation</li>
                        <li>Frost risk and cold drafts</li>
                        <li>Wind speeds for tall plants</li>
                    </ul>
                </section>
            </main>
        </div>
    );
}

export default WeatherAlerts;
