import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './OrderTracking.css';

function OrderTracking() {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [feedback, setFeedback] = useState('');
    const [rating, setRating] = useState(5);
    const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
    const [etaCountdown, setEtaCountdown] = useState('');

    useEffect(() => {
        if (!orderId) {
            navigate('/');
            return;
        }
        loadOrderTracking();
    }, [orderId, navigate]);

    const loadOrderTracking = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/order/${orderId}`);
            setOrder(result.data);
            setFeedbackSubmitted(!!result.data.deliveryFeedback);
            setEtaCountdown(formatEta(result.data.estimatedDelivery));
            setLoading(false);
        } catch (error) {
            console.error('Error loading order:', error);
            setLoading(false);
        }
    };

    const submitFeedback = async (e) => {
        e.preventDefault();
        
        try {
            await axios.put(`http://localhost:8080/order/${orderId}`, {
                ...order,
                deliveryFeedback: feedback,
                deliveryRating: rating
            });
            
            setFeedbackSubmitted(true);
            alert('Thank you for your feedback!');
            loadOrderTracking();
        } catch (error) {
            console.error('Error submitting feedback:', error);
            alert('Error submitting feedback. Please try again.');
        }
    };

    const formatEta = (estimated) => {
        if (!estimated) return 'Estimating...';
        const etaDate = new Date(estimated);
        const diffMs = etaDate.getTime() - Date.now();
        if (diffMs <= 0) return 'Arriving shortly';

        const totalMinutes = Math.floor(diffMs / 60000);
        const days = Math.floor(totalMinutes / (60 * 24));
        const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
        const minutes = totalMinutes % 60;

        if (days > 0) return `${days}d ${hours}h ${minutes}m`;
        if (hours > 0) return `${hours}h ${minutes}m`;
        return `${minutes}m`;
    };

    useEffect(() => {
        if (!order?.estimatedDelivery) return;
        setEtaCountdown(formatEta(order.estimatedDelivery));
        const timer = setInterval(() => {
            setEtaCountdown(formatEta(order.estimatedDelivery));
        }, 60000);
        return () => clearInterval(timer);
    }, [order]);

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading order details...</p>
            </div>
        );
    }

    if (!order) {
        return (
            <div className="error-container">
                <h2>Order not found</h2>
                <Link to="/" className="btn-back">← Back to Home</Link>
            </div>
        );
    }

    const orderItems = JSON.parse(order.orderItems || '[]');
    const mapSrc = order.deliveryAddress
        ? `https://www.google.com/maps?q=${encodeURIComponent(order.deliveryAddress)}&output=embed`
        : null;
    
    const statusSteps = [
        { status: 'Order Received', icon: '📦', completed: true },
        { status: 'Packed', icon: '📋', completed: ['Packed', 'Out for Delivery', 'Delivered'].includes(order.orderStatus) },
        { status: 'Out for Delivery', icon: '🚚', completed: ['Out for Delivery', 'Delivered'].includes(order.orderStatus) },
        { status: 'Delivered', icon: '🏠', completed: order.orderStatus === 'Delivered' }
    ];

    return (
        <div className="tracking-container">
            {/* Navigation */}
            <nav className="navbar">
                <div className="nav-brand">
                    <span className="logo-icon">🌿</span>
                    <span className="logo-text">FLORANEST</span>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/plants">Shop Plants</Link>
                </div>
                <div className="nav-actions">
                    <Link to="/cart" className="cart-icon">🛒</Link>
                </div>
            </nav>

            <div className="tracking-content">
                <div className="tracking-header">
                    <div>
                        <h1>Order Tracking</h1>
                        <p className="tracking-number">Tracking #: <strong>{order.trackingNumber}</strong></p>
                        <p className="tracking-subtitle">Delivery Tracking System</p>
                    </div>
                    <div className="order-status-badge">
                        <span className={`status ${order.orderStatus.toLowerCase().replace(/ /g, '-')}`}>
                            {order.orderStatus}
                        </span>
                    </div>
                </div>

                <div className="live-status-card">
                    <div>
                        <p className="section-label">Live order status</p>
                        <div className="status-pill">Order Received → Packed → Out for Delivery → Delivered</div>
                        <p className="status-current">Current: {order.orderStatus}</p>
                    </div>
                    <div className="eta-block">
                        <p className="section-label">Estimated delivery time</p>
                        <strong>{order.estimatedDelivery ? new Date(order.estimatedDelivery).toLocaleString() : 'Estimating...'}</strong>
                        <span className="eta-countdown">{etaCountdown}</span>
                    </div>
                    <div className="agent-block">
                        <p className="section-label">Delivery agent assignment</p>
                        {order.deliveryAgentName ? (
                            <>
                                <strong>{order.deliveryAgentName}</strong>
                                <p className="agent-contact">{order.deliveryAgentPhone || 'Phone not provided'}</p>
                            </>
                        ) : (
                            <p className="agent-pending">Assigning agent...</p>
                        )}
                    </div>
                </div>

                <div className="tracking-layout">
                    {/* Progress Timeline */}
                    <div className="progress-section">
                        <div className="timeline-container">
                            {statusSteps.map((step, index) => (
                                <div key={index} className={`timeline-step ${step.completed ? 'completed' : ''} ${order.orderStatus === step.status ? 'current' : ''}`}>
                                    <div className="step-icon">{step.icon}</div>
                                    <div className="step-content">
                                        <strong>{step.status}</strong>
                                        {step.completed && (
                                            <p className="step-date">{new Date(order.orderDate).toLocaleDateString()}</p>
                                        )}
                                    </div>
                                    {index < statusSteps.length - 1 && (
                                        <div className={`step-connector ${step.completed && statusSteps[index + 1].completed ? 'completed' : ''}`}></div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Delivery Information */}
                        <div className="delivery-info-card">
                            <h3>📍 Delivery Information</h3>
                            <div className="delivery-details">
                                <div className="detail-row">
                                    <span className="label">Estimated Delivery:</span>
                                    <span className="value">{new Date(order.estimatedDelivery).toLocaleDateString('en-US', { 
                                        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
                                    })}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="label">Delivery Address:</span>
                                    <span className="value">{order.deliveryAddress}</span>
                                </div>
                                {order.deliveryAgentName && (
                                    <>
                                        <div className="detail-row">
                                            <span className="label">Delivery Agent:</span>
                                            <span className="value">{order.deliveryAgentName}</span>
                                        </div>
                                        <div className="detail-row">
                                            <span className="label">Contact:</span>
                                            <span className="value">{order.deliveryAgentPhone}</span>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Order Items */}
                        <div className="order-items-card">
                            <h3>🌱 Order Items</h3>
                            <div className="items-list">
                                {orderItems.map((item, index) => {
                                    const name = item.plantName || item.name || 'Plant';
                                    const price = Number(item.plantPrice ?? item.price ?? 0);
                                    const qty = Number(item.quantity ?? 1);
                                    const image = item.plantImage || item.image || '/placeholder-plant.jpg';
                                    return (
                                        <div key={index} className="tracking-item">
                                            <img src={image} alt={name} />
                                            <div className="item-info">
                                                <h4>{name}</h4>
                                                <p>Qty: {qty} × ${price.toFixed(2)}</p>
                                            </div>
                                            <div className="item-total">${(price * qty).toFixed(2)}</div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="order-total">
                                <span>Total Amount:</span>
                                <span>${order.finalAmount.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Side Panel */}
                    <div className="side-panel">
                        {/* Payment Info */}
                        <div className="info-card">
                            <h3>💳 Payment Details</h3>
                            <div className="info-list">
                                <div className="info-row">
                                    <span>Subtotal:</span>
                                    <span>${order.totalAmount.toFixed(2)}</span>
                                </div>
                                <div className="info-row">
                                    <span>Delivery Fee:</span>
                                    <span>${order.deliveryFee.toFixed(2)}</span>
                                </div>
                                {order.discount > 0 && (
                                    <div className="info-row discount">
                                        <span>Discount:</span>
                                        <span>-${order.discount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="info-divider"></div>
                                <div className="info-row total">
                                    <span>Total:</span>
                                    <span>${order.finalAmount.toFixed(2)}</span>
                                </div>
                                <div className="payment-method">
                                    <span className="method-badge">{order.paymentMethod}</span>
                                </div>
                            </div>

                            {/* Map tracking (optional) */}
                            <div className="info-card map-card">
                                <h3>🗺️ Track Delivery</h3>
                                {mapSrc ? (
                                    <div className="map-frame">
                                        <iframe
                                            title="Delivery Map"
                                            src={mapSrc}
                                            allowFullScreen
                                            loading="lazy"
                                        ></iframe>
                                    </div>
                                ) : (
                                    <p className="map-unavailable">Map preview unavailable</p>
                                )}
                                <small>Based on your delivery address.</small>
                            </div>
                        </div>

                        {/* Customer Support */}
                        <div className="info-card">
                            <h3>💬 Need Help?</h3>
                            <div className="support-options">
                                <a href="tel:+1234567890" className="support-btn">
                                    📞 Call Support
                                </a>
                                <a href="mailto:support@floranest.com" className="support-btn">
                                    📧 Email Us
                                </a>
                                <Link to="/help" className="support-btn">
                                    ❓ Help Center
                                </Link>
                            </div>
                        </div>

                        {/* Delivery Feedback */}
                        {order.orderStatus === 'Delivered' && !feedbackSubmitted && (
                            <div className="info-card">
                                <h3>⭐ Rate Your Delivery</h3>
                                <form onSubmit={submitFeedback} className="feedback-form">
                                    <div className="rating-selector">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <span
                                                key={star}
                                                className={`star ${rating >= star ? 'selected' : ''}`}
                                                onClick={() => setRating(star)}
                                            >
                                                ⭐
                                            </span>
                                        ))}
                                    </div>
                                    <textarea
                                        value={feedback}
                                        onChange={(e) => setFeedback(e.target.value)}
                                        placeholder="Share your delivery experience..."
                                        rows="4"
                                        required
                                    />
                                    <button type="submit" className="btn-submit-feedback">
                                        Submit Feedback
                                    </button>
                                </form>
                            </div>
                        )}

                        {feedbackSubmitted && order.deliveryFeedback && (
                            <div className="info-card feedback-submitted">
                                <h3>✓ Feedback Submitted</h3>
                                <div className="submitted-rating">
                                    {'⭐'.repeat(order.deliveryRating)}
                                </div>
                                <p>{order.deliveryFeedback}</p>
                                <small>Thank you for your feedback!</small>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                <p>&copy; 2026 FloraNext. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default OrderTracking;
