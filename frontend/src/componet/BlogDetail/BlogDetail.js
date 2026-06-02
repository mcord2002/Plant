import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './BlogDetail.css';

function BlogDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [relatedBlogs, setRelatedBlogs] = useState([]);
    const [optionsOpen, setOptionsOpen] = useState(false);

    useEffect(() => {
        loadBlogDetail();
    }, [id]);

    const loadBlogDetail = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/blog/${id}`);
            setBlog(response.data);
            
            // Load related blogs
            const allBlogs = await axios.get('http://localhost:8080/blog/all');
            const related = allBlogs.data
                .filter(b => b.id !== parseInt(id))
                .slice(0, 3);
            setRelatedBlogs(related);
            
            setLoading(false);
        } catch (error) {
            console.error('Error loading blog:', error);
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    if (loading) {
        return <div className="blog-detail-loading">Loading article...</div>;
    }

    if (!blog) {
        return (
            <div className="blog-not-found">
                <h2>Article not found</h2>
                <Link to="/blogs" className="btn-back">← Back to Blog</Link>
            </div>
        );
    }

    return (
        <div className="blog-detail-container">
            {/* Navbar */}
            <nav className="blog-navbar">
                <div className="nav-brand">
                    <Link to="/">🌿 FLORANEST</Link>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/plants">Shop Plants</Link>
                    <Link to="/blogs">Gardening Blog</Link>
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

            {/* Back Button */}
            <div className="blog-detail-breadcrumb">
                <Link to="/blogs">← Back to all articles</Link>
            </div>

            {/* Blog Content */}
            <article className="blog-detail-content">
                <div className="blog-detail-header">
                    <h1>{blog.title}</h1>
                    <div className="blog-detail-meta">
                        <span className="meta-item">📅 {formatDate(blog.createdDate)}</span>
                        <span className="meta-item">✍️ {blog.author || 'Admin'}</span>
                    </div>
                </div>

                {blog.image && (
                    <div className="blog-detail-image">
                        <img src={blog.image} alt={blog.title} />
                    </div>
                )}

                <div className="blog-detail-body">
                    <p>{blog.content}</p>
                </div>

                <div className="blog-detail-footer">
                    <div className="share-section">
                        <h3>Share this article</h3>
                        <div className="share-buttons">
                            <button className="share-btn facebook">📘 Facebook</button>
                            <button className="share-btn twitter">🐦 Twitter</button>
                            <button className="share-btn whatsapp">💬 WhatsApp</button>
                        </div>
                    </div>
                </div>
            </article>

            {/* Related Articles */}
            {relatedBlogs.length > 0 && (
                <section className="related-articles">
                    <h2>📚 Related Articles</h2>
                    <div className="related-grid">
                        {relatedBlogs.map(related => (
                            <div 
                                key={related.id} 
                                className="related-card"
                                onClick={() => navigate(`/blog/${related.id}`)}
                            >
                                {related.image && (
                                    <div className="related-image">
                                        <img src={related.image} alt={related.title} />
                                    </div>
                                )}
                                <div className="related-content">
                                    <h3>{related.title}</h3>
                                    <p className="related-date">📅 {formatDate(related.createdDate)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}

export default BlogDetail;
