import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './AdminLogin.css';

function AdminLogin() {
    const navigate = useNavigate();
    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:8080/admin/login', loginData);
            
            if (response.data.id) {
                // Store admin info in localStorage
                localStorage.setItem('adminId', response.data.id);
                localStorage.setItem('adminUsername', response.data.username);
                localStorage.setItem('adminRole', response.data.role);
                
                alert('Login successful! Welcome Admin ' + response.data.username);
                navigate('/admin-enhanced');
            }
        } catch (err) {
            console.error('Login error:', err);
            if (err.response && err.response.status === 401) {
                setError('Invalid email or password');
            } else if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Login failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-container">
            <div className="admin-login-left">
                <div className="brand-section">
                    <h1>🌿 FLORANEST</h1>
                    <h2>Admin Control Panel</h2>
                    <p>Secure access to platform management</p>
                </div>
                <div className="admin-features">
                    <div className="feature-item">
                        <span className="feature-icon">📊</span>
                        <div>
                            <h4>Analytics Dashboard</h4>
                            <p>Real-time platform statistics</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">👥</span>
                        <div>
                            <h4>User Management</h4>
                            <p>Control user and seller accounts</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🌱</span>
                        <div>
                            <h4>Product Approval</h4>
                            <p>Review and approve products</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">📦</span>
                        <div>
                            <h4>Order Tracking</h4>
                            <p>Monitor all orders and deliveries</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="admin-login-right">
                <div className="login-form-container">
                    <div className="login-header">
                        <h2>Admin Login</h2>
                        <p>Enter your credentials to access the control panel</p>
                    </div>

                    {error && (
                        <div className="error-message">
                            <span className="error-icon">⚠️</span>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="admin-login-form">
                        <div className="form-group">
                            <label htmlFor="email">
                                <span className="label-icon">📧</span>
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="admin@floranest.com"
                                value={loginData.email}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">
                                <span className="label-icon">🔒</span>
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={loginData.password}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="login-btn"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner"></span>
                                    Logging in...
                                </>
                            ) : (
                                <>
                                    <span>🔐</span>
                                    Login to Dashboard
                                </>
                            )}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>Don't have an admin account?</p>
                        <Link to="/admin-register" className="register-link">
                            Create Admin Account
                        </Link>
                    </div>

                    <div className="home-link-container">
                        <Link to="/" className="back-home-link">
                            ← Back to Home
                        </Link>
                    </div>

                    <div className="security-notice">
                        <span className="shield-icon">🛡️</span>
                        <p>This is a secure admin area. All activities are logged and monitored.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminLogin;
