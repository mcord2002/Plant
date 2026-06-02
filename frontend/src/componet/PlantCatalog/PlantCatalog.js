import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import './PlantCatalog.css';

function PlantCatalog() {
    const [plants, setPlants] = useState([]);
    const [filteredPlants, setFilteredPlants] = useState([]);
    const [categories, setCategories] = useState(['All', 'Indoor', 'Outdoor', 'Succulents', 'Herbs', 'Flowering']);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [priceRange, setPriceRange] = useState('all');
    const [difficultyLevel, setDifficultyLevel] = useState('all');
    const { category, searchTerm } = useParams();

    useEffect(() => {
        loadPlants();
    }, []);

    useEffect(() => {
        if (category) {
            setSelectedCategory(category);
            filterByCategory(category);
        } else if (searchTerm) {
            searchPlants(searchTerm);
        }
    }, [category, searchTerm, plants]);

    const loadPlants = async () => {
        try {
            const result = await axios.get('http://localhost:8080/plant/approved');
            setPlants(result.data);
            setFilteredPlants(result.data);
        } catch (error) {
            console.error('Error loading plants:', error);
        }
    };

    const filterByCategory = (cat) => {
        setSelectedCategory(cat);
        if (cat === 'All') {
            setFilteredPlants(plants);
        } else {
            const filtered = plants.filter(plant => plant.category === cat);
            setFilteredPlants(filtered);
        }
    };

    const searchPlants = async (term) => {
        try {
            const result = await axios.get(`http://localhost:8080/plant/search/${term}`);
            setFilteredPlants(result.data);
        } catch (error) {
            console.error('Error searching plants:', error);
        }
    };

    const filterByPrice = (range) => {
        setPriceRange(range);
        applyFilters(selectedCategory, range, difficultyLevel);
    };

    const filterByDifficulty = (level) => {
        setDifficultyLevel(level);
        applyFilters(selectedCategory, priceRange, level);
    };

    const applyFilters = (cat, price, difficulty) => {
        let filtered = plants;

        // Category filter
        if (cat !== 'All') {
            filtered = filtered.filter(plant => plant.category === cat);
        }

        // Price filter
        if (price !== 'all') {
            if (price === 'low') {
                filtered = filtered.filter(plant => plant.price < 20);
            } else if (price === 'medium') {
                filtered = filtered.filter(plant => plant.price >= 20 && plant.price < 50);
            } else if (price === 'high') {
                filtered = filtered.filter(plant => plant.price >= 50);
            }
        }

        // Difficulty filter
        if (difficulty !== 'all') {
            filtered = filtered.filter(plant => plant.difficultyLevel === difficulty);
        }

        setFilteredPlants(filtered);
    };

    const addToCart = async (plant) => {
        const userId = localStorage.getItem('userId');
        if (!userId) {
            alert('Please login to add items to cart');
            window.location.href = '/login';
            return false;
        }

        const payload = {
            userId: Number(userId),
            plantId: Number(plant.id),
            plantName: plant.name || 'Plant',
            plantPrice: Number(plant.price || 0),
            plantImage: plant.image || '/placeholder-plant.jpg',
            quantity: 1
        };

        try {
            await axios.post('http://localhost:8080/cart/add', payload);
            alert('Added to cart successfully!');
            return true;
        } catch (error) {
            console.error('Error adding to cart:', error);
                const errData = error.response?.data;
                const message = typeof errData === 'string'
                    ? errData
                    : errData?.message || errData?.error || 'Failed to add to cart';
                alert(message);
            return false;
        }
    };

    return (
        <div className="catalog-container">
            {/* Navigation */}
            <nav className="navbar">
                <div className="nav-brand">
                    <Link to="/">🌿 FLORANEST</Link>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/plants">Shop Plants</Link>
                    <Link to="/blogs">Gardening Hub</Link>
                    <Link to="/cart">🛒 Cart</Link>
                </div>
            </nav>

            <div className="catalog-content">
                {/* Filters Sidebar */}
                <aside className="filters-sidebar">
                    <h2>Filters</h2>

                    <div className="filter-section">
                        <h3>Categories</h3>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={selectedCategory === cat ? 'active' : ''}
                                onClick={() => filterByCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="filter-section">
                        <h3>Price Range</h3>
                        <select value={priceRange} onChange={(e) => filterByPrice(e.target.value)}>
                            <option value="all">All Prices</option>
                            <option value="low">Under Rs 1000</option>
                            <option value="medium">Rs 1000 - Rs 2000</option>
                            <option value="high">Above Rs5000</option>
                        </select>
                    </div>

                    <div className="filter-section">
                        <h3>Difficulty Level</h3>
                        <select value={difficultyLevel} onChange={(e) => filterByDifficulty(e.target.value)}>
                            <option value="all">All Levels</option>
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>
                </aside>

                {/* Plants Grid */}
                <main className="plants-main">
                    <div className="catalog-header">
                        <h1>Plant Catalog</h1>
                        <p>{filteredPlants.length} plants found</p>
                    </div>

                    <div className="plants-grid">
                        {filteredPlants.map((plant) => (
                            <div key={plant.id} className="plant-card">
                                <div className="plant-image">
                                    <img src={plant.image || '/placeholder-plant.jpg'} alt={plant.name} />
                                    <span className="plant-badge">{plant.category}</span>
                                </div>
                                <div className="plant-info">
                                    <h3>{plant.name}</h3>
                                    <p className="plant-scientific">{plant.scientificName}</p>
                                    <div className="plant-rating">
                                        <span>⭐ {plant.averageRating?.toFixed(1) || 0}</span>
                                        <span>({plant.totalReviews || 0})</span>
                                    </div>
                                    <div className="plant-tags">
                                        <span className="tag">☀️ {plant.sunlightNeeds}</span>
                                        <span className="tag">💧 {plant.wateringNeeds}</span>
                                        <span className="tag">🌱 {plant.difficultyLevel}</span>
                                    </div>
                                    <div className="plant-actions">
                                        <span className="plant-price">${plant.price}</span>
                                        <div className="action-buttons">
                                            <Link to={`/plant/${plant.id}`} className="btn-detail">Details</Link>
                                            <button onClick={() => addToCart(plant)} className="btn-cart">Add to Cart</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredPlants.length === 0 && (
                        <div className="no-results">
                            <h2>No plants found</h2>
                            <p>Try adjusting your filters</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default PlantCatalog;
