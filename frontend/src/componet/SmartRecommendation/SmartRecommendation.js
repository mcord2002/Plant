import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './SmartRecommendation.css';

const plantCatalog = [
    { name: 'Snake Plant', sunlight: 'low', climate: 'hot-dry', skill: 'beginner', size: 'compact', reason: 'Tolerates heat, dry air, and low light', care: 'Water every 2-3 weeks; bright-indirect to low light', tags: ['Low light', 'Drought tolerant', 'Air purifier'], icon: '🪴' },
    { name: 'Aloe Vera', sunlight: 'high', climate: 'hot-dry', skill: 'beginner', size: 'compact', reason: 'Loves sun and handles dry indoor air', care: 'Full sun 4-6h; let soil fully dry between waterings', tags: ['Sun lover', 'Low water'], icon: '🌵' },
    { name: 'Jade Plant', sunlight: 'high', climate: 'hot-dry', skill: 'beginner', size: 'medium', reason: 'Stores water; thrives in warm, bright spots', care: 'Bright light; water when soil is fully dry', tags: ['Succulent', 'Beginner friendly'], icon: '🧊' },
    { name: 'ZZ Plant', sunlight: 'low', climate: 'temperate', skill: 'beginner', size: 'compact', reason: 'Almost impossible to kill; great for low light', care: 'Water when fully dry; avoid overwatering', tags: ['Low light', 'Drought tolerant'], icon: '🌿' },
    { name: 'Peace Lily', sunlight: 'low', climate: 'humid', skill: 'beginner', size: 'medium', reason: 'Thrives in shade and medium humidity', care: 'Keep soil lightly moist; avoid soggy roots', tags: ['Low light', 'Blooms indoors'], icon: '🤍' },
    { name: 'Pothos', sunlight: 'medium', climate: 'temperate', skill: 'beginner', size: 'trailing', reason: 'Forgiving vine for most rooms', care: 'Bright-indirect; water when top inch is dry', tags: ['Beginner', 'Trailing'], icon: '🍃' },
    { name: 'Spider Plant', sunlight: 'medium', climate: 'temperate', skill: 'beginner', size: 'compact', reason: 'Tough and adaptable with fun pups', care: 'Bright-indirect; keep slightly moist', tags: ['Beginner', 'Airy'], icon: '🕸️' },
    { name: 'Areca Palm', sunlight: 'medium', climate: 'humid', skill: 'intermediate', size: 'large', reason: 'Loves humidity; good for bright rooms', care: 'Filtered light; water when top inch is dry', tags: ['Humid', 'Statement plant'], icon: '🌴' },
    { name: 'Rubber Plant', sunlight: 'high', climate: 'humid', skill: 'intermediate', size: 'medium', reason: 'Thrives in bright light with moderate care', care: 'Bright light; water when top 1-2" are dry', tags: ['Bright light', 'Glossy leaves'], icon: '🌳' },
    { name: 'Boston Fern', sunlight: 'low', climate: 'humid', skill: 'intermediate', size: 'medium', reason: 'Prefers shade and consistent humidity', care: 'Keep soil lightly moist; mist if dry air', tags: ['Humidity', 'Shady'], icon: '🌿' },
    { name: 'Calathea', sunlight: 'low', climate: 'humid', skill: 'intermediate', size: 'medium', reason: 'Low light okay, but needs humidity', care: 'No harsh sun; distilled water; moist not soggy', tags: ['Humidity', 'Patterned leaves'], icon: '🌀' },
    { name: 'Herb Trio (Basil/Mint/Parsley)', sunlight: 'high', climate: 'temperate', skill: 'beginner', size: 'compact', reason: 'Great for kitchens with sun', care: '4-6h sun; keep evenly moist', tags: ['Edible', 'Sunny'], icon: '🌿' },
];

const skillRank = { beginner: 1, intermediate: 2, advanced: 3 };

