import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './VirtualGarden.css';

const palette = [
    { name: 'Snake Plant', icon: '🪴', sunlight: 'Low-Med', spacing: '12"' },
    { name: 'Peace Lily', icon: '🤍', sunlight: 'Low', spacing: '10"' },
    { name: 'Aloe Vera', icon: '🌵', sunlight: 'High', spacing: '14"' },
    { name: 'Areca Palm', icon: '🌴', sunlight: 'Med', spacing: '24"' },
    { name: 'Pothos', icon: '🍃', sunlight: 'Med', spacing: '10" trailing' }
];

function VirtualGarden() {
    const [selected, setSelected] = useState(null);

    return (
        <div className="vg-page">
            <nav className="vg-nav">
                <div className="vg-left">
                    <Link to="/" className="brand">🌿 FLORANEST</Link>
                    <span className="pill">Virtual Garden Planner</span>
                </div>
                <div className="vg-links">
                    <Link to="/ai-chatbot">AI Chatbot</Link>
                    <Link to="/smart-recommendation">Smart Recommendations</Link>
                    <Link to="/weather-alerts">Weather Alerts</Link>
                </div>
                <Link to="/cart" className="cart">🛒</Link>
            </nav>

            <header className="vg-hero">
                <div>
                    <p className="eyebrow">Design your space</p>
                    <h1>Drag and drop plants into a virtual layout</h1>
                    <p className="lede">Pick pots, colors, and simulate growth over time. AI suggests spacing and sunlight placement automatically.</p>
                    <div className="hero-chips">
                        <span>Drag & drop grid</span>
                        <span>Pot size/style/color</span>
                        <span>Growth simulation</span>
                        <span>AI spacing & sunlight</span>
                    </div>
                </div>
            </header>

            <main className="vg-content">
                <section className="vg-panel">
                    <div className="panel-header">
                        <div>
                            <h2>Plant palette</h2>
                            <p>Select a plant, then click on the grid to place it.</p>
                        </div>
                        <div className="legend">Spacing + sunlight guidance</div>
                    </div>
                    <div className="palette">
                        {palette.map((item, idx) => (
                            <button
                                key={idx}
                                className={`palette-item ${selected === item.name ? 'active' : ''}`}
                                onClick={() => setSelected(item.name)}
                            >
                                <span className="icon">{item.icon}</span>
                                <div>
                                    <strong>{item.name}</strong>
                                    <p>{item.sunlight} • {item.spacing}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>

                <section className="vg-panel">
                    <div className="panel-header">
                        <div>
                            <h2>Garden canvas</h2>
                            <p>Click a tile to place the selected plant. Spacing AI hints appear on tiles.</p>
                        </div>
                        <div className="legend">Demo layout</div>
                    </div>
                    <div className="grid">
                        {Array.from({ length: 20 }).map((_, idx) => (
                            <div key={idx} className="grid-cell">
                                {selected ? <span className="cell-ghost">{selected.charAt(0)}</span> : <span className="cell-hint">AI</span>}
                            </div>
                        ))}
                    </div>
                    <div className="ai-hints">
                        <h4>AI Spacing & Sunlight Tips</h4>
                        <ul>
                            <li>Keep Snake Plant 12" apart; thrives in low/medium light corners.</li>
                            <li>Place Aloe in south-facing spots; avoid overwatering.</li>
                            <li>Peace Lily prefers shade; keep soil slightly moist.</li>
                            <li>Balance tall palms at the back; trailing plants near edges.</li>
                        </ul>
                    </div>
                </section>

                <section className="vg-panel">
                    <div className="panel-header">
                        <div>
                            <h2>Pot styles & simulation</h2>
                            <p>Pick size, style, and color; preview growth over seasons.</p>
                        </div>
                    </div>
                    <div className="pots">
                        <div className="pot-card">Small • Clay • Terracotta</div>
                        <div className="pot-card">Medium • Ceramic • White</div>
                        <div className="pot-card">Large • Fiberstone • Charcoal</div>
                    </div>
                    <div className="growth">
                        <h4>Growth simulation</h4>
                        <p>Month 1: Compact • Month 3: Filling pot • Month 6: Mature canopy. Adjust spacing to avoid crowding.</p>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default VirtualGarden;
