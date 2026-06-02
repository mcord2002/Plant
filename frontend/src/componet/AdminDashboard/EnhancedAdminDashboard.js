import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './EnhancedAdminDashboard.css';

function EnhancedAdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });
    
    // State for all entities
    const [admins, setAdmins] = useState([]);
    const [users, setUsers] = useState([]);
    const [sellers, setSellers] = useState([]);
    const [plants, setPlants] = useState([]);
    const [orders, setOrders] = useState([]);
    const [categories, setCategories] = useState([]);
    const [blogs, setBlogs] = useState([]);
    const [promoCodes, setPromoCodes] = useState([]);
    const [analytics, setAnalytics] = useState({});
    
    // Form states
    const [newAdmin, setNewAdmin] = useState({ username: '', email: '', password: '', role: 'ADMIN' });
    const [newSeller, setNewSeller] = useState({ name: '', email: '', phone: '', shopName: '', address: '', password: '', status: 'APPROVED' });
    const [newPlant, setNewPlant] = useState({ 
        name: '', scientificName: '', description: '', price: '', stockQuantity: '', 
        categoryId: '', sellerId: '', careInstructions: '', sunlightRequirement: 'Medium', 
        wateringFrequency: 'Weekly', difficulty: 'Easy', image: '', status: 'APPROVED' 
    });
    const [newCategory, setNewCategory] = useState({ name: '', description: '', image: '' });
    const [newPromoCode, setNewPromoCode] = useState({ 
        code: '', description: '', discountPercentage: '', discountAmount: '', 
        minOrderAmount: '', validFrom: '', validUntil: '', isActive: true, usageLimit: '' 
    });
    const [editingUser, setEditingUser] = useState(null);
    const [editingSeller, setEditingSeller] = useState(null);
    const [editingPlant, setEditingPlant] = useState(null);
    const [editingCategory, setEditingCategory] = useState(null);
    const [editingPromoCode, setEditingPromoCode] = useState(null);
    const [newBlog, setNewBlog] = useState({ title: '', content: '', author: 'Admin', category: 'Care Tips' });
    const [editingBlog, setEditingBlog] = useState(null);
    const [orderMessage, setOrderMessage] = useState({});
    const [orderStatus, setOrderStatus] = useState({});
    const [imagePreview, setImagePreview] = useState('');

    // Modals
    const [showAdminForm, setShowAdminForm] = useState(false);
    const [showSellerForm, setShowSellerForm] = useState(false);
    const [showPlantForm, setShowPlantForm] = useState(false);
    const [showCategoryForm, setShowCategoryForm] = useState(false);
    const [showPromoCodeForm, setShowPromoCodeForm] = useState(false);
    const [showBlogForm, setShowBlogForm] = useState(false);

    useEffect(() => {
        loadAllData();
        // Auto-refresh data every 30 seconds
        const interval = setInterval(loadAllData, 30000);
        return () => clearInterval(interval);
    }, []);

    // Show notification helper
    const showNotification = (message, type = 'success') => {
        setNotification({ show: true, message, type });
        setTimeout(() => {
            setNotification({ show: false, message: '', type: '' });
        }, 3000);
    };

    const loadAllData = async () => {
        setLoading(true);
        try {
            const [adminsRes, usersRes, sellersRes, plantsRes, ordersRes, categoriesRes, blogsRes, promoRes, analyticsRes] = await Promise.all([
                axios.get('http://localhost:8080/admin/all'),
                axios.get('http://localhost:8080/user'),
                axios.get('http://localhost:8080/seller/all'),
                axios.get('http://localhost:8080/plant/all'),
                axios.get('http://localhost:8080/order/all'),
                axios.get('http://localhost:8080/category/all'),
                axios.get('http://localhost:8080/blog/all'),
                axios.get('http://localhost:8080/promo/all'),
                axios.get('http://localhost:8080/admin/analytics')
            ]);
            
            setAdmins(adminsRes.data);
            setUsers(usersRes.data);
            setSellers(sellersRes.data);
            setPlants(plantsRes.data);
            setOrders(ordersRes.data);
            setCategories(categoriesRes.data);
            setBlogs(blogsRes.data);
            setPromoCodes(promoRes.data);
            setAnalytics(analyticsRes.data);
            setSellers(sellersRes.data);
            setPlants(plantsRes.data);
            setOrders(ordersRes.data);
            setCategories(categoriesRes.data);
            setBlogs(blogsRes.data);
            setAnalytics(analyticsRes.data);
        } catch (error) {
            console.error('Error loading data:', error);
            showNotification('Error loading dashboard data', 'error');
        } finally {
            setLoading(false);
        }
    };

    // Admin Management Functions
    const registerAdmin = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/admin/register', newAdmin);
            showNotification('Admin registered successfully!', 'success');
            setNewAdmin({ username: '', email: '', password: '', role: 'ADMIN' });
            setShowAdminForm(false);
            loadAllData();
        } catch (error) {
            console.error('Error registering admin:', error);
            showNotification('Error registering admin', 'error');
        }
    };

    const deleteAdmin = async (id) => {
        if (window.confirm('Are you sure you want to delete this admin?')) {
            try {
                await axios.delete(`http://localhost:8080/admin/${id}`);
                showNotification('Admin deleted successfully!', 'success');
                loadAllData();
            } catch (error) {
                console.error('Error deleting admin:', error);
                showNotification('Error deleting admin', 'error');
            }
        }
    };

    // Seller Management Functions
    const registerSeller = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/seller/register', newSeller);
            showNotification('Seller registered successfully!', 'success');
            setNewSeller({ name: '', email: '', phone: '', shopName: '', address: '', password: '', status: 'APPROVED' });
            setShowSellerForm(false);
            loadAllData();
        } catch (error) {
            console.error('Error registering seller:', error);
            showNotification('Error registering seller', 'error');
        }
    };

    // User Management Functions
    const updateUser = async (user) => {
        try {
            await axios.put(`http://localhost:8080/user/${user.id}`, user);
            showNotification('User updated successfully!', 'success');
            setEditingUser(null);
            loadAllData();
        } catch (error) {
            console.error('Error updating user:', error);
            alert('Error updating user');
        }
    };

    const deleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await axios.delete(`http://localhost:8080/user/${id}`);
                alert('User deleted successfully!');
                loadAllData();
            } catch (error) {
                console.error('Error deleting user:', error);
                alert('Error deleting user');
            }
        }
    };

    // Seller Management Functions
    const approveSeller = async (id) => {
        try {
            await axios.put(`http://localhost:8080/seller/${id}/status`, { status: 'APPROVED' });
            alert('Seller approved successfully!');
            loadAllData();
        } catch (error) {
            console.error('Error approving seller:', error);
            alert('Error approving seller');
        }
    };

    const updateSeller = async (seller) => {
        try {
            await axios.put(`http://localhost:8080/seller/${seller.id}`, seller);
            alert('Seller updated successfully!');
            setEditingSeller(null);
            loadAllData();
        } catch (error) {
            console.error('Error updating seller:', error);
            alert('Error updating seller');
        }
    };

    const deleteSeller = async (id) => {
        if (window.confirm('Are you sure you want to delete this seller?')) {
            try {
                await axios.delete(`http://localhost:8080/seller/${id}`);
                alert('Seller deleted successfully!');
                loadAllData();
            } catch (error) {
                console.error('Error deleting seller:', error);
                alert('Error deleting seller');
            }
        }
    };

    // Plant Management Functions
    const handleImageUpload = async (e, type = 'plant') => {
        const file = e.target.files[0];
        if (!file) return;

        // Show preview using base64
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
            if (type === 'plant') {
                setNewPlant({ ...newPlant, image: reader.result });
            } else if (type === 'category') {
                setNewCategory({ ...newCategory, image: reader.result });
            }
        };
        reader.readAsDataURL(file);
    };

    const addPlant = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/plant/add', newPlant);
            showNotification('Plant added successfully!', 'success');
            setNewPlant({ 
                name: '', scientificName: '', description: '', price: '', stockQuantity: '', 
                categoryId: '', sellerId: '', careInstructions: '', sunlightRequirement: 'Medium', 
                wateringFrequency: 'Weekly', difficulty: 'Easy', image: '', status: 'APPROVED' 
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

    // Category Management Functions
    const addCategory = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/category/create', newCategory);
            showNotification('Category created successfully!', 'success');
            setNewCategory({ name: '', description: '', image: '' });
            setImagePreview('');
            setShowCategoryForm(false);
            loadAllData();
        } catch (error) {
            console.error('Error creating category:', error);
            showNotification('Error creating category', 'error');
        }
    };

    const updateCategory = async (category) => {
        try {
            await axios.put(`http://localhost:8080/category/${category.id}`, category);
            showNotification('Category updated successfully!', 'success');
            setEditingCategory(null);
            loadAllData();
        } catch (error) {
            console.error('Error updating category:', error);
            showNotification('Error updating category', 'error');
        }
    };

    const deleteCategory = async (id) => {
        if (window.confirm('Are you sure you want to delete this category? This may affect associated plants.')) {
            try {
                await axios.delete(`http://localhost:8080/category/${id}`);
                showNotification('Category deleted successfully!', 'success');
                loadAllData();
            } catch (error) {
                console.error('Error deleting category:', error);
                showNotification('Error deleting category', 'error');
            }
        }
    };

    // Promo Code Management Functions
    const addPromoCode = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/promo/create', {
                ...newPromoCode,
                discountPercentage: newPromoCode.discountPercentage ? parseFloat(newPromoCode.discountPercentage) : null,
                discountAmount: newPromoCode.discountAmount ? parseFloat(newPromoCode.discountAmount) : null,
                minOrderAmount: newPromoCode.minOrderAmount ? parseFloat(newPromoCode.minOrderAmount) : null,
                usageLimit: newPromoCode.usageLimit ? parseInt(newPromoCode.usageLimit) : null,
                usedCount: 0
            });
            showNotification('Promo code created successfully!', 'success');
            setNewPromoCode({ 
                code: '', description: '', discountPercentage: '', discountAmount: '', 
                minOrderAmount: '', validFrom: '', validUntil: '', isActive: true, usageLimit: '' 
            });
            setShowPromoCodeForm(false);
            loadAllData();
        } catch (error) {
            console.error('Error creating promo code:', error);
            showNotification('Error creating promo code', 'error');
        }
    };

    const updatePromoCode = async (promoCode) => {
        try {
            await axios.put(`http://localhost:8080/promo/${promoCode.id}`, promoCode);
            showNotification('Promo code updated successfully!', 'success');
            setEditingPromoCode(null);
            loadAllData();
        } catch (error) {
            console.error('Error updating promo code:', error);
            showNotification('Error updating promo code', 'error');
        }
    };

    const deletePromoCode = async (id) => {
        if (window.confirm('Are you sure you want to delete this promo code?')) {
            try {
                await axios.delete(`http://localhost:8080/promo/${id}`);
                showNotification('Promo code deleted successfully!', 'success');
                loadAllData();
            } catch (error) {
                console.error('Error deleting promo code:', error);
                showNotification('Error deleting promo code', 'error');
            }
        }
    };

    const togglePromoStatus = async (id, currentStatus) => {
        try {
            const promo = promoCodes.find(p => p.id === id);
            await axios.put(`http://localhost:8080/promo/${id}`, {
                ...promo,
                isActive: !currentStatus
            });
            showNotification(`Promo code ${!currentStatus ? 'activated' : 'deactivated'}!`, 'success');
            loadAllData();
        } catch (error) {
            console.error('Error toggling promo status:', error);
            showNotification('Error updating promo status', 'error');
        }
    };

    // Product Approval Functions
    const approvePlant = async (id) => {
        try {
            await axios.put(`http://localhost:8080/plant/${id}/status`, { status: 'APPROVED' });
            alert('Plant approved successfully!');
            loadAllData();
        } catch (error) {
            console.error('Error approving plant:', error);
            alert('Error approving plant');
        }
    };

    const rejectPlant = async (id) => {
        try {
            await axios.put(`http://localhost:8080/plant/${id}/status`, { status: 'REJECTED' });
            alert('Plant rejected!');
            loadAllData();
        } catch (error) {
            console.error('Error rejecting plant:', error);
        }
    };

    // Blog Management Functions
    const createBlog = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/blog/create', {
                ...newBlog,
                publishDate: new Date().toISOString()
            });
            alert('Blog created successfully!');
            setNewBlog({ title: '', content: '', author: 'Admin', category: 'Care Tips' });
            setShowBlogForm(false);
            loadAllData();
        } catch (error) {
            console.error('Error creating blog:', error);
            alert('Error creating blog');
        }
    };

    const updateBlog = async (blog) => {
        try {
            await axios.put(`http://localhost:8080/blog/${blog.id}`, blog);
            alert('Blog updated successfully!');
            setEditingBlog(null);
            loadAllData();
        } catch (error) {
            console.error('Error updating blog:', error);
            alert('Error updating blog');
        }
    };

    const deleteBlog = async (id) => {
        if (window.confirm('Are you sure you want to delete this blog?')) {
            try {
                await axios.delete(`http://localhost:8080/blog/${id}`);
                alert('Blog deleted successfully!');
                loadAllData();
            } catch (error) {
                console.error('Error deleting blog:', error);
                alert('Error deleting blog');
            }
        }
    };

    // Order Management Functions
    const updateOrderStatus = async (orderId, status) => {
        try {
            await axios.put(`http://localhost:8080/order/${orderId}/status`, { status });
            alert('Order status updated!');
            loadAllData();
        } catch (error) {
            console.error('Error updating order status:', error);
            alert('Error updating order status');
        }
    };

    const replyToOrder = async (orderId) => {
        const message = orderMessage[orderId];
        if (!message || message.trim() === '') {
            alert('Please enter a message');
            return;
        }
        
        try {
            await axios.put(`http://localhost:8080/order/${orderId}/message`, { message });
            alert('Message sent to customer!');
            setOrderMessage({ ...orderMessage, [orderId]: '' });
            loadAllData();
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Error sending message');
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={`admin-container ${darkMode ? 'dark-mode' : ''}`}>
            {/* Loading Overlay */}
            {loading && (
                <div className="loading-overlay">
                    <div className="loading-spinner-container">
                        <div className="loading-spinner"></div>
                        <p>Loading...</p>
                    </div>
                </div>
            )}

            {/* Notification Toast */}
            {notification.show && (
                <div className={`notification-toast ${notification.type}`}>
                    <div className="notification-icon">
                        {notification.type === 'success' ? '✓' : '✕'}
                    </div>
                    <div className="notification-message">{notification.message}</div>
                </div>
            )}

            {/* Sidebar Navigation */}
            <aside className={`admin-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
                <button 
                    className="sidebar-toggle"
                    onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                >
                    {sidebarCollapsed ? '→' : '←'}
                </button>
                
                <div className="admin-logo">
                    <h2>🌿 {!sidebarCollapsed && 'FLORANEST'}</h2>
                    {!sidebarCollapsed && <p>Admin Control Panel</p>}
                </div>
                <nav className="admin-nav">
                    <button onClick={() => setActiveTab('overview')} className={activeTab === 'overview' ? 'active' : ''}>
                        <span className="nav-icon">📊</span>
                        {!sidebarCollapsed && <span>Analytics Dashboard</span>}
                    </button>
                    <button onClick={() => setActiveTab('admins')} className={activeTab === 'admins' ? 'active' : ''}>
                        <span className="nav-icon">👨‍💼</span>
                        {!sidebarCollapsed && <span>Admin Management</span>}
                    </button>
                    <button onClick={() => setActiveTab('users')} className={activeTab === 'users' ? 'active' : ''}>
                        <span className="nav-icon">👥</span>
                        {!sidebarCollapsed && <span>User Management</span>}
                    </button>
                    <button onClick={() => setActiveTab('sellers')} className={activeTab === 'sellers' ? 'active' : ''}>
                        <span className="nav-icon">🏪</span>
                        {!sidebarCollapsed && <span>Seller Management</span>}
                    </button>
                    <button onClick={() => setActiveTab('plants')} className={activeTab === 'plants' ? 'active' : ''}>
                        <span className="nav-icon">🌿</span>
                        {!sidebarCollapsed && <span>Plants Management</span>}
                    </button>
                    <button onClick={() => setActiveTab('products')} className={activeTab === 'products' ? 'active' : ''}>
                        <span className="nav-icon">🌱</span>
                        {!sidebarCollapsed && <span>Product Approval</span>}
                    </button>
                    <button onClick={() => setActiveTab('orders')} className={activeTab === 'orders' ? 'active' : ''}>
                        <span className="nav-icon">📦</span>
                        {!sidebarCollapsed && <span>Order Tracking</span>}
                    </button>
                    <button onClick={() => setActiveTab('blogs')} className={activeTab === 'blogs' ? 'active' : ''}>
                        <span className="nav-icon">📝</span>
                        {!sidebarCollapsed && <span>Blog Management</span>}
                    </button>
                    <button onClick={() => setActiveTab('categories')} className={activeTab === 'categories' ? 'active' : ''}>
                        <span className="nav-icon">📁</span>
                        {!sidebarCollapsed && <span>Categories</span>}
                    </button>
                    <button onClick={() => setActiveTab('promo')} className={activeTab === 'promo' ? 'active' : ''}>
                        <span className="nav-icon">🎁</span>
                        {!sidebarCollapsed && <span>Promo Codes</span>}
                    </button>
                    <Link to="/" className="btn-home">
                        <span className="nav-icon">🏠</span>
                        {!sidebarCollapsed && <span>Back to Home</span>}
                    </Link>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className={`admin-main ${sidebarCollapsed ? 'expanded' : ''}`}>
                {/* Top Bar with Search */}
                <div className="top-bar">
                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Search anything..."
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
                        <div className="admin-profile">
                            <span className="admin-avatar">👤</span>
                            <span className="admin-name">{localStorage.getItem('adminUsername') || 'Admin'}</span>
                        </div>
                    </div>
                </div>

                {/* ANALYTICS DASHBOARD TAB */}
                {activeTab === 'overview' && (
                    <div className="analytics-section">
                        <div className="admin-header">
                            <h1>📊 Site Analytics Dashboard</h1>
                            <p className="subtitle">Real-time platform statistics and insights</p>
                        </div>

                        {/* Key Metrics Cards */}
                        <div className="metrics-grid">
                            <div className="metric-card primary">
                                <div className="metric-icon">👥</div>
                                <div className="metric-info">
                                    <h3>Total Users</h3>
                                    <p className="metric-value">{analytics.totalUsers || 0}</p>
                                    <span className="metric-growth">+15% this month</span>
                                </div>
                            </div>
                            <div className="metric-card success">
                                <div className="metric-icon">🏪</div>
                                <div className="metric-info">
                                    <h3>Active Sellers</h3>
                                    <p className="metric-value">{analytics.approvedSellers || 0}</p>
                                    <span className="metric-growth">+22% this month</span>
                                </div>
                            </div>
                            <div className="metric-card warning">
                                <div className="metric-icon">🌱</div>
                                <div className="metric-info">
                                    <h3>Total Products</h3>
                                    <p className="metric-value">{analytics.totalPlants || 0}</p>
                                    <span className="metric-pending">{analytics.pendingPlants || 0} pending approval</span>
                                </div>
                            </div>
                            <div className="metric-card info">
                                <div className="metric-icon">📦</div>
                                <div className="metric-info">
                                    <h3>Total Orders</h3>
                                    <p className="metric-value">{analytics.totalOrders || 0}</p>
                                    <span className="metric-growth">+35% this month</span>
                                </div>
                            </div>
                            <div className="metric-card revenue">
                                <div className="metric-icon">💰</div>
                                <div className="metric-info">
                                    <h3>Total Revenue</h3>
                                    <p className="metric-value">${(analytics.totalRevenue || 0).toFixed(2)}</p>
                                    <span className="metric-growth">+42% this month</span>
                                </div>
                            </div>
                            <div className="metric-card blog">
                                <div className="metric-icon">📝</div>
                                <div className="metric-info">
                                    <h3>Blog Posts</h3>
                                    <p className="metric-value">{analytics.totalBlogs || 0}</p>
                                    <span className="metric-info-text">Active content</span>
                                </div>
                            </div>
                        </div>

                        {/* Charts Section */}
                        <div className="charts-section">
                            <div className="chart-card">
                                <h3>📈 Platform Growth</h3>
                                <div className="growth-bars">
                                    <div className="growth-item">
                                        <span>Users</span>
                                        <div className="progress-bar">
                                            <div className="progress" style={{width: '75%'}}></div>
                                        </div>
                                        <span className="percentage">75%</span>
                                    </div>
                                    <div className="growth-item">
                                        <span>Sellers</span>
                                        <div className="progress-bar">
                                            <div className="progress" style={{width: '60%'}}></div>
                                        </div>
                                        <span className="percentage">60%</span>
                                    </div>
                                    <div className="growth-item">
                                        <span>Products</span>
                                        <div className="progress-bar">
                                            <div className="progress" style={{width: '85%'}}></div>
                                        </div>
                                        <span className="percentage">85%</span>
                                    </div>
                                    <div className="growth-item">
                                        <span>Orders</span>
                                        <div className="progress-bar">
                                            <div className="progress" style={{width: '92%'}}></div>
                                        </div>
                                        <span className="percentage">92%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="chart-card">
                                <h3>⚡ Quick Stats</h3>
                                <div className="quick-stats">
                                    <div className="stat-item">
                                        <span className="stat-label">Pending Approvals</span>
                                        <span className="stat-value warning">{(analytics.pendingSellers || 0) + (analytics.pendingPlants || 0)}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Active Orders</span>
                                        <span className="stat-value info">{analytics.pendingOrders || 0}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Completed Orders</span>
                                        <span className="stat-value success">{analytics.deliveredOrders || 0}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Avg Order Value</span>
                                        <span className="stat-value">${analytics.totalOrders > 0 ? ((analytics.totalRevenue || 0) / analytics.totalOrders).toFixed(2) : '0.00'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="recent-activity">
                            <h3>🕒 Recent Orders</h3>
                            <div className="activity-list">
                                {analytics.recentOrders && analytics.recentOrders.slice(0, 5).map(order => (
                                    <div key={order.id} className="activity-item">
                                        <div className="activity-icon">📦</div>
                                        <div className="activity-details">
                                            <p><strong>Order #{order.id}</strong> - {order.userName}</p>
                                            <p className="activity-meta">${order.finalAmount} • {formatDate(order.orderDate)}</p>
                                        </div>
                                        <span className={`status-badge ${order.orderStatus.toLowerCase().replace(' ', '-')}`}>
                                            {order.orderStatus}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ADMIN MANAGEMENT TAB */}
                {activeTab === 'admins' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>👨‍💼 Admin Management</h1>
                            <button onClick={() => setShowAdminForm(!showAdminForm)} className="btn-add">
                                + Register New Admin
                            </button>
                        </div>

                        {showAdminForm && (
                            <div className="form-modal">
                                <div className="form-container">
                                    <h3>Register New Admin</h3>
                                    <form onSubmit={registerAdmin}>
                                        <input
                                            type="text"
                                            placeholder="Username"
                                            value={newAdmin.username}
                                            onChange={(e) => setNewAdmin({...newAdmin, username: e.target.value})}
                                            required
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email"
                                            value={newAdmin.email}
                                            onChange={(e) => setNewAdmin({...newAdmin, email: e.target.value})}
                                            required
                                        />
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            value={newAdmin.password}
                                            onChange={(e) => setNewAdmin({...newAdmin, password: e.target.value})}
                                            required
                                        />
                                        <select
                                            value={newAdmin.role}
                                            onChange={(e) => setNewAdmin({...newAdmin, role: e.target.value})}
                                        >
                                            <option value="ADMIN">Admin</option>
                                            <option value="SUPER_ADMIN">Super Admin</option>
                                        </select>
                                        <div className="form-actions">
                                            <button type="submit" className="btn-submit">Register Admin</button>
                                            <button type="button" onClick={() => setShowAdminForm(false)} className="btn-cancel">Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Role</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {admins.map(admin => (
                                        <tr key={admin.id}>
                                            <td>{admin.id}</td>
                                            <td>{admin.username}</td>
                                            <td>{admin.email}</td>
                                            <td><span className="role-badge">{admin.role}</span></td>
                                            <td>
                                                <button onClick={() => deleteAdmin(admin.id)} className="btn-delete">
                                                    🗑️ Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* USER MANAGEMENT TAB */}
                {activeTab === 'users' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>👥 User Management</h1>
                            <p className="subtitle">View, update, and manage user accounts</p>
                        </div>

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Wallet Balance</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(user => (
                                        <tr key={user.id}>
                                            {editingUser && editingUser.id === user.id ? (
                                                <>
                                                    <td>{user.id}</td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingUser.name}
                                                            onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="email"
                                                            value={editingUser.email}
                                                            onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingUser.phone || ''}
                                                            onChange={(e) => setEditingUser({...editingUser, phone: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>${editingUser.walletBalance || 0}</td>
                                                    <td>
                                                        <button onClick={() => updateUser(editingUser)} className="btn-save">💾 Save</button>
                                                        <button onClick={() => setEditingUser(null)} className="btn-cancel">❌</button>
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td>{user.id}</td>
                                                    <td>{user.name}</td>
                                                    <td>{user.email}</td>
                                                    <td>{user.phone || 'N/A'}</td>
                                                    <td>${user.walletBalance || 0}</td>
                                                    <td>
                                                        <button onClick={() => setEditingUser(user)} className="btn-edit">✏️ Edit</button>
                                                        <button onClick={() => deleteUser(user.id)} className="btn-delete">🗑️ Delete</button>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* SELLER MANAGEMENT TAB */}
                {activeTab === 'sellers' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>🏪 Seller Management</h1>
                            <button className="btn-add" onClick={() => setShowSellerForm(true)}>
                                ➕ Add New Seller
                            </button>
                        </div>

                        {showSellerForm && (
                            <div className="form-modal">
                                <div className="form-container">
                                    <h3>Register New Seller</h3>
                                    <form onSubmit={registerSeller}>
                                        <input
                                            type="text"
                                            placeholder="Seller Name *"
                                            value={newSeller.name}
                                            onChange={(e) => setNewSeller({...newSeller, name: e.target.value})}
                                            required
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email *"
                                            value={newSeller.email}
                                            onChange={(e) => setNewSeller({...newSeller, email: e.target.value})}
                                            required
                                        />
                                        <input
                                            type="text"
                                            placeholder="Phone Number *"
                                            value={newSeller.phone}
                                            onChange={(e) => setNewSeller({...newSeller, phone: e.target.value})}
                                            required
                                        />
                                        <input
                                            type="text"
                                            placeholder="Shop Name *"
                                            value={newSeller.shopName}
                                            onChange={(e) => setNewSeller({...newSeller, shopName: e.target.value})}
                                            required
                                        />
                                        <input
                                            type="text"
                                            placeholder="Business Address *"
                                            value={newSeller.address}
                                            onChange={(e) => setNewSeller({...newSeller, address: e.target.value})}
                                            required
                                        />
                                        <input
                                            type="password"
                                            placeholder="Password *"
                                            value={newSeller.password}
                                            onChange={(e) => setNewSeller({...newSeller, password: e.target.value})}
                                            required
                                        />
                                        <select
                                            value={newSeller.status}
                                            onChange={(e) => setNewSeller({...newSeller, status: e.target.value})}
                                        >
                                            <option value="PENDING">Pending Approval</option>
                                            <option value="APPROVED">Approved</option>
                                            <option value="REJECTED">Rejected</option>
                                        </select>
                                        <div className="form-actions">
                                            <button type="submit" className="btn-submit">Register Seller</button>
                                            <button type="button" onClick={() => setShowSellerForm(false)} className="btn-cancel">Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className="stats-bar">
                            <div className="stat-box">
                                <span className="stat-label">Total Sellers</span>
                                <span className="stat-number">{sellers.length}</span>
                            </div>
                            <div className="stat-box pending">
                                <span className="stat-label">Pending Approval</span>
                                <span className="stat-number">{sellers.filter(s => s.status === 'PENDING').length}</span>
                            </div>
                            <div className="stat-box approved">
                                <span className="stat-label">Approved</span>
                                <span className="stat-number">{sellers.filter(s => s.status === 'APPROVED').length}</span>
                            </div>
                        </div>

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Shop Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Status</th>
                                        <th>Revenue</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sellers.map(seller => (
                                        <tr key={seller.id}>
                                            {editingSeller && editingSeller.id === seller.id ? (
                                                <>
                                                    <td>{seller.id}</td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingSeller.name}
                                                            onChange={(e) => setEditingSeller({...editingSeller, name: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingSeller.shopName}
                                                            onChange={(e) => setEditingSeller({...editingSeller, shopName: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="email"
                                                            value={editingSeller.email}
                                                            onChange={(e) => setEditingSeller({...editingSeller, email: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingSeller.phone || ''}
                                                            onChange={(e) => setEditingSeller({...editingSeller, phone: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td><span className={`status-badge ${seller.status.toLowerCase()}`}>{seller.status}</span></td>
                                                    <td>${seller.revenue || 0}</td>
                                                    <td>
                                                        <button onClick={() => updateSeller(editingSeller)} className="btn-save">💾 Save</button>
                                                        <button onClick={() => setEditingSeller(null)} className="btn-cancel">❌</button>
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td>{seller.id}</td>
                                                    <td>{seller.name}</td>
                                                    <td>{seller.shopName}</td>
                                                    <td>{seller.email}</td>
                                                    <td>{seller.phone || 'N/A'}</td>
                                                    <td><span className={`status-badge ${seller.status.toLowerCase()}`}>{seller.status}</span></td>
                                                    <td>${seller.revenue || 0}</td>
                                                    <td>
                                                        {seller.status === 'PENDING' && (
                                                            <button onClick={() => approveSeller(seller.id)} className="btn-approve">
                                                                ✅ Approve
                                                            </button>
                                                        )}
                                                        <button onClick={() => setEditingSeller(seller)} className="btn-edit">✏️ Edit</button>
                                                        <button onClick={() => deleteSeller(seller.id)} className="btn-delete">🗑️ Delete</button>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* PLANTS MANAGEMENT TAB */}
                {activeTab === 'plants' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>🌿 Plants Management</h1>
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

                                        <div className="form-row">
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

                                            <select
                                                value={newPlant.sellerId}
                                                onChange={(e) => setNewPlant({...newPlant, sellerId: e.target.value})}
                                                required
                                            >
                                                <option value="">Select Seller *</option>
                                                {sellers.filter(s => s.status === 'APPROVED').map(seller => (
                                                    <option key={seller.id} value={seller.id}>{seller.shopName}</option>
                                                ))}
                                            </select>
                                        </div>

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

                                        <select
                                            value={newPlant.status}
                                            onChange={(e) => setNewPlant({...newPlant, status: e.target.value})}
                                        >
                                            <option value="PENDING">Pending</option>
                                            <option value="APPROVED">Approved</option>
                                            <option value="REJECTED">Rejected</option>
                                        </select>

                                        <div className="image-upload-section">
                                            <label htmlFor="plant-image" className="image-upload-label">
                                                📷 Upload Plant Image
                                            </label>
                                            <input
                                                id="plant-image"
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => handleImageUpload(e, 'plant')}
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

                        <div className="stats-bar">
                            <div className="stat-box">
                                <span className="stat-label">Total Plants</span>
                                <span className="stat-number">{plants.length}</span>
                            </div>
                            <div className="stat-box pending">
                                <span className="stat-label">Pending Approval</span>
                                <span className="stat-number">{plants.filter(p => p.status === 'PENDING').length}</span>
                            </div>
                            <div className="stat-box approved">
                                <span className="stat-label">Approved</span>
                                <span className="stat-number">{plants.filter(p => p.status === 'APPROVED').length}</span>
                            </div>
                        </div>

                        <div className="table-container">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Image</th>
                                        <th>Plant Name</th>
                                        <th>Seller</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Category</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {plants.map(plant => (
                                        <tr key={plant.id}>
                                            {editingPlant && editingPlant.id === plant.id ? (
                                                <>
                                                    <td>{plant.id}</td>
                                                    <td>
                                                        <img 
                                                            src={plant.image || '/placeholder-plant.jpg'} 
                                                            alt={plant.name}
                                                            className="plant-thumbnail"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingPlant.name}
                                                            onChange={(e) => setEditingPlant({...editingPlant, name: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>{plant.sellerName || 'N/A'}</td>
                                                    <td>
                                                        <input
                                                            type="number"
                                                            value={editingPlant.price}
                                                            onChange={(e) => setEditingPlant({...editingPlant, price: e.target.value})}
                                                            className="inline-edit"
                                                            step="0.01"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="number"
                                                            value={editingPlant.stockQuantity}
                                                            onChange={(e) => setEditingPlant({...editingPlant, stockQuantity: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>{plant.categoryName || 'N/A'}</td>
                                                    <td>
                                                        <select
                                                            value={editingPlant.status}
                                                            onChange={(e) => setEditingPlant({...editingPlant, status: e.target.value})}
                                                            className="status-select"
                                                        >
                                                            <option value="PENDING">Pending</option>
                                                            <option value="APPROVED">Approved</option>
                                                            <option value="REJECTED">Rejected</option>
                                                        </select>
                                                    </td>
                                                    <td>
                                                        <button onClick={() => updatePlant(editingPlant)} className="btn-action btn-save">💾 Save</button>
                                                        <button onClick={() => setEditingPlant(null)} className="btn-action btn-cancel">❌</button>
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td>{plant.id}</td>
                                                    <td>
                                                        <img 
                                                            src={plant.image || '/placeholder-plant.jpg'} 
                                                            alt={plant.name}
                                                            className="plant-thumbnail"
                                                        />
                                                    </td>
                                                    <td>{plant.name}</td>
                                                    <td>{plant.sellerName || 'N/A'}</td>
                                                    <td>${plant.price}</td>
                                                    <td>{plant.stockQuantity}</td>
                                                    <td>{plant.categoryName || 'N/A'}</td>
                                                    <td><span className={`status-badge ${plant.status?.toLowerCase()}`}>{plant.status}</span></td>
                                                    <td>
                                                        <div className="action-btn-group">
                                                            <button onClick={() => setEditingPlant(plant)} className="btn-action btn-edit">✏️ Edit</button>
                                                            <button onClick={() => deletePlant(plant.id)} className="btn-action btn-delete">🗑️ Delete</button>
                                                        </div>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* PRODUCT APPROVAL TAB */}
                {activeTab === 'products' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>🌱 Product Approval</h1>
                            <p className="subtitle">Review and approve seller products</p>
                        </div>

                        <div className="stats-bar">
                            <div className="stat-box">
                                <span className="stat-label">Total Products</span>
                                <span className="stat-number">{plants.length}</span>
                            </div>
                            <div className="stat-box pending">
                                <span className="stat-label">Pending Review</span>
                                <span className="stat-number">{plants.filter(p => p.status === 'PENDING').length}</span>
                            </div>
                            <div className="stat-box approved">
                                <span className="stat-label">Approved</span>
                                <span className="stat-number">{plants.filter(p => p.status === 'APPROVED').length}</span>
                            </div>
                        </div>

                        <div className="products-grid">
                            {plants.map(plant => (
                                <div key={plant.id} className={`product-card ${plant.status.toLowerCase()}`}>
                                    <div className="product-image">
                                        {plant.image ? (
                                            <img src={plant.image} alt={plant.name} />
                                        ) : (
                                            <div className="no-image">🌱</div>
                                        )}
                                        <span className={`product-status-badge ${plant.status.toLowerCase()}`}>
                                            {plant.status}
                                        </span>
                                    </div>
                                    <div className="product-details">
                                        <h3>{plant.name}</h3>
                                        <p className="scientific-name">{plant.scientificName}</p>
                                        <p className="product-price">${plant.price}</p>
                                        <div className="product-info">
                                            <span>📦 Stock: {plant.stockQuantity}</span>
                                            <span>🏷️ {plant.category}</span>
                                        </div>
                                        <div className="product-seller">
                                            <span>👤 Seller: {plant.sellerName}</span>
                                        </div>
                                        <div className="product-actions">
                                            {plant.status === 'PENDING' ? (
                                                <>
                                                    <button onClick={() => approvePlant(plant.id)} className="btn-approve">
                                                        ✅ Approve
                                                    </button>
                                                    <button onClick={() => rejectPlant(plant.id)} className="btn-reject">
                                                        ❌ Reject
                                                    </button>
                                                </>
                                            ) : (
                                                <span className="approved-text">✓ Reviewed</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ORDER TRACKING TAB */}
                {activeTab === 'orders' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>📦 Order Tracking & Management</h1>
                            <p className="subtitle">Monitor orders and communicate with customers</p>
                        </div>

                        <div className="orders-container">
                            {orders.map(order => (
                                <div key={order.id} className="order-card">
                                    <div className="order-header">
                                        <div>
                                            <h3>Order #{order.id}</h3>
                                            <p className="order-meta">
                                                {formatDate(order.orderDate)}
                                            </p>
                                        </div>
                                        <span className={`status-badge ${order.orderStatus.toLowerCase().replace(' ', '-')}`}>
                                            {order.orderStatus}
                                        </span>
                                    </div>
                                    
                                    <div className="order-details">
                                        <div className="order-info-grid">
                                            <div className="info-item">
                                                <span className="label">👤 Customer:</span>
                                                <span className="value">{order.userName}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">📧 Email:</span>
                                                <span className="value">{order.userEmail}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">📞 Phone:</span>
                                                <span className="value">{order.userPhone}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">💰 Total:</span>
                                                <span className="value">${order.finalAmount}</span>
                                            </div>
                                            <div className="info-item">
                                                <span className="label">💳 Payment:</span>
                                                <span className="value">{order.paymentMethod}</span>
                                            </div>
                                            <div className="info-item full-width">
                                                <span className="label">📍 Address:</span>
                                                <span className="value">{order.deliveryAddress}</span>
                                            </div>
                                        </div>

                                        {/* Status Update */}
                                        <div className="status-update-section">
                                            <label>Update Order Status:</label>
                                            <select
                                                value={orderStatus[order.id] || order.orderStatus}
                                                onChange={(e) => setOrderStatus({...orderStatus, [order.id]: e.target.value})}
                                                className="status-select"
                                            >
                                                <option value="Order Received">Order Received</option>
                                                <option value="Packed">Packed</option>
                                                <option value="Out for Delivery">Out for Delivery</option>
                                                <option value="Delivered">Delivered</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                            <button 
                                                onClick={() => updateOrderStatus(order.id, orderStatus[order.id] || order.orderStatus)}
                                                className="btn-update"
                                            >
                                                Update Status
                                            </button>
                                        </div>

                                        {/* Admin Message Section */}
                                        <div className="message-section">
                                            <label>💬 Reply to Customer:</label>
                                            {order.adminMessage && (
                                                <div className="previous-message">
                                                    <p><strong>Previous Message:</strong></p>
                                                    <p>{order.adminMessage}</p>
                                                    <p className="message-date">Sent: {formatDate(order.messageDate)}</p>
                                                </div>
                                            )}
                                            <textarea
                                                placeholder="Type your message to the customer..."
                                                value={orderMessage[order.id] || ''}
                                                onChange={(e) => setOrderMessage({...orderMessage, [order.id]: e.target.value})}
                                                className="message-textarea"
                                                rows="3"
                                            />
                                            <button 
                                                onClick={() => replyToOrder(order.id)}
                                                className="btn-send-message"
                                            >
                                                📨 Send Message
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* BLOG MANAGEMENT TAB */}
                {activeTab === 'blogs' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>📝 Blog & Content Management</h1>
                            <button onClick={() => setShowBlogForm(!showBlogForm)} className="btn-add">
                                + Create New Blog Post
                            </button>
                        </div>

                        {showBlogForm && (
                            <div className="form-modal">
                                <div className="form-container blog-form">
                                    <h3>Create New Blog Post</h3>
                                    <form onSubmit={createBlog}>
                                        <input
                                            type="text"
                                            placeholder="Blog Title"
                                            value={newBlog.title}
                                            onChange={(e) => setNewBlog({...newBlog, title: e.target.value})}
                                            required
                                        />
                                        <select
                                            value={newBlog.category}
                                            onChange={(e) => setNewBlog({...newBlog, category: e.target.value})}
                                        >
                                            <option value="Care Tips">Care Tips</option>
                                            <option value="Plant Guide">Plant Guide</option>
                                            <option value="Gardening">Gardening</option>
                                            <option value="News">News</option>
                                            <option value="Tutorials">Tutorials</option>
                                        </select>
                                        <input
                                            type="text"
                                            placeholder="Author Name"
                                            value={newBlog.author}
                                            onChange={(e) => setNewBlog({...newBlog, author: e.target.value})}
                                            required
                                        />
                                        <textarea
                                            placeholder="Blog Content"
                                            value={newBlog.content}
                                            onChange={(e) => setNewBlog({...newBlog, content: e.target.value})}
                                            rows="10"
                                            required
                                        />
                                        <div className="form-actions">
                                            <button type="submit" className="btn-submit">Publish Blog</button>
                                            <button type="button" onClick={() => setShowBlogForm(false)} className="btn-cancel">Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className="blogs-grid">
                            {blogs.map(blog => (
                                <div key={blog.id} className="blog-card">
                                    {editingBlog && editingBlog.id === blog.id ? (
                                        <div className="blog-edit-form">
                                            <input
                                                type="text"
                                                value={editingBlog.title}
                                                onChange={(e) => setEditingBlog({...editingBlog, title: e.target.value})}
                                                className="blog-title-edit"
                                            />
                                            <textarea
                                                value={editingBlog.content}
                                                onChange={(e) => setEditingBlog({...editingBlog, content: e.target.value})}
                                                rows="8"
                                                className="blog-content-edit"
                                            />
                                            <div className="blog-edit-actions">
                                                <button onClick={() => updateBlog(editingBlog)} className="btn-save">💾 Save</button>
                                                <button onClick={() => setEditingBlog(null)} className="btn-cancel">❌ Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="blog-header">
                                                <h3>{blog.title}</h3>
                                                <span className="blog-category">{blog.category}</span>
                                            </div>
                                            <div className="blog-meta">
                                                <span>✍️ {blog.author}</span>
                                                <span>📅 {new Date(blog.publishDate).toLocaleDateString()}</span>
                                            </div>
                                            <p className="blog-excerpt">
                                                {blog.content.substring(0, 150)}...
                                            </p>
                                            <div className="blog-stats">
                                                <span>👁️ {blog.views || 0} views</span>
                                                <span>❤️ {blog.likes || 0} likes</span>
                                            </div>
                                            <div className="blog-actions">
                                                <button onClick={() => setEditingBlog(blog)} className="btn-edit">✏️ Edit</button>
                                                <button onClick={() => deleteBlog(blog.id)} className="btn-delete">🗑️ Delete</button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* CATEGORIES TAB */}
                {activeTab === 'categories' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>📁 Categories Management</h1>
                            <button className="btn-add" onClick={() => setShowCategoryForm(true)}>
                                ➕ Add New Category
                            </button>
                        </div>

                        {showCategoryForm && (
                            <div className="form-modal">
                                <div className="form-container">
                                    <h3>Add New Category</h3>
                                    <form onSubmit={addCategory}>
                                        <input
                                            type="text"
                                            placeholder="Category Name *"
                                            value={newCategory.name}
                                            onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                                            required
                                        />
                                        <textarea
                                            placeholder="Description *"
                                            value={newCategory.description}
                                            onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                                            required
                                            rows="4"
                                        />
                                        <div className="image-upload-section">
                                            <label htmlFor="category-image" className="image-upload-label">
                                                📷 Upload Category Image (Optional)
                                            </label>
                                            <input
                                                id="category-image"
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => handleImageUpload(e, 'category')}
                                                className="file-input"
                                            />
                                            {imagePreview && (
                                                <div className="image-preview">
                                                    <img src={imagePreview} alt="Preview" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="form-actions">
                                            <button type="submit" className="btn-submit">Create Category</button>
                                            <button type="button" onClick={() => {
                                                setShowCategoryForm(false);
                                                setImagePreview('');
                                            }} className="btn-cancel">Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className="stats-bar">
                            <div className="stat-box">
                                <span className="stat-label">Total Categories</span>
                                <span className="stat-number">{categories.length}</span>
                            </div>
                        </div>

                        <div className="categories-grid-cards">
                            {categories.map(category => (
                                <div key={category.id} className="category-card-enhanced">
                                    {editingCategory && editingCategory.id === category.id ? (
                                        <div className="category-edit-form">
                                            <input
                                                type="text"
                                                value={editingCategory.name}
                                                onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})}
                                                className="category-input"
                                            />
                                            <textarea
                                                value={editingCategory.description}
                                                onChange={(e) => setEditingCategory({...editingCategory, description: e.target.value})}
                                                className="category-textarea"
                                                rows="3"
                                            />
                                            <div className="category-actions">
                                                <button onClick={() => updateCategory(editingCategory)} className="btn-action btn-save">
                                                    💾 Save
                                                </button>
                                                <button onClick={() => setEditingCategory(null)} className="btn-action btn-cancel">
                                                    ❌ Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            {category.image && (
                                                <div className="category-image">
                                                    <img src={category.image} alt={category.name} />
                                                </div>
                                            )}
                                            <div className="category-content">
                                                <h3 className="category-title">🌿 {category.name}</h3>
                                                <p className="category-description">{category.description}</p>
                                                <div className="category-meta">
                                                    <span className="category-id">ID: {category.id}</span>
                                                </div>
                                            </div>
                                            <div className="category-actions">
                                                <button onClick={() => setEditingCategory(category)} className="btn-action btn-edit">
                                                    ✏️ Edit
                                                </button>
                                                <button onClick={() => deleteCategory(category.id)} className="btn-action btn-delete">
                                                    🗑️ Delete
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* PROMO CODES TAB */}
                {activeTab === 'promo' && (
                    <div className="management-section">
                        <div className="section-header">
                            <h1>🎁 Promo Codes Management</h1>
                            <button className="btn-add" onClick={() => setShowPromoCodeForm(true)}>
                                ➕ Add New Promo Code
                            </button>
                        </div>

                        {showPromoCodeForm && (
                            <div className="form-modal">
                                <div className="form-container">
                                    <h3>Create New Promo Code</h3>
                                    <form onSubmit={addPromoCode}>
                                        <div className="form-row">
                                            <input
                                                type="text"
                                                placeholder="Code (e.g., SAVE10) *"
                                                value={newPromoCode.code}
                                                onChange={(e) => setNewPromoCode({...newPromoCode, code: e.target.value.toUpperCase()})}
                                                required
                                                maxLength="20"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Description *"
                                                value={newPromoCode.description}
                                                onChange={(e) => setNewPromoCode({...newPromoCode, description: e.target.value})}
                                                required
                                            />
                                        </div>
                                        <div className="form-row">
                                            <input
                                                type="number"
                                                placeholder="Discount Percentage (e.g., 10)"
                                                value={newPromoCode.discountPercentage}
                                                onChange={(e) => setNewPromoCode({...newPromoCode, discountPercentage: e.target.value, discountAmount: ''})}
                                                step="0.01"
                                                min="0"
                                                max="100"
                                            />
                                            <input
                                                type="number"
                                                placeholder="OR Fixed Discount Amount ($)"
                                                value={newPromoCode.discountAmount}
                                                onChange={(e) => setNewPromoCode({...newPromoCode, discountAmount: e.target.value, discountPercentage: ''})}
                                                step="0.01"
                                                min="0"
                                            />
                                        </div>
                                        <div className="form-row">
                                            <input
                                                type="number"
                                                placeholder="Min Order Amount ($)"
                                                value={newPromoCode.minOrderAmount}
                                                onChange={(e) => setNewPromoCode({...newPromoCode, minOrderAmount: e.target.value})}
                                                step="0.01"
                                                min="0"
                                            />
                                            <input
                                                type="number"
                                                placeholder="Usage Limit (optional)"
                                                value={newPromoCode.usageLimit}
                                                onChange={(e) => setNewPromoCode({...newPromoCode, usageLimit: e.target.value})}
                                                min="1"
                                            />
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Valid From:</label>
                                                <input
                                                    type="datetime-local"
                                                    value={newPromoCode.validFrom}
                                                    onChange={(e) => setNewPromoCode({...newPromoCode, validFrom: e.target.value})}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Valid Until:</label>
                                                <input
                                                    type="datetime-local"
                                                    value={newPromoCode.validUntil}
                                                    onChange={(e) => setNewPromoCode({...newPromoCode, validUntil: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-actions">
                                            <button type="submit" className="btn-submit">Create Promo Code</button>
                                            <button type="button" onClick={() => setShowPromoCodeForm(false)} className="btn-cancel">Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        <div className="stats-bar">
                            <div className="stat-box">
                                <span className="stat-label">Total Promo Codes</span>
                                <span className="stat-number">{promoCodes.length}</span>
                            </div>
                            <div className="stat-box approved">
                                <span className="stat-label">Active Codes</span>
                                <span className="stat-number">{promoCodes.filter(p => p.isActive).length}</span>
                            </div>
                        </div>

                        <div className="promo-codes-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Code</th>
                                        <th>Description</th>
                                        <th>Discount</th>
                                        <th>Min Order</th>
                                        <th>Valid Until</th>
                                        <th>Usage</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {promoCodes.map(promo => (
                                        <tr key={promo.id}>
                                            {editingPromoCode && editingPromoCode.id === promo.id ? (
                                                <>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingPromoCode.code}
                                                            onChange={(e) => setEditingPromoCode({...editingPromoCode, code: e.target.value.toUpperCase()})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>
                                                        <input
                                                            type="text"
                                                            value={editingPromoCode.description}
                                                            onChange={(e) => setEditingPromoCode({...editingPromoCode, description: e.target.value})}
                                                            className="inline-edit"
                                                        />
                                                    </td>
                                                    <td>
                                                        {editingPromoCode.discountPercentage ? 
                                                            `${editingPromoCode.discountPercentage}%` : 
                                                            `$${editingPromoCode.discountAmount}`}
                                                    </td>
                                                    <td>${editingPromoCode.minOrderAmount || 0}</td>
                                                    <td>{editingPromoCode.validUntil ? new Date(editingPromoCode.validUntil).toLocaleDateString() : 'N/A'}</td>
                                                    <td>{editingPromoCode.usedCount || 0} / {editingPromoCode.usageLimit || '∞'}</td>
                                                    <td>
                                                        <select
                                                            value={editingPromoCode.isActive}
                                                            onChange={(e) => setEditingPromoCode({...editingPromoCode, isActive: e.target.value === 'true'})}
                                                            className="status-select"
                                                        >
                                                            <option value="true">Active</option>
                                                            <option value="false">Inactive</option>
                                                        </select>
                                                    </td>
                                                    <td>
                                                        <button onClick={() => updatePromoCode(editingPromoCode)} className="btn-action btn-save">💾 Save</button>
                                                        <button onClick={() => setEditingPromoCode(null)} className="btn-action btn-cancel">❌</button>
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td><strong>{promo.code}</strong></td>
                                                    <td>{promo.description}</td>
                                                    <td>
                                                        {promo.discountPercentage ? 
                                                            <span className="discount-badge">{promo.discountPercentage}% OFF</span> : 
                                                            <span className="discount-badge">${promo.discountAmount} OFF</span>}
                                                    </td>
                                                    <td>${promo.minOrderAmount || 0}</td>
                                                    <td>{promo.validUntil ? new Date(promo.validUntil).toLocaleDateString() : 'No Expiry'}</td>
                                                    <td>
                                                        <span className="usage-badge">{promo.usedCount || 0} / {promo.usageLimit || '∞'}</span>
                                                    </td>
                                                    <td>
                                                        <span className={`status-badge ${promo.isActive ? 'approved' : 'rejected'}`}>
                                                            {promo.isActive ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="action-btn-group">
                                                            <button onClick={() => setEditingPromoCode(promo)} className="btn-action btn-edit">✏️ Edit</button>
                                                            <button 
                                                                onClick={() => togglePromoStatus(promo.id, promo.isActive)} 
                                                                className={`btn-action ${promo.isActive ? 'btn-reject' : 'btn-approve'}`}
                                                            >
                                                                {promo.isActive ? '⏸️ Disable' : '✅ Enable'}
                                                            </button>
                                                            <button onClick={() => deletePromoCode(promo.id)} className="btn-action btn-delete">🗑️ Delete</button>
                                                        </div>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default EnhancedAdminDashboard;
