import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './SellerDashboard.css';

function SellerDashboard() {
    const navigate = useNavigate();
    const sellerId = localStorage.getItem('sellerId');
    const sellerName = localStorage.getItem('sellerName');
    const shopName = localStorage.getItem('shopName');

    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });

    // State for data
    const [plants, setPlants] = useState([]);
    const [orders, setOrders] = useState([]);
    const [categories, setCategories] = useState([]);
    const [analytics, setAnalytics] = useState({});
    const [editingPlant, setEditingPlant] = useState(null);
    const [showPlantForm, setShowPlantForm] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    // New plant form state
    const [newPlant, setNewPlant] = useState({
        name: '',
        scientificName: '',
        description: '',
        price: '',
        stockQuantity: '',
        categoryId: '',
        sellerId: sellerId,
        careInstructions: '',
        sunlightRequirement: 'Medium',
        wateringFrequency: 'Weekly',
        difficulty: 'Easy',
        image: '',
        status: 'PENDING'
    });

    // Chat state
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [chatMessage, setChatMessage] = useState('');
    const [showChatModal, setShowChatModal] = useState(false);

    useEffect(() => {
        if (!sellerId) {
            navigate('/seller-login');
            return;
        }
        loadAllData();
    }, [sellerId, navigate]);

    useEffect(() => {
        if (notification.show) {
            const timer = setTimeout(() => {
                setNotification({ show: false, message: '', type: '' });
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [notification.show]);

    const showNotification = (message, type) => {
        setNotification({ show: true, message, type });
    };

    const loadAllData = async () => {
        setLoading(true);
        try {
            const [plantsRes, ordersRes, categoriesRes] = await Promise.all([
                axios.get(`http://localhost:8080/plant/seller/${sellerId}`),
                axios.get(`http://localhost:8080/order/seller/${sellerId}`),
                axios.get('http://localhost:8080/category/all')
            ]);

            setPlants(plantsRes.data);
            setOrders(ordersRes.data);
            setCategories(categoriesRes.data);

            // Calculate analytics
            const totalRevenue = ordersRes.data
                .filter(order => order.orderStatus === 'DELIVERED')
                .reduce((sum, order) => sum + (order.totalAmount || 0), 0);

            const todayOrders = ordersRes.data.filter(order => {
                const orderDate = new Date(order.orderDate);
                const today = new Date();
                return orderDate.toDateString() === today.toDateString();
            });

            const todayRevenue = todayOrders
                .filter(order => order.orderStatus === 'DELIVERED')
                .reduce((sum, order) => sum + (order.totalAmount || 0), 0);

            setAnalytics({
                totalPlants: plantsRes.data.length,
                activePlants: plantsRes.data.filter(p => p.status === 'APPROVED').length,
                pendingPlants: plantsRes.data.filter(p => p.status === 'PENDING').length,
                totalOrders: ordersRes.data.length,
                pendingOrders: ordersRes.data.filter(o => o.orderStatus === 'ORDER_RECEIVED').length,
                deliveredOrders: ordersRes.data.filter(o => o.orderStatus === 'DELIVERED').length,
                totalRevenue: totalRevenue,
                todayRevenue: todayRevenue,
                todayOrders: todayOrders.length,
                averageOrderValue: ordersRes.data.length > 0 ? totalRevenue / ordersRes.data.length : 0
            });

        } catch (error) {
            console.error('Error loading data:', error);
            showNotification('Error loading dashboard data', 'error');
        } finally {
            setLoading(false);
        }
    };

    // Image upload handler
    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post('http://localhost:8080/plant/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setNewPlant({ ...newPlant, image: response.data.imageUrl });
            showNotification('Image uploaded successfully!', 'success');
        } catch (error) {
            console.error('Error uploading image:', error);
            showNotification('Error uploading image', 'error');
        }
    };

    // Plant CRUD Operations
    const addPlant = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/plant/add', newPlant);
            showNotification('Plant added successfully! Awaiting admin approval.', 'success');
            setNewPlant({
                name: '',
                scientificName: '',
                description: '',
                price: '',
                stockQuantity: '',
                categoryId: '',
                sellerId: sellerId,
                careInstructions: '',
                sunlightRequirement: 'Medium',
                wateringFrequency: 'Weekly',
                difficulty: 'Easy',
                image: '',
                status: 'PENDING'
            });
            setImagePreview('');
            setShowPlantForm(false);
            loadAllData();
        } catch (error) {
            console.error('Error adding plant:', error);
            showNotification('Error adding plant', 'error');
        }
    };

    const updatePlant = async (plant) => {
        try {
            await axios.put(`http://localhost:8080/plant/${plant.id}`, plant);
            showNotification('Plant updated successfully!', 'success');
            setEditingPlant(null);
            loadAllData();
        } catch (error) {
            console.error('Error updating plant:', error);
            showNotification('Error updating plant', 'error');
        }
    };

    const deletePlant = async (id) => {
        if (window.confirm('Are you sure you want to delete this plant?')) {
            try {
                await axios.delete(`http://localhost:8080/plant/${id}`);
                showNotification('Plant deleted successfully!', 'success');
                loadAllData();
            } catch (error) {
                console.error('Error deleting plant:', error);
                showNotification('Error deleting plant', 'error');
            }
        }
    };

    // Order Management
    const updateOrderStatus = async (orderId, newStatus) => {
        try {
            await axios.put(`http://localhost:8080/order/${orderId}/status`, { status: newStatus });
            showNotification('Order status updated!', 'success');
            loadAllData();
        } catch (error) {
            console.error('Error updating order status:', error);
            showNotification('Error updating order status', 'error');
        }
    };

    // Customer Chat Support
    const openChat = (order) => {
        setSelectedOrder(order);
        setShowChatModal(true);
        setChatMessage('');
    };

    const sendMessage = async () => {
        if (!chatMessage.trim()) return;

        try {
            await axios.put(`http://localhost:8080/order/${selectedOrder.id}/message`, {
                message: `Seller Reply: ${chatMessage}`
            });
            showNotification('Message sent to customer!', 'success');
            setChatMessage('');
            setShowChatModal(false);
            loadAllData();
        } catch (error) {
            console.error('Error sending message:', error);
            showNotification('Error sending message', 'error');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('sellerId');
        localStorage.removeItem('sellerName');
        localStorage.removeItem('shopName');
        navigate('/');
    };

    const filteredPlants = plants.filter(plant =>
        plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredOrders = orders.filter(order =>
        order.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.plantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.orderStatus?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="seller-container">
            {loading && (
                <div className="loading-overlay">
                    <div className="loading-spinner-container">
                        <div className="loading-spinner"></div>
                        <p>Loading...</p>
                    </div>
                </div>
            )}

            {notification.show && (
                <div className={`notification-toast ${notification.type}`}>
                    <div className="notification-icon">
                        {notification.type === 'success' ? '✓' : '✕'}
                    </div>
                    <div className="notification-message">{notification.message}</div>
                </div>
            )}

            {/* Sidebar */}
            <aside className={`seller-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
                <button
                    className="sidebar-toggle"
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                >
                    {sidebarCollapsed ? '→' : '←'}
                </button>

                <div className="seller-logo">
                    <h2>🏪 {!sidebarCollapsed && shopName}</h2>
                    {!sidebarCollapsed && <p>Seller Dashboard</p>}
                </div>

                <nav className="seller-nav">
                    <button onClick={() => setActiveTab('overview')} className={activeTab === 'overview' ? 'active' : ''}>
                        <span className="nav-icon">📊</span>
                        {!sidebarCollapsed && <span>Sales Overview</span>}
                    </button>
                    <button onClick={() => setActiveTab('plants')} className={activeTab === 'plants' ? 'active' : ''}>
                        <span className="nav-icon">🌱</span>
                        {!sidebarCollapsed && <span>My Plants</span>}
                    </button>
                    <button onClick={() => setActiveTab('orders')} className={activeTab === 'orders' ? 'active' : ''}>
                        <span className="nav-icon">📦</span>
                        {!sidebarCollapsed && <span>Orders</span>}
                    </button>
                    <button onClick={() => setActiveTab('chat')} className={activeTab === 'chat' ? 'active' : ''}>
                        <span className="nav-icon">💬</span>
                        {!sidebarCollapsed && <span>Customer Support</span>}
                    </button>
                    <Link to="/" className="btn-home">
                        <span className="nav-icon">🏠</span>
                        {!sidebarCollapsed && <span>Back to Home</span>}
                    </Link>
                    <button onClick={handleLogout} className="btn-logout">
                        <span className="nav-icon">🚪</span>
                        {!sidebarCollapsed && <span>Logout</span>}
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className={`seller-main ${sidebarCollapsed ? 'expanded' : ''}`}>
                {/* Top Bar */}
                <div className="top-bar">
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search plants, orders..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        <span className="search-icon">🔍</span>
                    </div>
                    <div className="top-bar-actions">
                        <button className="refresh-btn" onClick={loadAllData} disabled={loading}>
                            <span className={loading ? 'spinning' : ''}>🔄</span>
                        </button>
                        <div className="seller-profile">
                            <span className="seller-avatar">👤</span>
                            <span className="seller-name">{sellerName}</span>
                        </div>
                    </div>
                </div>

                {/* Sales Overview Tab */}
                {activeTab === 'overview' && (
                    <div className="overview-section">
                        <div className="section-header">
                            <h1>📊 Sales Analytics Dashboard</h1>
                            <p className="subtitle">Real-time sales performance and revenue insights</p>
                        </div>

                        {/* Key Metrics */}
                        <div className="metrics-grid">
                            <div className="metric-card revenue">
                                <div className="metric-icon">💰</div>
                                <div className="metric-info">
                                    <h3>Total Revenue</h3>
                                    <div className="metric-value">${analytics.totalRevenue?.toFixed(2) || '0.00'}</div>
                                    <div className="metric-growth">All time earnings</div>
                                </div>
                            </div>

                            <div className="metric-card success">
                                <div className="metric-icon">📈</div>
                                <div className="metric-info">
                                    <h3>Today's Revenue</h3>
                                    <div className="metric-value">${analytics.todayRevenue?.toFixed(2) || '0.00'}</div>
                                    <div className="metric-pending">{analytics.todayOrders || 0} orders today</div>
                                </div>
                            </div>

                            <div className="metric-card primary">
                                <div className="metric-icon">🌱</div>
                                <div className="metric-info">
                                    <h3>Active Products</h3>
                                    <div className="metric-value">{analytics.activePlants || 0}</div>
                                    <div className="metric-pending">{analytics.pendingPlants || 0} pending approval</div>
                                </div>
                            </div>

                            <div className="metric-card info">
                                <div className="metric-icon">📦</div>
                                <div className="metric-info">
                                    <h3>Total Orders</h3>
                                    <div className="metric-value">{analytics.totalOrders || 0}</div>
                                    <div className="metric-pending">{analytics.pendingOrders || 0} pending</div>
                                </div>
                            </div>

                            <div className="metric-card warning">
                                <div className="metric-icon">✅</div>
                                <div className="metric-info">
                                    <h3>Delivered Orders</h3>
                                    <div className="metric-value">{analytics.deliveredOrders || 0}</div>
                                    <div className="metric-growth">Successfully completed</div>
                                </div>
                            </div>

                            <div className="metric-card purple">
                                <div className="metric-icon">💵</div>
                                <div className="metric-info">
                                    <h3>Avg Order Value</h3>
                                    <div className="metric-value">${analytics.averageOrderValue?.toFixed(2) || '0.00'}</div>
                                    <div className="metric-info-text">Per order average</div>
                                </div>
                            </div>
                        </div>

                        {/* Revenue Chart Placeholder */}
                        <div className="chart-section">
                            <div className="chart-card">
                                <h3>📈 Revenue Trend (Last 7 Days)</h3>
                                <div className="revenue-bars">
                                    <div className="bar-item">
                                        <div className="bar" style={{height: '60%'}}></div>
                                        <span>Mon</span>
                                    </div>
                                    <div className="bar-item">
                                        <div className="bar" style={{height: '75%'}}></div>
                                        <span>Tue</span>
                                    </div>
                                    <div className="bar-item">
                                        <div className="bar" style={{height: '45%'}}></div>
                                        <span>Wed</span>
                                    </div>
                                    <div className="bar-item">
                                        <div className="bar" style={{height: '90%'}}></div>
                                        <span>Thu</span>
                                    </div>
                                    <div className="bar-item">
                                        <div className="bar" style={{height: '70%'}}></div>
                                        <span>Fri</span>
                                    </div>
                                    <div className="bar-item">
                                        <div className="bar" style={{height: '85%'}}></div>
                                        <span>Sat</span>
                                    </div>
                                    <div className="bar-item">
                                        <div className="bar" style={{height: '95%'}}></div>
                                        <span>Sun</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Orders */}
                        <div className="recent-orders">
                            <h3>🕒 Recent Orders</h3>
                            <div className="orders-list">
                                {orders.slice(0, 5).map(order => (
                                    <div key={order.id} className="order-item">
                                        <div className="order-icon">📦</div>
                                        <div className="order-details">
                                            <p><strong>Order #{order.id}</strong> - {order.userName}</p>
                                            <p className="order-meta">{order.plantName} • ${order.totalAmount} • {order.orderStatus}</p>
                                        </div>
                                        <span className={`status-badge ${order.orderStatus?.toLowerCase().replace('_', '-')}`}>
                                            {order.orderStatus}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Plants Management Tab */}
                {activeTab === 'plants' && (
                    <div className="plants-section">
                        <div className="section-header">
                            <h1>🌱 Plant Inventory Management</h1>
                            <button className="btn-add" onClick={() => setShowPlantForm(true)}>
                                ➕ Add New Plant
                            </button>
                        </div>

                        {showPlantForm && (
                            <div className="form-modal">
                                <div className="form-container">
                                    <h3>Add New Plant</h3>
                                    <form onSubmit={addPlant}>
                                        <div className="form-row">
                                            <input
                                                type="text"
                                                placeholder="Plant Name *"
                                                value={newPlant.name}
                                                onChange={(e) => setNewPlant({...newPlant, name: e.target.value})}
                                                required
                                            />
                                            <input
                                                type="text"
                                                placeholder="Scientific Name"
                                                value={newPlant.scientificName}
                                                onChange={(e) => setNewPlant({...newPlant, scientificName: e.target.value})}
                                            />
                                        </div>

                                        <textarea
                                            placeholder="Description *"
                                            value={newPlant.description}
                                            onChange={(e) => setNewPlant({...newPlant, description: e.target.value})}
                                            required
                                        />

                                        <div className="form-row">
                                            <input
                                                type="number"
                                                placeholder="Price *"
                                                value={newPlant.price}
                                                onChange={(e) => setNewPlant({...newPlant, price: e.target.value})}
                                                required
                                                step="0.01"
                                            />
                                            <input
                                                type="number"
                                                placeholder="Stock Quantity *"
                                                value={newPlant.stockQuantity}
                                                onChange={(e) => setNewPlant({...newPlant, stockQuantity: e.target.value})}
                                                required
                                            />
                                        </div>

                                        <select
                                            value={newPlant.categoryId}
                                            onChange={(e) => setNewPlant({...newPlant, categoryId: e.target.value})}
                                            required
                                        >
                                            <option value="">Select Category *</option>
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                                            ))}
                                        </select>

                                        <textarea
                                            placeholder="Care Instructions"
                                            value={newPlant.careInstructions}
                                            onChange={(e) => setNewPlant({...newPlant, careInstructions: e.target.value})}
                                        />

                                        <div className="form-row">
                                            <select
                                                value={newPlant.sunlightRequirement}
                                                onChange={(e) => setNewPlant({...newPlant, sunlightRequirement: e.target.value})}
                                            >
                                                <option value="Low">Low Sunlight</option>
                                                <option value="Medium">Medium Sunlight</option>
                                                <option value="High">High Sunlight</option>
                                            </select>

                                            <select
                                                value={newPlant.wateringFrequency}
                                                onChange={(e) => setNewPlant({...newPlant, wateringFrequency: e.target.value})}
                                            >
                                                <option value="Daily">Daily</option>
                                                <option value="Weekly">Weekly</option>
                                                <option value="Bi-weekly">Bi-weekly</option>
                                                <option value="Monthly">Monthly</option>
                                            </select>
                                        </div>

                                        <select
                                            value={newPlant.difficulty}
                                            onChange={(e) => setNewPlant({...newPlant, difficulty: e.target.value})}
                                        >
                                            <option value="Easy">Easy</option>
                                            <option value="Medium">Medium</option>
                                            <option value="Hard">Hard</option>
                                        </select>

                                        <div className="image-upload-section">
                                            <label htmlFor="plant-image" className="image-upload-label">
                                                📷 Upload Plant Image
                                            </label>
                                            <input
                                                id="plant-image"
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageUpload}
                                                className="file-input"
                                            />
                                            {imagePreview && (
                                                <div className="image-preview">
                                                    <img src={imagePreview} alt="Preview" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="form-actions">
                                            <button type="submit" className="btn-submit">Add Plant</button>
                                            <button type="button" onClick={() => {
                                                setShowPlantForm(false);
                                                setImagePreview('');
                                            }} className="btn-cancel">Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Plant Name</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Category</th>
                                        <th>Status</th>
                                        <th>Rating</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredPlants.map(plant => (
                                        <tr key={plant.id}>
                                            <td>
                                                <img 
                                                    src={plant.image || '/placeholder-plant.jpg'} 
                                                    alt={plant.name}
                                                    className="plant-thumbnail"
                                                />
                                            </td>
                                            <td>
                                                {editingPlant?.id === plant.id ? (
                                                    <input
                                                        type="text"
                                                        value={editingPlant.name}
                                                        onChange={(e) => setEditingPlant({...editingPlant, name: e.target.value})}
                                                    />
                                                ) : plant.name}
                                            </td>
                                            <td>
                                                {editingPlant?.id === plant.id ? (
                                                    <input
                                                        type="number"
                                                        value={editingPlant.price}
                                                        onChange={(e) => setEditingPlant({...editingPlant, price: e.target.value})}
                                                        step="0.01"
                                                    />
                                                ) : `$${plant.price}`}
                                            </td>
                                            <td>
                                                {editingPlant?.id === plant.id ? (
                                                    <input
                                                        type="number"
                                                        value={editingPlant.stockQuantity}
                                                        onChange={(e) => setEditingPlant({...editingPlant, stockQuantity: e.target.value})}
                                                    />
                                                ) : plant.stockQuantity}
                                            </td>
                                            <td>{plant.categoryName || 'N/A'}</td>
                                            <td>
                                                <span className={`status-badge ${plant.status?.toLowerCase()}`}>
                                                    {plant.status}
                                                </span>
                                            </td>
                                            <td>⭐ {plant.averageRating || 0} ({plant.totalReviews || 0})</td>
                                            <td>
                                                <div className="action-btn-group">
                                                    {editingPlant?.id === plant.id ? (
                                                        <>
                                                            <button onClick={() => updatePlant(editingPlant)} className="btn-action btn-save">
                                                                💾 Save
                                                            </button>
                                                            <button onClick={() => setEditingPlant(null)} className="btn-action btn-cancel">
                                                                ❌
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button onClick={() => setEditingPlant(plant)} className="btn-action btn-edit">
                                                                ✏️ Edit
                                                            </button>
                                                            <button onClick={() => deletePlant(plant.id)} className="btn-action btn-delete">
                                                                🗑️ Delete
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                    <div className="orders-section">
                        <div className="section-header">
                            <h1>📦 Order Management</h1>
                        </div>

                        <div className="stats-bar">
                            <div className="stat-box pending">
                                <span className="stat-label">Pending Orders</span>
                                <span className="stat-number">{analytics.pendingOrders || 0}</span>
                            </div>
                            <div className="stat-box approved">
                                <span className="stat-label">Delivered</span>
                                <span className="stat-number">{analytics.deliveredOrders || 0}</span>
                            </div>
                            <div className="stat-box">
                                <span className="stat-label">Total Orders</span>
                                <span className="stat-number">{analytics.totalOrders || 0}</span>
                            </div>
                        </div>

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Plant</th>
                                        <th>Quantity</th>
                                        <th>Amount</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredOrders.map(order => (
                                        <tr key={order.id}>
                                            <td>#{order.id}</td>
                                            <td>{order.userName}</td>
                                            <td>{order.plantName}</td>
                                            <td>{order.quantity}</td>
                                            <td>${order.totalAmount}</td>
                                            <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                                            <td>
                                                <select
                                                    value={order.orderStatus}
                                                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                    className="status-select"
                                                >
                                                    <option value="ORDER_RECEIVED">Order Received</option>
                                                    <option value="PACKED">Packed</option>
                                                    <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                                                    <option value="DELIVERED">Delivered</option>
                                                    <option value="CANCELLED">Cancelled</option>
                                                </select>
                                            </td>
                                            <td>
                                                <button onClick={() => openChat(order)} className="btn-action btn-chat">
                                                    💬 Chat
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Customer Support Tab */}
                {activeTab === 'chat' && (
                    <div className="chat-section">
                        <div className="section-header">
                            <h1>💬 Customer Support</h1>
                            <p className="subtitle">Manage customer inquiries and order messages</p>
                        </div>

                        <div className="chat-list">
                            {orders.map(order => (
                                <div key={order.id} className="chat-card">
                                    <div className="chat-header">
                                        <div>
                                            <h4>Order #{order.id} - {order.userName}</h4>
                                            <p>{order.plantName} • {order.orderStatus}</p>
                                        </div>
                                        <button onClick={() => openChat(order)} className="btn-reply">
                                            💬 Reply
                                        </button>
                                    </div>
                                    {order.adminMessage && (
                                        <div className="previous-message">
                                            <p><strong>Previous Message:</strong></p>
                                            <p>{order.adminMessage}</p>
                                            <small>{new Date(order.messageDate).toLocaleString()}</small>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            {/* Chat Modal */}
            {showChatModal && selectedOrder && (
                <div className="form-modal">
                    <div className="form-container chat-modal">
                        <h3>💬 Send Message to {selectedOrder.userName}</h3>
                        <div className="order-info">
                            <p><strong>Order ID:</strong> #{selectedOrder.id}</p>
                            <p><strong>Product:</strong> {selectedOrder.plantName}</p>
                            <p><strong>Status:</strong> {selectedOrder.orderStatus}</p>
                        </div>
                        <textarea
                            placeholder="Type your message to the customer..."
                            value={chatMessage}
                            onChange={(e) => setChatMessage(e.target.value)}
                            rows="6"
                        />
                        <div className="form-actions">
                            <button onClick={sendMessage} className="btn-submit">📤 Send Message</button>
                            <button onClick={() => setShowChatModal(false)} className="btn-cancel">Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default SellerDashboard;
