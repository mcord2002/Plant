import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './SellerLogin.css';

function SellerLogin() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:8080/seller/login', formData);
            
            if (response.data.message === 'Login successful') {
                // Store seller data in localStorage
                localStorage.setItem('sellerId', response.data.id);
                localStorage.setItem('sellerName', response.data.name);
                localStorage.setItem('shopName', response.data.shopName);
                localStorage.setItem('sellerStatus', response.data.status);

                // Check if seller is approved
                if (response.data.status === 'APPROVED') {
                    navigate('/seller-dashboard');
                } else {
                    setError('Your account is pending admin approval. Please wait for activation.');
                }
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="seller-login-container">
            <div className="seller-login-split">
                {/* Left Side - Branding */}
                <div className="seller-login-left">
                    <div className="seller-branding">
                        <h1>🏪 Seller Portal</h1>
                        <p className="seller-tagline">Grow Your Plant Business</p>
                        <div className="seller-features">
                            <div className="feature-item">
                                <span className="feature-icon">🌱</span>
                                <div>
                                    <h3>Manage Plants</h3>
                                    <p>Add and manage your plant inventory</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">📊</span>
                                <div>
                                    <h3>Sales Analytics</h3>
                                    <p>Track revenue and daily sales</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">📦</span>
                                <div>
                                    <h3>Order Management</h3>
                                    <p>Process and fulfill orders</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">💬</span>
                                <div>
                                    <h3>Customer Support</h3>
                                    <p>Chat with your customers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="seller-login-right">
                    <div className="seller-login-form-container">
                        <div className="seller-login-header">
                            <h2>Welcome Back, Seller!</h2>
                            <p>Sign in to manage your plant shop</p>
                        </div>

                        {error && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="seller-login-form">
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <div className="input-with-icon">
                                    <span className="input-icon">📧</span>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <div className="input-with-icon">
                                    <span className="input-icon">🔒</span>
                                    <input
                                        type="password"
                                        id="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>

                            <button type="submit" className="seller-login-btn" disabled={loading}>
                                {loading ? (
                                    <>
                                        <span className="spinner"></span>
                                        Signing In...
                                    </>
                                ) : (
                                    '🚀 Sign In to Dashboard'
                                )}
                            </button>
                        </form>

                        <div className="seller-login-footer">
                            <p>Don't have a seller account?</p>
                            <Link to="/seller-register" className="seller-register-link">
                                Register as Seller
                            </Link>
                        </div>

                        <div className="back-to-home">
                            <Link to="/" className="home-link">
                                ← Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SellerLogin;
