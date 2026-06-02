import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Cart.css';

function Cart() {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        if (!userId) {
            navigate('/login');
            return;
        }
        loadCart();
    }, [userId]);

    const loadCart = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/cart/user/${userId}`);
            setCartItems(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error loading cart:', error);
            setLoading(false);
        }
    };

    const updateQuantity = async (cartId, newQuantity) => {
        if (newQuantity < 1) return;
        
        try {
            await axios.put(`http://localhost:8080/cart/${cartId}`, { quantity: newQuantity });
            loadCart();
        } catch (error) {
            console.error('Error updating quantity:', error);
            alert('Failed to update quantity');
        }
    };

    const removeItem = async (cartId) => {
        try {
            await axios.delete(`http://localhost:8080/cart/${cartId}`);
            loadCart();
        } catch (error) {
            console.error('Error removing item:', error);
            alert('Failed to remove item');
        }
    };

    const clearCart = async () => {
        if (!window.confirm('Clear all items from cart?')) return;
        
        try {
            await axios.delete(`http://localhost:8080/cart/user/${userId}`);
            setCartItems([]);
        } catch (error) {
            console.error('Error clearing cart:', error);
        }
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.plantPrice * item.quantity), 0);
    };

    if (loading) {
        return <div className="cart-loading">Loading cart...</div>;
    }

    return (
        <div className="cart-container">
            <nav className="cart-navbar">
                <div className="nav-brand">
                    <span className="logo">🌿 FLORANEST</span>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/plants">Shop</Link>
                    <Link to="/cart" className="active">Cart ({cartItems.length})</Link>
                </div>
            </nav>

            <div className="cart-content">
                <div className="cart-header">
                    <h1>🛒 Shopping Cart</h1>
                    {cartItems.length > 0 && (
                        <button onClick={clearCart} className="btn-clear">Clear All</button>
                    )}
                </div>

                {cartItems.length === 0 ? (
                    <div className="empty-cart">
                        <div className="empty-icon">🛒</div>
                        <h2>Your cart is empty</h2>
                        <p>Add some plants to get started!</p>
                        <Link to="/plants" className="btn-shop">Continue Shopping</Link>
                    </div>
                ) : (
                    <div className="cart-layout">
                        <div className="cart-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="cart-item">
                                    <img src={item.plantImage} alt={item.plantName} className="item-image" />
                                    <div className="item-info">
                                        <h3>{item.plantName}</h3>
                                        <p className="item-price">${item.plantPrice.toFixed(2)}</p>
                                    </div>
                                    <div className="item-quantity">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <div className="item-subtotal">
                                        ${(item.plantPrice * item.quantity).toFixed(2)}
                                    </div>
                                    <button onClick={() => removeItem(item.id)} className="btn-remove">✕</button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary">
                            <h2>Order Summary</h2>
                            <div className="summary-row">
                                <span>Subtotal ({cartItems.length} items)</span>
                                <span>${calculateTotal().toFixed(2)}</span>
                            </div>
                            <div className="summary-row">
                                <span>Delivery Fee</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <div className="summary-total">
                                <span>Total</span>
                                <span>${calculateTotal().toFixed(2)}</span>
                            </div>
                            <button onClick={() => navigate('/checkout')} className="btn-checkout">
                                Proceed to Checkout
                            </button>
                            <Link to="/plants" className="btn-continue">Continue Shopping</Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;
