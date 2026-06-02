import React from 'react';
import { Link } from 'react-router-dom';
import './UserModule.css';

function UserModule() {
    const sections = [
        { title: 'Profile management', desc: 'Edit name, email, phone, avatar, preferences.' },
        { title: 'Saved plants (Wishlist)', desc: 'Bookmark favorites and get back-in-stock alerts.' },
        { title: 'Past orders', desc: 'View receipts, reorder items, download invoices.' },
        { title: 'Wallet balance', desc: 'Track credits and apply at checkout.' },
        { title: 'Address book', desc: 'Manage multiple shipping addresses.' }
    ];

    return (
        <div className="um-page">
            <nav className="um-nav">
                <Link to="/" className="brand">🌿 FLORANEST</Link>
                <div className="links">
                    <Link to="/cart">Cart</Link>
                    <Link to="/loyalty-program">Loyalty</Link>
                    <Link to="/reviews-ratings">Reviews</Link>
                </div>
            </nav>

            <header className="um-hero">
                <p className="eyebrow">User Account Module</p>
                <h1>Profiles, wishlist, orders, wallet, addresses</h1>
                <p className="lede">All essentials in one place so shoppers can manage their journey smoothly.</p>
            </header>

            <main className="um-content">
                <section className="um-panel">
                    <h2>Sub-sections</h2>
                    <div className="um-grid">
                        {sections.map((s, idx) => (
                            <div key={idx} className="um-card">
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                                <Link to="/login" className="cta">Go to account</Link>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default UserModule;