function SmartRecommendation() {
    const [form, setForm] = useState({
        location: '',
        climate: 'hot-dry',
        sunlight: 'medium',
        homeSize: 'apartment',
        experience: 'beginner'
    });
    const [results, setResults] = useState([]);
    const [summary, setSummary] = useState('');

    useEffect(() => {
        handleRecommend();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const updateForm = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const applyPreset = (preset) => {
        setForm(preset);
        setTimeout(handleRecommend, 0);
    };

    const scorePlant = (plant) => {
        let score = 0;
        const locationText = form.location.toLowerCase();

        if (plant.sunlight === form.sunlight) score += 3;
        if (form.sunlight === 'medium' && (plant.sunlight === 'low' || plant.sunlight === 'high')) score += 1;

        if (plant.climate === form.climate) score += 2;
        if (form.climate === 'hot-dry' && locationText.includes('hot')) score += 1;
        if (form.climate === 'humid' && locationText.includes('coast')) score += 1;

        if (plant.size === 'compact' && form.homeSize === 'apartment') score += 1;
        if (plant.size === 'large' && form.homeSize === 'outdoor') score += 1;

        const userSkill = skillRank[form.experience] || 1;
        const plantSkill = skillRank[plant.skill] || 1;
        if (plantSkill <= userSkill) score += 1; else score -= 1;

        return score;
    };

    const handleRecommend = () => {
        const ranked = plantCatalog
            .map(plant => ({ ...plant, score: scorePlant(plant) }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 6);

        setResults(ranked);
        const summaryText = `Profile: ${form.climate.replace('-', ' ')} | Sunlight: ${form.sunlight} | Home: ${form.homeSize} | Experience: ${form.experience}`;
        setSummary(summaryText);
    };

    const presets = [
        {
            label: 'Hot & dry apartment',
            values: { location: 'Phoenix', climate: 'hot-dry', sunlight: 'medium', homeSize: 'apartment', experience: 'beginner' }
        },
        {
            label: 'Low sunlight room',
            values: { location: 'Seattle', climate: 'temperate', sunlight: 'low', homeSize: 'apartment', experience: 'beginner' }
        },
        {
            label: 'Humid balcony',
            values: { location: 'Miami', climate: 'humid', sunlight: 'high', homeSize: 'outdoor', experience: 'intermediate' }
        }
    ];

    const exampleOutputs = [
        'Your area is hot & dry → Recommended: Snake Plant, Aloe Vera, Jade',
        'Low sunlight room → ZZ Plant, Peace Lily, Calathea',
        'Bright humid balcony → Areca Palm, Rubber Plant, Pothos'
    ];

    return (
        <div className="smart-page">
            <nav className="smart-nav">
                <div className="nav-left">
                    <Link to="/" className="brand">🌿 FLORANEST</Link>
                    <span className="pill">AI</span>
                </div>
                <div className="nav-links">
                    <Link to="/plants">Shop</Link>
                    <Link to="/blogs">Blog</Link>
                    <Link to="/ai-diagnosis">AI Diagnosis</Link>
                    <Link to="/ai-chatbot">AI Chatbot</Link>
                    <Link to="/smart-recommendation" className="active">Smart Recommendation</Link>
                </div>
                <div className="nav-actions">
                    <Link to="/cart" className="cart">🛒</Link>
                    <Link to="/ai-chatbot" className="ghost">Need help?</Link>
                </div>
            </nav>

            <header className="smart-hero">
                <div>
                    <p className="eyebrow">Smart Plant Recommendation Engine (AI)</p>
                    <h1>Right plants for your space, backed by climate and sunlight</h1>
                    <p className="lede">We factor in your location, climate, home size, sunlight availability, and experience level to propose plants you can actually keep thriving.</p>
                    <div className="examples">
                        {exampleOutputs.map((text, idx) => (
                            <span key={idx} className="example-chip">{text}</span>
                        ))}
                    </div>
                </div>
            </header>

            <main className="smart-content">
                <section className="panel">
                    <div className="panel-header">
                        <div>
                            <h2>Tell us about your space</h2>
                            <p>We will adapt recommendations to heat, humidity, light, and your experience.</p>
                        </div>
                        <button className="primary" onClick={handleRecommend}>Get AI Recommendations</button>
                    </div>

                    <div className="form-grid">
                        <label>
                            Location / City
                            <input
                                type="text"
                                value={form.location}
                                onChange={(e) => updateForm('location', e.target.value)}
                                placeholder="e.g., Phoenix, Seattle, Miami"
                            />
                        </label>
                        <label>
                            Climate
                            <select value={form.climate} onChange={(e) => updateForm('climate', e.target.value)}>
                                <option value="hot-dry">Hot & Dry</option>
                                <option value="humid">Humid</option>
                                <option value="temperate">Mild / Temperate</option>
                            </select>
                        </label>
                        <label>
                            Sunlight Availability
                            <select value={form.sunlight} onChange={(e) => updateForm('sunlight', e.target.value)}>
                                <option value="low">Low (few windows)</option>
                                <option value="medium">Medium (bright-indirect)</option>
                                <option value="high">High (4-6h direct)</option>
                            </select>
                        </label>
                        <label>
                            Home Size
                            <select value={form.homeSize} onChange={(e) => updateForm('homeSize', e.target.value)}>
                                <option value="apartment">Apartment / Compact</option>
                                <option value="medium">Medium Room</option>
                                <option value="outdoor">Balcony / Outdoor</option>
                            </select>
                        </label>
                        <label>
                            Experience Level
                            <select value={form.experience} onChange={(e) => updateForm('experience', e.target.value)}>
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">Intermediate</option>
                                <option value="advanced">Advanced</option>
                            </select>
                        </label>
                    </div>

                    <div className="presets">
                        {presets.map((preset, idx) => (
                            <button key={idx} className="preset" onClick={() => applyPreset(preset.values)}>
                                {preset.label}
                            </button>
                        ))}
                    </div>
                </section>

                <section className="panel">
                    <div className="panel-header">
                        <div>
                            <h2>Recommendations</h2>
                            <p>{summary}</p>
                        </div>
                        <div className="legend">
                            <span>Factors: climate • sunlight • home size • experience</span>
                        </div>
                    </div>

                    <div className="cards">
                        {results.map((plant, idx) => (
                            <div key={plant.name + idx} className="card">
                                <div className="card-top">
                                    <span className="icon">{plant.icon}</span>
                                    <div>
                                        <h3>{plant.name}</h3>
                                        <p className="reason">{plant.reason}</p>
                                    </div>
                                </div>
                                <p className="care">Care: {plant.care}</p>
                                <div className="tags">
                                    <span className="tag">Sunlight: {plant.sunlight}</span>
                                    <span className="tag">Climate: {plant.climate}</span>
                                    <span className="tag">Skill: {plant.skill}</span>
                                </div>
                                <div className="chips">
                                    {plant.tags.map(tag => (
                                        <span key={tag} className="chip">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default SmartRecommendation;
