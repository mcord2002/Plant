import React from 'react';
import { Link } from 'react-router-dom';
import './ReviewsRatings.css';

const features = [
    'Customer ratings on plants',
    'Photo reviews',
    'Verified buyer badge',
    'AI moderation (optional)',
    'Review sorting (Latest, Top rated, Lowest rated)'
];

function ReviewsRatings() {
    return (
        <div className="rr-page">
            <nav className="rr-nav">
                <Link to="/" className="brand">🌿 FLORANEST</Link>
                <div className="links">
                    <Link to="/plants">Shop</Link>
                    <Link to="/user-module">Account</Link>
                </div>
            </nav>

            <header className="rr-hero">
                <p className="eyebrow">Review & Rating System</p>
                <h1>Collect trust-building reviews with photos and badges</h1>
                <p className="lede">Sort by latest or top rated, add verified badges, and keep things clean with optional AI moderation.</p>
            </header>

            <main className="rr-content">
                <section className="panel">
                    <h2>Feature set</h2>
                    <ul className="bullets">
                        {features.map((f, idx) => <li key={idx}>{f}</li>)}
                    </ul>
                </section>

                <section className="panel">
                    <h2>Sample review cards</h2>
                    <div className="cards">
                        <div className="card">
                            <div className="head">
                                <span className="rating">⭐ 4.8</span>
                                <span className="badge">Verified</span>
                            </div>
                            <p className="text">"Plant arrived healthy with new leaves. Packed well."</p>
                            <p className="meta">Photo review • Latest</p>
                        </div>
                        <div className="card">
                            <div className="head">
                                <span className="rating">⭐ 4.5</span>
                                <span className="badge">Verified</span>
                            </div>
                            <p className="text">"Thriving in low light, would buy again."</p>
                            <p className="meta">Top rated</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default ReviewsRatings;
