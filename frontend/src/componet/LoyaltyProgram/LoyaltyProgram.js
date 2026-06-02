import React from 'react';
import { Link } from 'react-router-dom';
import './LoyaltyProgram.css';

const tiers = [
    { name: 'Bronze', coins: '0 - 499', perks: ['Basic support', 'Earn coins on purchases'] },
    { name: 'Silver', coins: '500 - 1499', perks: ['+5% coin boost', 'Priority support'] },
    { name: 'Gold', coins: '1500 - 2999', perks: ['+10% coin boost', 'Birthday reward'] },
    { name: 'Platinum', coins: '3000+', perks: ['+15% coin boost', 'Referral bonuses', 'Exclusive drops'] }
];

const perks = [
    'Coins for each purchase',
    'Coin redemption for discounts',
    'Tier levels (Bronze → Silver → Gold → Platinum)',
    'Birthday rewards',
    'Referral bonus system'
];

function LoyaltyProgram() {
    return (
        <div className="lp-page">
            <nav className="lp-nav">
                <Link to="/" className="brand">🌿 FLORANEST</Link>
                <div className="links">
                    <Link to="/cart">Cart</Link>
                    <Link to="/user-module">Account</Link>
                </div>
            </nav>

            <header className="lp-hero">
                <p className="eyebrow">Loyalty Program (Advanced)</p>
                <h1>Coins, tiers, birthday rewards, referrals</h1>
                <p className="lede">Delight shoppers with gamified rewards and clear progression.</p>
            </header>

            <main className="lp-content">
                <section className="panel">
                    <h2>Tier ladder</h2>
                    <div className="tier-grid">
                        {tiers.map((t) => (
                            <div key={t.name} className="tier-card">
                                <h3>{t.name}</h3>
                                <p className="range">{t.coins} coins</p>
                                <ul>
                                    {t.perks.map((p, idx) => <li key={idx}>{p}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="panel">
                    <h2>Benefits</h2>
                    <ul className="bullets">
                        {perks.map((p, idx) => <li key={idx}>{p}</li>)}
                    </ul>
                </section>
            </main>
        </div>
    );
}

export default LoyaltyProgram;
