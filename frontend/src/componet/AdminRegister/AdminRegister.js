import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './AdminRegister.css';

function AdminRegister() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'ADMIN'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            const registerData = {
                username: formData.username,
                email: formData.email,
                password: formData.password,
                role: formData.role
            };

            const response = await axios.post('http://localhost:8080/admin/register', registerData);
            
            if (response.data.id) {
                alert('Admin registration successful! You can now login.');
                navigate('/admin-login');
            }
        } catch (err) {
            console.error('Registration error:', err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError('Registration failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-register-container">
            <div className="admin-register-left">
                <div className="brand-section">
                    <h1>🌿 FLORANEST</h1>
                    <h2>Admin Registration</h2>
                    <p>Create your administrator account</p>
                </div>
                <div className="admin-features">
                    <div className="feature-item">
                        <span className="feature-icon">🛡️</span>
                        <div>
                            <h4>Secure Platform</h4>
                            <p>Protected with advanced security</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">⚡</span>
                        <div>
                            <h4>Full Control</h4>
                            <p>Complete platform management</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">📊</span>
                        <div>
                            <h4>Analytics Access</h4>
                            <p>Real-time data and insights</p>
                        </div>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">👥</span>
                        <div>
                            <h4>User Management</h4>
                            <p>Manage all platform users</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="admin-register-right">
                <div className="register-form-container">
                    <div className="register-header">
                        <h2>Create Admin Account</h2>
                        <p>Fill in your details to get started</p>
                    </div>

                    {error && (
                        <div className="error-message">
                            <span className="error-icon">⚠️</span>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="admin-register-form">
                        <div className="form-group">
                            <label htmlFor="username">
                                <span className="label-icon">👤</span>
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Enter username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                minLength="3"
                            />
                        </div>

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
                                value={formData.email}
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
                                placeholder="Enter password (min 6 characters)"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                minLength="6"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">
                                <span className="label-icon">🔒</span>
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                placeholder="Re-enter password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                minLength="6"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="role">
                                <span className="label-icon">⚙️</span>
                                Role
                            </label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                disabled={loading}
                            >
                                <option value="ADMIN">Admin</option>
                                <option value="SUPER_ADMIN">Super Admin</option>
                            </select>
                        </div>

                        <button 
                            type="submit" 
                            className="register-btn"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner"></span>
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    <span>✨</span>
                                    Create Admin Account
                                </>
                            )}
                        </button>
                    </form>

                    <div className="register-footer">
                        <p>Already have an account?</p>
                        <Link to="/admin-login" className="login-link">
                            Login Here
                        </Link>
                    </div>

                    <div className="home-link-container">
                        <Link to="/" className="back-home-link">
                            ← Back to Home
                        </Link>
                    </div>

                    <div className="security-notice">
                        <span className="shield-icon">🛡️</span>
                        <p>Admin accounts are subject to verification and monitoring for security purposes.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminRegister;
