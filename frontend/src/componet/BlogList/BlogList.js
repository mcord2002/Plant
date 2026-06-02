import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './BlogList.css';

function BlogList() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [optionsOpen, setOptionsOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        loadBlogs();
    }, []);

    useEffect(() => {
        if (searchTerm) {
            const filtered = blogs.filter(blog =>
                blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                blog.content.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredBlogs(filtered);
        } else {
            setFilteredBlogs(blogs);
        }
    }, [searchTerm, blogs]);

    const loadBlogs = async () => {
        try {
            const response = await axios.get('http://localhost:8080/blog/all');
            setBlogs(response.data);
            setFilteredBlogs(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading blogs:', error);
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const truncateContent = (content, maxLength = 150) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + '...';
    };

    if (loading) {
        return <div className="blog-loading">Loading blogs...</div>;
    }

    return (
        <div className="blog-list-container">
            {/* Navbar */}
            <nav className="blog-navbar">
                <div className="nav-brand">
                    <Link to="/">🌿 FLORANEST</Link>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/plants">Shop Plants</Link>
                    <Link to="/blogs" className="active">Gardening Blog</Link>
                    <Link to="/ai-diagnosis">Plant Care</Link>
                </div>
                <div className="nav-actions">
                    <Link to="/cart" className="cart-icon">🛒</Link>
                    <div className="nav-options">
                        <button className="btn-options" onClick={() => setOptionsOpen(!optionsOpen)}>
                            Options ▾
                        </button>
                        {optionsOpen && (
                            <div className="options-menu">
                                <Link to="/ai-chatbot" onClick={() => setOptionsOpen(false)}>AI Chatbot</Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="blog-hero">
                <h1>🌱 Gardening Blog & Tips</h1>
                <p>Expert advice, plant care guides, and gardening inspiration</p>
            </div>

            {/* Search Bar */}
            <div className="blog-search">
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="🔍 Search articles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Blog Grid */}
            <div className="blog-content">
                <div className="blog-stats">
                    <h2>📚 {filteredBlogs.length} Articles Found</h2>
                </div>

                {filteredBlogs.length === 0 ? (
                    <div className="no-blogs">
                        <div className="no-blogs-icon">📝</div>
                        <h2>No articles found</h2>
                        <p>Try a different search term</p>
                    </div>
                ) : (
                    <div className="blog-grid">
                        {filteredBlogs.map(blog => (
                            <div key={blog.id} className="blog-card" onClick={() => navigate(`/blog/${blog.id}`)}>
                                {blog.image && (
                                    <div className="blog-image">
                                        <img src={blog.image} alt={blog.title} />
                                    </div>
                                )}
                                <div className="blog-card-content">
                                    <div className="blog-meta">
                                        <span className="blog-date">📅 {formatDate(blog.createdDate)}</span>
                                        <span className="blog-author">✍️ {blog.author || 'Admin'}</span>
                                    </div>
                                    <h3 className="blog-title">{blog.title}</h3>
                                    <p className="blog-excerpt">{truncateContent(blog.content)}</p>
                                    <div className="blog-footer">
                                        <span className="read-more">Read More →</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            <footer className="blog-footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>🌿 FLORANEST</h3>
                        <p>Your trusted source for plants and gardening tips</p>
                    </div>
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <Link to="/">Home</Link>
                        <Link to="/plants">Shop</Link>
                        <Link to="/blogs">Blog</Link>
                    </div>
                    <div className="footer-section">
                        <h4>Support</h4>
                        <Link to="/contact">Contact Us</Link>
                        <Link to="/faq">FAQ</Link>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 FLORANEST. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default BlogList;
