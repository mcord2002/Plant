import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './PlantDetail.css';

function PlantDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [plant, setPlant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState('');
    const [relatedPlants, setRelatedPlants] = useState([]);
    const [activeTab, setActiveTab] = useState('description');
    const [optionsOpen, setOptionsOpen] = useState(false);

    useEffect(() => {
        loadPlantDetails();
    }, [id]);

    const loadPlantDetails = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/plant/${id}`);
            setPlant(result.data);
            setSelectedImage(result.data.image);
            
            // Load related plants from same category
            if (result.data.categoryId) {
                const relatedResult = await axios.get(`http://localhost:8080/plant/category/${result.data.categoryName}`);
                setRelatedPlants(relatedResult.data.filter(p => p.id !== parseInt(id)).slice(0, 4));
            }
            
            setLoading(false);
        } catch (error) {
            console.error('Error loading plant details:', error);
            setLoading(false);
        }
    };

    const addToCart = async () => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert('Please login to add items to cart');
            navigate('/login');
            return false;
        }

        if (!plant) {
            alert('Plant data not loaded yet');
            return false;
        }

        const payload = {
            userId: Number(userId),
            plantId: Number(plant.id),
            plantName: plant.name || 'Plant',
            plantPrice: Number(plant.price || 0),
            plantImage: plant.image || '/placeholder-plant.jpg',
            quantity: Number(quantity) || 1
        };

        try {
            await axios.post('http://localhost:8080/cart/add', payload);
            alert(`${plant.name} (${payload.quantity}x) added to cart successfully!`);
            return true;
        } catch (error) {
            console.error('Error adding to cart:', error);
            const errData = error.response?.data;
            const message = typeof errData === 'string'
                ? errData
                : errData?.message || errData?.error || 'Failed to add to cart. Please try again.';
            alert(message);
            return false;
        }
    };

    const buyNow = async () => {
        const ok = await addToCart();
        if (ok) {
            navigate('/checkout');
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Loading plant details...</p>
            </div>
        );
    }

    if (!plant) {
        return (
            <div className="error-container">
                <h2>Plant not found</h2>
                <Link to="/plants" className="btn-back">← Back to Plants</Link>
            </div>
        );
    }

    return (
        <div className="plant-detail-container">
            {/* Navigation */}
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

            {/* Breadcrumb */}
            <div className="breadcrumb">
                <Link to="/">Home</Link> / 
                <Link to="/plants">Plants</Link> / 
                <span>{plant.name}</span>
            </div>

            {/* Main Content */}
            <div className="detail-content">
                {/* Image Gallery */}
                <div className="image-section">
                    <div className="main-image">
                        <img src={selectedImage || plant.image || '/placeholder-plant.jpg'} alt={plant.name} />
                        {plant.stockQuantity < 10 && plant.stockQuantity > 0 && (
                            <span className="stock-badge low">Only {plant.stockQuantity} left!</span>
                        )}
                        {plant.stockQuantity === 0 && (
                            <span className="stock-badge out">Out of Stock</span>
                        )}
                    </div>
                    <div className="thumbnail-images">
                        <img 
                            src={plant.image || '/placeholder-plant.jpg'} 
                            alt={plant.name}
                            onClick={() => setSelectedImage(plant.image)}
                            className={selectedImage === plant.image ? 'active' : ''}
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="info-section">
                    <div className="plant-header">
                        <h1>{plant.name}</h1>
                        <p className="scientific-name">{plant.scientificName}</p>
                    </div>

                    <div className="rating-section">
                        <div className="stars">⭐⭐⭐⭐⭐</div>
                        <span className="rating-count">(4.8/5 - 124 reviews)</span>
                    </div>

                    <div className="price-section">
                        <span className="current-price">${plant.price}</span>
                        <span className="stock-status">
                            {plant.stockQuantity > 0 ? `✓ In Stock (${plant.stockQuantity} available)` : '✗ Out of Stock'}
                        </span>
                    </div>

                    <div className="quick-info">
                        <div className="info-badge">
                            <span className="badge-icon">☀️</span>
                            <div>
                                <strong>Sunlight</strong>
                                <p>{plant.sunlightRequirement || 'Medium'}</p>
                            </div>
                        </div>
                        <div className="info-badge">
                            <span className="badge-icon">💧</span>
                            <div>
                                <strong>Watering</strong>
                                <p>{plant.wateringFrequency || 'Weekly'}</p>
                            </div>
                        </div>
                        <div className="info-badge">
                            <span className="badge-icon">📊</span>
                            <div>
                                <strong>Difficulty</strong>
                                <p>{plant.difficulty || 'Easy'}</p>
                            </div>
                        </div>
                        <div className="info-badge">
                            <span className="badge-icon">🏷️</span>
                            <div>
                                <strong>Category</strong>
                                <p>{plant.categoryName || 'N/A'}</p>
                            </div>
                        </div>
                    </div>

                    {plant.stockQuantity > 0 && (
                        <div className="purchase-section">
                            <div className="quantity-selector">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                                <input 
                                    type="number" 
                                    value={quantity} 
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    min="1"
                                    max={plant.stockQuantity}
                                />
                                <button onClick={() => setQuantity(Math.min(plant.stockQuantity, quantity + 1))}>+</button>
                            </div>
                            <button className="btn-add-cart" onClick={addToCart}>
                                🛒 Add to Cart
                            </button>
                            <button className="btn-buy-now" onClick={buyNow}>
                                ⚡ Buy Now
                            </button>
                        </div>
                    )}

                    <div className="seller-info">
                        <span className="seller-label">Sold by:</span>
                        <span className="seller-name">{plant.sellerName || 'Official Store'}</span>
                    </div>

                    <div className="features-list">
                        <h3>Key Features</h3>
                        <ul>
                            <li>✓ Healthy and disease-free plant</li>
                            <li>✓ Eco-friendly packaging</li>
                            <li>✓ 7-day replacement guarantee</li>
                            <li>✓ Expert care support included</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Detailed Information Tabs */}
            <div className="detail-tabs">
                <div className="tab-headers">
                    <button 
                        className={activeTab === 'description' ? 'active' : ''}
                        onClick={() => setActiveTab('description')}
                    >
                        Description
                    </button>
                    <button 
                        className={activeTab === 'care' ? 'active' : ''}
                        onClick={() => setActiveTab('care')}
                    >
                        Care Instructions
                    </button>
                    <button 
                        className={activeTab === 'specifications' ? 'active' : ''}
                        onClick={() => setActiveTab('specifications')}
                    >
                        Specifications
                    </button>
                    <button 
                        className={activeTab === 'reviews' ? 'active' : ''}
                        onClick={() => setActiveTab('reviews')}
                    >
                        Reviews (124)
                    </button>
                </div>

                <div className="tab-content">
                    {activeTab === 'description' && (
                        <div className="tab-panel">
                            <h3>About This Plant</h3>
                            <p>{plant.description || 'A beautiful plant perfect for your home or garden.'}</p>
                        </div>
                    )}

                    {activeTab === 'care' && (
                        <div className="tab-panel">
                            <h3>Care Instructions</h3>
                            <div className="care-instructions">
                                <p>{plant.careInstructions || 'Care instructions coming soon.'}</p>
                                
                                <div className="care-grid">
                                    <div className="care-item">
                                        <h4>☀️ Sunlight Needs</h4>
                                        <p>{plant.sunlightRequirement || 'Medium sunlight'}</p>
                                    </div>
                                    <div className="care-item">
                                        <h4>💧 Watering Schedule</h4>
                                        <p>{plant.wateringFrequency || 'Water weekly'}</p>
                                    </div>
                                    <div className="care-item">
                                        <h4>🌡️ Temperature</h4>
                                        <p>18-25°C (64-77°F)</p>
                                    </div>
                                    <div className="care-item">
                                        <h4>🌱 Soil Type</h4>
                                        <p>Well-draining potting mix</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'specifications' && (
                        <div className="tab-panel">
                            <h3>Plant Specifications</h3>
                            <table className="specs-table">
                                <tbody>
                                    <tr>
                                        <td>Scientific Name</td>
                                        <td>{plant.scientificName || 'N/A'}</td>
                                    </tr>
                                    <tr>
                                        <td>Category</td>
                                        <td>{plant.categoryName || 'N/A'}</td>
                                    </tr>
                                    <tr>
                                        <td>Difficulty Level</td>
                                        <td>{plant.difficulty || 'Easy'}</td>
                                    </tr>
                                    <tr>
                                        <td>Sunlight Requirement</td>
                                        <td>{plant.sunlightRequirement || 'Medium'}</td>
                                    </tr>
                                    <tr>
                                        <td>Watering Frequency</td>
                                        <td>{plant.wateringFrequency || 'Weekly'}</td>
                                    </tr>
                                    <tr>
                                        <td>Stock Quantity</td>
                                        <td>{plant.stockQuantity}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div className="tab-panel">
                            <h3>Customer Reviews</h3>
                            <div className="reviews-summary">
                                <div className="rating-overview">
                                    <div className="rating-number">4.8</div>
                                    <div className="stars-large">⭐⭐⭐⭐⭐</div>
                                    <p>Based on 124 reviews</p>
                                </div>
                            </div>

                            <div className="review-list">
                                <div className="review-item">
                                    <div className="review-header">
                                        <strong>Sarah Johnson</strong>
                                        <span className="review-date">2 weeks ago</span>
                                    </div>
                                    <div className="stars">⭐⭐⭐⭐⭐</div>
                                    <p>Absolutely love this plant! It arrived in perfect condition and is thriving in my home.</p>
                                </div>

                                <div className="review-item">
                                    <div className="review-header">
                                        <strong>Mike Chen</strong>
                                        <span className="review-date">1 month ago</span>
                                    </div>
                                    <div className="stars">⭐⭐⭐⭐⭐</div>
                                    <p>Great quality plant and excellent packaging. Highly recommend!</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Related Plants */}
            {relatedPlants.length > 0 && (
                <div className="related-section">
                    <h2>You May Also Like</h2>
                    <div className="related-grid">
                        {relatedPlants.map(relatedPlant => (
                            <div key={relatedPlant.id} className="related-card" onClick={() => navigate(`/plant/${relatedPlant.id}`)}>
                                <img src={relatedPlant.image || '/placeholder-plant.jpg'} alt={relatedPlant.name} />
                                <h4>{relatedPlant.name}</h4>
                                <p className="related-price">${relatedPlant.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="footer">
                <p>&copy; 2026 FloraNext. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default PlantDetail;
