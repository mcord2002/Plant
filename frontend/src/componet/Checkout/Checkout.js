import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Checkout.css';

function Checkout() {
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');
    
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [subtotal, setSubtotal] = useState(0);
    const [deliveryFee, setDeliveryFee] = useState(0);
    const [discount, setDiscount] = useState(0);
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoMessage, setPromoMessage] = useState('');
    
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        paymentMethod: 'COD'
    });
    
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: ''
    });

    useEffect(() => {
        if (!userId) {
            alert('Please login to checkout');
            navigate('/login');
            return;
        }
        loadCart();
    }, [userId, navigate]);

    const loadCart = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/cart/user/${userId}`);
            const items = response.data;
            
            if (items.length === 0) {
                alert('Your cart is empty');
                navigate('/cart');
                return;
            }
            
            setCartItems(items);
            const total = items.reduce((sum, item) => sum + (item.plantPrice * item.quantity), 0);
            setSubtotal(total);
            calculateDeliveryFee(total);
            setLoading(false);
        } catch (error) {
            console.error('Error loading cart:', error);
            alert('Failed to load cart');
            navigate('/cart');
        }
    };

    const calculateDeliveryFee = (amount) => {
        if (amount >= 100) {
            setDeliveryFee(0); // Free delivery for orders $100+
        } else if (amount >= 50) {
            setDeliveryFee(5); // $5 for orders $50-99
        } else {
            setDeliveryFee(10); // $10 for orders under $50
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCardChange = (e) => {
        setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
    };

    const applyPromoCode = async () => {
        if (!promoCode) {
            alert('Please enter a promo code');
            return;
        }

        try {
            const response = await axios.post('http://localhost:8080/promo/validate', {
                code: promoCode,
                orderAmount: subtotal
            });

            if (response.data.valid) {
                setDiscount(response.data.discountAmount);
                setPromoApplied(true);
                setPromoMessage(`✅ Promo code applied! You saved $${response.data.discountAmount.toFixed(2)}`);
            } else {
                setPromoMessage(`❌ ${response.data.message}`);
            }
        } catch (error) {
            console.error('Error validating promo:', error);
            setPromoMessage('❌ Invalid promo code');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate payment method specific fields
        if (formData.paymentMethod === 'Card' && (!cardDetails.cardNumber || !cardDetails.expiry || !cardDetails.cvv)) {
            alert('Please enter card details');
            return;
        }

        const orderData = {
            userId: parseInt(userId),
            userName: formData.fullName,
            userEmail: formData.email,
            userPhone: formData.phone,
            deliveryAddress: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
            totalAmount: subtotal,
            deliveryFee: deliveryFee,
            finalAmount: subtotal + deliveryFee - discount,
            paymentMethod: formData.paymentMethod,
            orderStatus: 'Order Received',
            promoCode: promoApplied ? promoCode : '',
            discount: discount,
            orderItems: JSON.stringify(cartItems),
            trackingNumber: 'TRK' + Date.now()
        };

        try {
            const response = await axios.post('http://localhost:8080/order/add', orderData);
            
            // Clear cart after successful order
            await axios.delete(`http://localhost:8080/cart/user/${userId}`);
            
            // Navigate to order confirmation
            navigate('/order-confirmation', { state: { orderId: response.data.id } });
        } catch (error) {
            console.error('Error placing order:', error);
            console.error('Error details:', error.response?.data);
            alert('Failed to place order. Please try again.');
        }
    };

    const finalTotal = subtotal + deliveryFee - discount;

    if (loading) {
        return <div className="checkout-loading">Loading checkout...</div>;
    }

    return (
        <div className="checkout-container">
            <nav className="checkout-navbar">
                <div className="nav-brand">
                    <span className="logo">🌿 FLORANEST</span>
                </div>
                <div className="nav-links">
                    <Link to="/cart">← Back to Cart</Link>
                </div>
            </nav>

            <div className="checkout-content">
                <h1>🛒 Checkout</h1>
                
                <div className="checkout-layout">
                    {/* Checkout Form */}
                    <div className="checkout-form">
                        <form onSubmit={handleSubmit}>
                            {/* Contact Information */}
                            <div className="form-section">
                                <h2>📞 Contact Information</h2>
                                <div className="form-group">
                                    <input
                                        type="text"
                                        name="fullName"
                                        placeholder="Full Name *"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email *"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone Number *"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Delivery Address */}
                            <div className="form-section">
                                <h2>📍 Delivery Address</h2>
                                <div className="form-group">
                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="Street Address *"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City *"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="state"
                                        placeholder="State *"
                                        value={formData.state}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="zipCode"
                                        placeholder="ZIP Code *"
                                        value={formData.zipCode}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="form-section">
                                <h2>💳 Payment Method</h2>
                                <div className="payment-methods">
                                    <label className={`payment-option ${formData.paymentMethod === 'COD' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="COD"
                                            checked={formData.paymentMethod === 'COD'}
                                            onChange={handleInputChange}
                                        />
                                        <div className="payment-card">
                                            <span className="payment-icon">💵</span>
                                            <div>
                                                <strong>Cash on Delivery</strong>
                                                <p>Pay when you receive</p>
                                            </div>
                                        </div>
                                    </label>

                                    <label className={`payment-option ${formData.paymentMethod === 'Card' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="Card"
                                            checked={formData.paymentMethod === 'Card'}
                                            onChange={handleInputChange}
                                        />
                                        <div className="payment-card">
                                            <span className="payment-icon">💳</span>
                                            <div>
                                                <strong>Credit/Debit Card</strong>
                                                <p>Secure payment</p>
                                            </div>
                                        </div>
                                    </label>

                                    <label className={`payment-option ${formData.paymentMethod === 'Wallet' ? 'active' : ''}`}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="Wallet"
                                            checked={formData.paymentMethod === 'Wallet'}
                                            onChange={handleInputChange}
                                        />
                                        <div className="payment-card">
                                            <span className="payment-icon">👛</span>
                                            <div>
                                                <strong>Digital Wallet</strong>
                                                <p>Quick & easy</p>
                                            </div>
                                        </div>
                                    </label>
                                </div>

                                {/* Card Details Form */}
                                {formData.paymentMethod === 'Card' && (
                                    <div className="card-details">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                placeholder="Card Number *"
                                                value={cardDetails.cardNumber}
                                                onChange={handleCardChange}
                                                maxLength="16"
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                name="cardName"
                                                placeholder="Cardholder Name *"
                                                value={cardDetails.cardName}
                                                onChange={handleCardChange}
                                                required
                                            />
                                        </div>
                                        <div className="form-row">
                                            <input
                                                type="text"
                                                name="expiry"
                                                placeholder="MM/YY *"
                                                value={cardDetails.expiry}
                                                onChange={handleCardChange}
                                                maxLength="5"
                                                required
                                            />
                                            <input
                                                type="text"
                                                name="cvv"
                                                placeholder="CVV *"
                                                value={cardDetails.cvv}
                                                onChange={handleCardChange}
                                                maxLength="3"
                                                required
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button type="submit" className="btn-place-order">
                                Place Order - ${finalTotal.toFixed(2)}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="order-summary">
                        <h2>Order Summary</h2>
                        
                        <div className="summary-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="summary-item">
                                    <img src={item.plantImage} alt={item.plantName} />
                                    <div className="item-details">
                                        <h4>{item.plantName}</h4>
                                        <p>Qty: {item.quantity} × ${item.plantPrice.toFixed(2)}</p>
                                    </div>
                                    <span className="item-total">${(item.plantPrice * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        {/* Promo Code */}
                        <div className="promo-section">
                            <h3>🎁 Have a promo code?</h3>
                            <div className="promo-input">
                                <input
                                    type="text"
                                    placeholder="Enter code"
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                    disabled={promoApplied}
                                />
                                <button 
                                    onClick={applyPromoCode} 
                                    disabled={promoApplied}
                                    className="btn-apply"
                                >
                                    Apply
                                </button>
                            </div>
                            {promoMessage && <p className="promo-message">{promoMessage}</p>}
                        </div>

                        {/* Price Breakdown */}
                        <div className="price-breakdown">
                            <div className="price-row">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="price-row">
                                <span>Delivery Fee</span>
                                <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
                            </div>
                            {discount > 0 && (
                                <div className="price-row discount">
                                    <span>Discount</span>
                                    <span>-${discount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="price-total">
                                <span>Total</span>
                                <span>${finalTotal.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="delivery-info">
                            <p>📦 <strong>Estimated Delivery:</strong> 3-5 business days</p>
                            <p>🔒 <strong>Secure Checkout:</strong> Your data is protected</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
