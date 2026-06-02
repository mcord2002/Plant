import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [users, setUsers] = useState([]);
    const [sellers, setSellers] = useState([]);
    const [plants, setPlants] = useState([]);
    const [orders, setOrders] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        loadAllData();
    }, []);

    const loadAllData = async () => {
        try {
            const [usersRes, sellersRes, plantsRes, ordersRes, categoriesRes] = await Promise.all([
                axios.get('http://localhost:8080/user'),
                axios.get('http://localhost:8080/seller/all'),
                axios.get('http://localhost:8080/plant/all'),
                axios.get('http://localhost:8080/order/all'),
                axios.get('http://localhost:8080/category/all')
            ]);
            setUsers(usersRes.data);
            setSellers(sellersRes.data);
            setPlants(plantsRes.data);
            setOrders(ordersRes.data);
            setCategories(categoriesRes.data);
        } catch (error) {
            console.error('Error loading data:', error);
        }
    };

    const approveSeller = async (id) => {
        try {
            await axios.put(`http://localhost:8080/seller/${id}/status`, { status: 'APPROVED' });
            alert('Seller approved!');
            loadAllData();
        } catch (error) {
            console.error('Error approving seller:', error);
        }
    };

    const approvePlant = async (id) => {
        try {
            await axios.put(`http://localhost:8080/plant/${id}/status`, { status: 'APPROVED' });
            alert('Plant approved!');
            loadAllData();
        } catch (error) {
            console.error('Error approving plant:', error);
        }
    };

    const deleteUser = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`http://localhost:8080/user/${id}`);
                loadAllData();
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    };

    const deleteSeller = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`http://localhost:8080/seller/${id}`);
                loadAllData();
            } catch (error) {
                console.error('Error deleting seller:', error);
            }
        }
    };

    return (
        <div className="admin-container">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <h2>🌿 FLORANEST</h2>
                    <p>Admin Panel</p>
                </div>
                <nav className="admin-nav">
                    <button onClick={() => setActiveTab('overview')} className={activeTab === 'overview' ? 'active' : ''}>
                        📊 Overview
                    </button>
                    <button onClick={() => setActiveTab('users')} className={activeTab === 'users' ? 'active' : ''}>
                        👥 Users
                    </button>
                    <button onClick={() => setActiveTab('sellers')} className={activeTab === 'sellers' ? 'active' : ''}>
                        🏪 Sellers
                    </button>
                    <button onClick={() => setActiveTab('plants')} className={activeTab === 'plants' ? 'active' : ''}>
                        🌱 Plants
                    </button>
                    <button onClick={() => setActiveTab('orders')} className={activeTab === 'orders' ? 'active' : ''}>
                        📦 Orders
                    </button>
                    <button onClick={() => setActiveTab('categories')} className={activeTab === 'categories' ? 'active' : ''}>
                        📁 Categories
                    </button>
                    <Link to="/" className="btn-home">🏠 Back to Home</Link>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <div className="admin-header">
                    <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
                </div>

                {/* Overview Tab */}
                {activeTab === 'overview' && (
                    <div className="overview-grid">
                        <div className="stat-card">
                            <h3>Total Users</h3>
                            <p className="stat-number">{users.length}</p>
                        </div>
                        <div className="stat-card">
                            <h3>Total Sellers</h3>
                            <p className="stat-number">{sellers.length}</p>
                        </div>
                        <div className="stat-card">
                            <h3>Total Plants</h3>
                            <p className="stat-number">{plants.length}</p>
                        </div>
                        <div className="stat-card">
                            <h3>Total Orders</h3>
                            <p className="stat-number">{orders.length}</p>
                        </div>
                        <div className="stat-card">
                            <h3>Pending Sellers</h3>
                            <p className="stat-number">{sellers.filter(s => s.status === 'PENDING').length}</p>
                        </div>
                        <div className="stat-card">
                            <h3>Pending Plants</h3>
                            <p className="stat-number">{plants.filter(p => p.status === 'PENDING').length}</p>
                        </div>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{user.phone || 'N/A'}</td>
                                        <td>
                                            <button onClick={() => deleteUser(user.id)} className="btn-delete">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Sellers Tab */}
                {activeTab === 'sellers' && (
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Shop Name</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Revenue</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sellers.map(seller => (
                                    <tr key={seller.id}>
                                        <td>{seller.id}</td>
                                        <td>{seller.name}</td>
                                        <td>{seller.shopName}</td>
                                        <td>{seller.email}</td>
                                        <td><span className={`status-badge ${seller.status.toLowerCase()}`}>{seller.status}</span></td>
                                        <td>${seller.revenue}</td>
                                        <td>
                                            {seller.status === 'PENDING' && (
                                                <button onClick={() => approveSeller(seller.id)} className="btn-approve">Approve</button>
                                            )}
                                            <button onClick={() => deleteSeller(seller.id)} className="btn-delete">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Plants Tab */}
                {activeTab === 'plants' && (
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Status</th>
                                    <th>Seller</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {plants.map(plant => (
                                    <tr key={plant.id}>
                                        <td>{plant.id}</td>
                                        <td>{plant.name}</td>
                                        <td>{plant.category}</td>
                                        <td>${plant.price}</td>
                                        <td>{plant.stockQuantity}</td>
                                        <td><span className={`status-badge ${plant.status.toLowerCase()}`}>{plant.status}</span></td>
                                        <td>{plant.sellerName}</td>
                                        <td>
                                            {plant.status === 'PENDING' && (
                                                <button onClick={() => approvePlant(plant.id)} className="btn-approve">Approve</button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr key={order.id}>
                                        <td>#{order.id}</td>
                                        <td>{order.userName}</td>
                                        <td>${order.finalAmount}</td>
                                        <td><span className="status-badge">{order.orderStatus}</span></td>
                                        <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Categories Tab */}
                {activeTab === 'categories' && (
                    <div className="categories-grid">
                        {categories.map(category => (
                            <div key={category.id} className="category-card">
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default AdminDashboard;
