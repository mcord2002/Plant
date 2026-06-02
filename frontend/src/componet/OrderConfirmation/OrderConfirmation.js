import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './OrderConfirmation.css';

function OrderConfirmation() {
    const location = useLocation();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const orderId = location.state?.orderId;

    useEffect(() => {
        if (!orderId) {
            navigate('/');
            return;
        }
        
        loadOrderDetails();
    }, [orderId, navigate]);

    const loadOrderDetails = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/order/${orderId}`);
            setOrder(result.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading order:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading-container"><div className="loading-spinner"></div></div>;
    }

    if (!order) {
        return <div className="error-container"><h2>Order not found</h2></div>;
    }

    const orderItems = JSON.parse(order.orderItems || '[]');

    return (
        <div className="confirmation-container">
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
            </nav>

            <div className="confirmation-content">
                {/* Success Animation */}
                <div className="success-animation">
                    <div className="checkmark-circle">
                        <div className="checkmark">✓</div>
                    </div>
                    <h1>Order Placed Successfully!</h1>
                    <p>Thank you for your order. We'll send you a confirmation email shortly.</p>
                </div>

                {/* Order Details */}
                <div className="order-details-card">
                    <div className="order-header">
                        <div>
                            <h2>Order #{order.id}</h2>
                            <p className="order-date">{new Date(order.orderDate).toLocaleDateString('en-US', { 
                                year: 'numeric', month: 'long', day: 'numeric' 
                            })}</p>
                        </div>
                        <div className="tracking-number">
                            <span className="label">Tracking Number</span>
                            <span className="number">{order.trackingNumber}</span>
                        </div>
                    </div>

                    {/* Delivery Information */}
                    <div className="info-section">
                        <h3>📦 Delivery Information</h3>
                        <div className="info-grid">
                            <div className="info-item">
                                <strong>Name:</strong>
                                <span>{order.userName}</span>
                            </div>
                            <div className="info-item">
                                <strong>Email:</strong>
                                <span>{order.userEmail}</span>
                            </div>
                            <div className="info-item">
                                <strong>Phone:</strong>
                                <span>{order.userPhone}</span>
                            </div>
                            <div className="info-item full-width">
                                <strong>Address:</strong>
                                <span>{order.deliveryAddress}</span>
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="info-section">
                        <h3>🌱 Order Items</h3>
                        <div className="items-list">
                            {orderItems.map((item, index) => {
                                const name = item.plantName || item.name || 'Plant';
                                const price = Number(item.plantPrice ?? item.price ?? 0);
                                const qty = Number(item.quantity ?? 1);
                                const image = item.plantImage || item.image || '/placeholder-plant.jpg';
                                return (
                                    <div key={index} className="order-item">
                                        <img src={image} alt={name} />
                                        <div className="item-details">
                                            <h4>{name}</h4>
                                            <p>Quantity: {qty}</p>
                                        </div>
                                        <div className="item-price">
                                            ${(price * qty).toFixed(2)}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Payment Summary */}
                    <div className="info-section">
                        <h3>💳 Payment Summary</h3>
                        <div className="payment-summary">
                            <div className="summary-row">
                                <span>Subtotal:</span>
                                <span>${order.totalAmount.toFixed(2)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Delivery Fee:</span>
                                <span>${order.deliveryFee.toFixed(2)}</span>
                            </div>
                            {order.discount > 0 && (
                                <div className="summary-row discount">
                                    <span>Discount ({order.promoCode}):</span>
                                    <span>-${order.discount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="summary-divider"></div>
                            <div className="summary-row total">
                                <span>Total Paid:</span>
                                <span>${order.finalAmount.toFixed(2)}</span>
                            </div>
                            <div className="payment-method-info">
                                Payment Method: <strong>{order.paymentMethod}</strong>
                            </div>
                        </div>
                    </div>

                    {/* Delivery Timeline */}
                    <div className="info-section">
                        <h3>🚚 Estimated Delivery</h3>
                        <div className="delivery-timeline">
                            <div className="timeline-item active">
                                <div className="timeline-icon">✓</div>
                                <div className="timeline-content">
                                    <strong>Order Received</strong>
                                    <p>{new Date(order.orderDate).toLocaleString()}</p>
                                </div>
                            </div>
                            <div className="timeline-item">
                                <div className="timeline-icon">📦</div>
                                <div className="timeline-content">
                                    <strong>Processing</strong>
                                    <p>1-2 business days</p>
                                </div>
                            </div>
                            <div className="timeline-item">
                                <div className="timeline-icon">🚚</div>
                                <div className="timeline-content">
                                    <strong>Out for Delivery</strong>
                                    <p>3-4 business days</p>
                                </div>
                            </div>
                            <div className="timeline-item">
                                <div className="timeline-icon">🏠</div>
                                <div className="timeline-content">
                                    <strong>Delivered</strong>
                                    <p>By {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="action-buttons">
                        <Link to={`/order-tracking/${order.id}`} className="btn-track-order">
                            📍 Track Order
                        </Link>
                        <Link to="/plants" className="btn-continue-shopping">
                            🌱 Continue Shopping
                        </Link>
                        <button onClick={() => window.print()} className="btn-print">
                            🖨️ Print Invoice
                        </button>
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

export default OrderConfirmation;
