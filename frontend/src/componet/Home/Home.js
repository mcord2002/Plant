import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

function Home() {
    const [plants, setPlants] = useState([]);
    const [categories, setCategories] = useState([]);
    const [blogs, setBlogs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [optionsOpen, setOptionsOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        loadPlants();
        loadCategories();
        loadBlogs();
    }, []);

    const loadPlants = async () => {
        try {
            const result = await axios.get('http://localhost:8080/plant/approved');
            setPlants(result.data.slice(0, 6)); // Show first 6 plants
        } catch (error) {
            console.error('Error loading plants:', error);
        }
    };

    const loadCategories = async () => {
        try {
            const result = await axios.get('http://localhost:8080/category/all');
            setCategories(result.data.slice(0, 3));
        } catch (error) {
            console.error('Error loading categories:', error);
        }
    };

    const loadBlogs = async () => {
        try {
            const result = await axios.get('http://localhost:8080/blog/all');
            setBlogs(result.data.slice(0, 2));
        } catch (error) {
            console.error('Error loading blogs:', error);
        }
    };

    const handleSearch = () => {
        if (searchTerm.trim()) {
            navigate(`/plants/search/${searchTerm}`);
        }
    };

    return (
        <div className="home-container">
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="nav-brand">
                    <span className="logo-icon">🌿</span>
                    <span className="logo-text">FLORANEST</span>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/plants">Shop Plants</Link>
                    <Link to="/gardening-hub">Gardening Hub</Link>
                    <Link to="/videos">Videos</Link>
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search plants..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                        <button onClick={handleSearch}>🔍</button>
                    </div>
                </div>
                <div className="nav-actions">
                    <Link to="/cart" className="cart-icon">🛒</Link>
                    <div className="nav-options">
                        <button className="btn-options" onClick={() => setOptionsOpen(!optionsOpen)}>
                           AI Options ▾
                        </button>
                        {optionsOpen && (
                            <div className="options-menu">
                                <Link to="/ai-chatbot" onClick={() => setOptionsOpen(false)}>AI Chatbot</Link>
                                <Link
                                    to="/smart-recommendation"
                                    className="options-button"
                                    onClick={() => setOptionsOpen(false)}
                                >
                                    Smart Plant Recommendation (AI)
                                    
                                </Link>
                                <Link
                                    to="/virtual-garden"
                                    className="options-button"
                                    onClick={() => setOptionsOpen(false)}
                                >
                                    Virtual Garden Planner
                                    
                                </Link>
                                <Link
                                    to="/weather-alerts"
                                    className="options-button"
                                    onClick={() => setOptionsOpen(false)}
                                >
                                    Weather-based Smart Alerts
                                   
                                </Link>
                                <Link
                                    to="/user-module"
                                    className="options-button"
                                    onClick={() => setOptionsOpen(false)}
                                >
                                    User Account Module
                                    
                                </Link>
                                <Link
                                    to="/loyalty-program"
                                    className="options-button"
                                    onClick={() => setOptionsOpen(false)}
                                >
                                    Loyalty Program
                                    
                                </Link>
                                <Link
                                    to="/reviews-ratings"
                                    className="options-button"
                                    onClick={() => setOptionsOpen(false)}
                                >
                                    Review & Rating System
                                 
                                </Link>
                            </div>
                        )}
                    </div>
                    <Link to="/admin-login" className="btn-admin">👨‍💼 Admin</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">FLORANEST</h1>
                    <p className="hero-subtitle">Nurture Your Green Space</p>
                    <div className="hero-buttons">
                        <Link to="/plants" className="btn-hero">🛒 Shop Plants</Link>
                        <Link to="/ai-diagnosis" className="btn-hero">🔍 AI Plant Diagnosis</Link>
                        <Link to="/blogs" className="btn-hero">📚 Gardening Blog</Link>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="categories-section">
                <h2 className="section-title">Featured Categories</h2>
                <div className="categories-grid">
                    {categories.map((category) => (
                        <div key={category.id} className="category-card">
                            <div className="category-image">
                                <img src={category.image || '/placeholder-plant.jpg'} alt={category.name} />
                            </div>
                            <h3>{category.name}</h3>
                            <p>{category.description}</p>
                            <Link to={`/plants/category/${category.name}`} className="btn-view">View All</Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Plants */}
            <section className="plants-section">
                <h2 className="section-title">Featured Plants</h2>
                <div className="plants-grid">
                    {plants.map((plant) => (
                        <div key={plant.id} className="plant-card">
                            <div className="plant-image">
                                <img src={plant.image || '/placeholder-plant.jpg'} alt={plant.name} />
                                <span className="plant-badge">{plant.category}</span>
                            </div>
                            <div className="plant-info">
                                <h3>{plant.name}</h3>
                                <p className="plant-scientific">{plant.scientificName}</p>
                                <div className="plant-rating">
                                    <span>⭐ {plant.averageRating || 0}</span>
                                    <span>({plant.totalReviews || 0} reviews)</span>
                                </div>
                                <div className="plant-details">
                                    <span>☀️ {plant.sunlightNeeds}</span>
                                    <span>💧 {plant.wateringNeeds}</span>
                                </div>
                                <div className="plant-price-section">
                                    <span className="plant-price">${plant.price}</span>
                                    <Link to={`/plant/${plant.id}`} className="btn-view-detail">View Details</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="section-footer">
                    <Link to="/plants" className="btn-view-all">View All Plants →</Link>
                </div>
            </section>

            {/* AI Plant Doctor Hub */}
            <section className="ai-doctor-section">
                <h2 className="section-title">AI Plant Doctor Hub</h2>
                <div className="ai-doctor-grid">
                    <div className="ai-card">
                        <div className="ai-icon">📤</div>
                        <h3>Upload Leaf Image</h3>
                        <p>Take a photo of your plant's leaves</p>
                        <Link to="/ai-diagnosis" className="btn-upload">Upload Now</Link>
                    </div>
                    <div className="ai-card">
                        <h3>5 Watering Myths Debunked</h3>
                        <p>Learn the truth about plant watering</p>
                        <Link to="/blog/1" className="btn-read">Read More</Link>
                    </div>
                    <div className="ai-card">
                        <h3>Repotting Made Easy</h3>
                        <p>Step-by-step guide to repotting</p>
                        <Link to="/blog/2" className="btn-read">Watch Video</Link>
                    </div>
                </div>
            </section>

            {/* Gardening Tips & Blogs */}
            <section className="blogs-section">
                <h2 className="section-title">Gardening Tips & Guides</h2>
                <div className="blogs-grid">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="blog-card">
                            <div className="blog-image">
                                <img src={blog.image || '/placeholder-blog.jpg'} alt={blog.title} />
                                <span className="blog-category">{blog.category}</span>
                            </div>
                            <div className="blog-content">
                                <h3>{blog.title}</h3>
                                <p>{blog.content.substring(0, 150)}...</p>
                                <div className="blog-meta">
                                    <span>👤 {blog.author}</span>
                                    <span>👁️ {blog.views}</span>
                                    <span>❤️ {blog.likes}</span>
                                </div>
                                <Link to={`/blog/${blog.id}`} className="btn-read-more">Read More →</Link>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="section-footer">
                    <Link to="/blogs" className="btn-view-all">View All Articles →</Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="feature-box">
                    <span className="feature-icon">🚚</span>
                    <h3>Free Delivery</h3>
                    <p>On orders over $50</p>
                </div>
                <div className="feature-box">
                    <span className="feature-icon">🎁</span>
                    <h3>Loyalty Rewards</h3>
                    <p>Earn coins on every purchase</p>
                </div>
                <div className="feature-box">
                    <span className="feature-icon">🔬</span>
                    <h3>AI Diagnosis</h3>
                    <p>Free plant disease detection</p>
                </div>
                <div className="feature-box">
                    <span className="feature-icon">💬</span>
                    <h3>Expert Support</h3>
                    <p>24/7 gardening assistance</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>🌿 FLORANEST</h3>
                        <p>My Account</p>
                        <p>Order Tracking</p>
                        <p>Seller Portal</p>
                        <p>Admin Login</p>
                    </div>
                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <Link to="/plants">Shop Plants</Link>
                        <Link to="/ai-diagnosis">AI Diagnosis</Link>
                        <Link to="/blogs">Gardening Tips</Link>
                        <Link to="/loyalty">Loyalty Program</Link>
                    </div>
                    <div className="footer-section">
                        <h3>Customer Service</h3>
                        <p>Contact Us</p>
                        <p>FAQs</p>
                        <p>Returns Policy</p>
                        <p>Privacy Policy</p>
                    </div>
                    <div className="footer-section">
                        <h3>Follow Us</h3>
                        <p>Facebook | Instagram</p>
                        <p>Twitter | YouTube</p>
                        <p>📧 info@floranest.com</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 FLORANEST - All Rights Reserved</p>
                </div>
            </footer>
        </div>
    );
}

export default Home
