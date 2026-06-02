import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AIDiagnosis.css';

function AIDiagnosis() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [detectionResult, setDetectionResult] = useState(null);
    const [diseaseHistory, setDiseaseHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const capabilities = [
        { icon: '📤', title: 'Upload plant leaf image', desc: 'High-quality leaf photos for precise analysis' },
        { icon: '🎯', title: 'AI detects disease', desc: 'Brown spot, root rot, fungus, pest attack' },
        { icon: '💊', title: 'Care suggestions + remedies', desc: 'Actionable steps to recover faster' },
        { icon: '🛒', title: 'Suggested products', desc: 'Fertilizers and pesticides matched to diagnosis' },
        { icon: '📜', title: 'Disease history', desc: 'Track past detections and outcomes' }
    ];
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        if (userId) {
            loadDiseaseHistory();
        }
    }, [userId]);

    const loadDiseaseHistory = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/disease/user/${userId}`);
            setDiseaseHistory(result.data);
        } catch (error) {
            console.error('Error loading disease history:', error);
        }
    };

    const handleImageSelect = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
            setDetectionResult(null);
        }
    };

    const handleUpload = async () => {
        if (!selectedImage) {
            alert('Please select an image first!');
            return;
        }

        if (!userId) {
            alert('Please login to use AI diagnosis');
            window.location.href = '/login';
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();
            formData.append('file', selectedImage);
            formData.append('userId', userId);

            const response = await axios.post('http://localhost:8080/disease/detect', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            setDetectionResult(response.data);
            setLoading(false);
            loadDiseaseHistory(); // Refresh history
        } catch (error) {
            console.error('Error detecting disease:', error);
            alert('Failed to detect disease. Please try again.');
            setLoading(false);
        }
    };

    const getDiseaseColor = (disease) => {
        const colors = {
            'Healthy': '#4caf50',
            'Brown Spot': '#ff9800',
            'Root Rot': '#f44336',
            'Fungus': '#9c27b0',
            'Pest Attack': '#e91e63'
        };
        return colors[disease] || '#757575';
    };

    const getSeverityColor = (severity) => {
        const colors = {
            'Low': '#4caf50',
            'Medium': '#ff9800',
            'High': '#f44336'
        };
        return colors[severity] || '#757575';
    };

    const getProductRecommendations = (detectedDisease) => {
        const products = {
            'Brown Spot': [
                { name: 'Neem Oil Spray', price: '$12.99', image: '🌿' },
                { name: 'Fungicide Spray', price: '$15.99', image: '💊' },
                { name: 'Plant Growth Tonic', price: '$9.99', image: '🧪' }
            ],
            'Root Rot': [
                { name: 'Well-Draining Soil Mix', price: '$8.99', image: '🌱' },
                { name: 'Root Hormone', price: '$11.99', image: '💉' },
                { name: 'Perlite Mix', price: '$6.99', image: '⚪' }
            ],
            'Fungus': [
                { name: 'Anti-Fungal Spray', price: '$14.99', image: '🔬' },
                { name: 'Copper Fungicide', price: '$13.99', image: '🧫' },
                { name: 'Sulfur Powder', price: '$7.99', image: '💨' }
            ],
            'Pest Attack': [
                { name: 'Insect Spray', price: '$10.99', image: '🐛' },
                { name: 'Sticky Traps', price: '$5.99', image: '📎' },
                { name: 'Organic Pesticide', price: '$12.99', image: '🌾' }
            ],
            'Healthy': [
                { name: 'General Fertilizer', price: '$9.99', image: '🌻' },
                { name: 'Plant Food', price: '$8.99', image: '🍃' },
                { name: 'Growth Booster', price: '$11.99', image: '⚡' }
            ]
        };
        return products[detectedDisease] || products['Healthy'];
    };

    const getCarePlaybook = (detectedDisease) => {
        const defaults = [
            'Isolate the plant and sanitize tools',
            'Remove visibly damaged or mushy leaves',
            'Improve airflow and avoid overhead watering'
        ];

        const maps = {
            'Brown Spot': [
                'Switch to bottom watering to keep foliage dry',
                'Use neem + mild soap spray weekly for 3 weeks',
                'Trim affected leaves and dispose, do not compost'
            ],
            'Root Rot': [
                'Unpot, trim black mushy roots, repot in airy mix',
                'Water only when top 2 inches are dry',
                'Add 20-30% perlite for drainage and avoid saucer pooling'
            ],
            'Fungus': [
                'Spray baking soda + soap + water weekly (foliar)',
                'Increase light and reduce humidity spikes',
                'Space plants to avoid leaf-to-leaf contact'
            ],
            'Pest Attack': [
                'Rinse leaves, then apply neem every 5-7 days (3x)',
                'Check undersides of leaves for eggs/mites',
                'Quarantine until no new damage for 14 days'
            ]
        };

        return maps[detectedDisease] || defaults;
    };

    return (
        <div className="ai-diagnosis-container">
            {/* Navigation */}
            <nav className="navbar">
                <div className="nav-brand">
                    <Link to="/">🌿 FLORANEST</Link>
                </div>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/plants">Shop Plants</Link>
                    <Link to="/blogs">Gardening Hub</Link>
                    <Link to="/ai-diagnosis" className="active">AI Diagnosis</Link>
                </div>
            </nav>

            {/* Header Section */}
            <header className="ai-header">
                <div className="ai-header-content">
                    <h1>🔬 AI-Based Plant Disease Detection</h1>
                    <p>Upload a leaf photo, let AI detect brown spot, root rot, fungus, or pest attack, then get real-world care and product guidance.</p>
                    <div className="ai-stats">
                        <div className="stat-item">
                            <span className="stat-number">95%</span>
                            <span className="stat-label">Accuracy</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">5</span>
                            <span className="stat-label">Disease Types</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">24/7</span>
                            <span className="stat-label">Available</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="ai-main-content">
                <section className="capabilities">
                    <div className="capabilities-grid">
                        {capabilities.map((item, idx) => (
                            <div className="capability-card" key={idx}>
                                <div className="capability-icon">{item.icon}</div>
                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Upload Section */}
                <section className="upload-section">
                    <div className="upload-card">
                        <h2>📤 Upload Plant Image</h2>
                        <p className="upload-instructions">
                            Take a clear photo of the affected leaves. Make sure the image is well-lit and focused.
                        </p>

                        <div className="upload-area">
                            {imagePreview ? (
                                <div className="image-preview">
                                    <img src={imagePreview} alt="Preview" />
                                    <button className="btn-change" onClick={() => document.getElementById('fileInput').click()}>
                                        Change Image
                                    </button>
                                </div>
                            ) : (
                                <div className="upload-placeholder">
                                    <div className="upload-icon">📷</div>
                                    <p>Click to upload or drag and drop</p>
                                    <p className="upload-hint">Supported: JPG, PNG, JPEG (Max 10MB)</p>
                                </div>
                            )}
                            <input
                                type="file"
                                id="fileInput"
                                accept="image/*"
                                onChange={handleImageSelect}
                                style={{ display: 'none' }}
                            />
                        </div>

                        {!imagePreview && (
                            <button className="btn-browse" onClick={() => document.getElementById('fileInput').click()}>
                                Browse Files
                            </button>
                        )}

                        {imagePreview && (
                            <button 
                                className={`btn-analyze ${loading ? 'loading' : ''}`}
                                onClick={handleUpload}
                                disabled={loading}
                            >
                                {loading ? '🔄 Analyzing...' : '🔬 Analyze Plant'}
                            </button>
                        )}

                        <button 
                            className="btn-history"
                            onClick={() => setShowHistory(!showHistory)}
                        >
                            📋 {showHistory ? 'Hide' : 'View'} Detection History
                        </button>
                    </div>
                </section>

                {/* Detection Result */}
                {detectionResult && (
                    <section className="result-section">
                        <div className="result-card">
                            <div className="result-header">
                                <div className="result-title-group">
                                    <h2>🎯 Diagnosis Results</h2>
                                    <div className="result-disease-primary">{detectionResult.detectedDisease}</div>
                                </div>
                                <span className="result-time">
                                    {new Date(detectionResult.detectionDate).toLocaleString()}
                                </span>
                            </div>

                            <div className="result-main">
                                <div className="disease-info">
                                    <div className="disease-badge" style={{ background: getDiseaseColor(detectionResult.detectedDisease) }}>
                                        {detectionResult.detectedDisease}
                                    </div>
                                    <div className="severity-badge" style={{ background: getSeverityColor(detectionResult.severity) }}>
                                        Severity: {detectionResult.severity}
                                    </div>
                                </div>

                                <div className="care-section">
                                    <h3>💊 Care Instructions</h3>
                                    <div className="care-box">
                                        <p>{detectionResult.careInstructions}</p>
                                    </div>
                                </div>

                                <div className="remedies-section">
                                    <h3>✨ Recommended Solutions</h3>
                                    <div className="remedies-grid">
                                        <div className="remedy-card">
                                            <div className="remedy-icon">💧</div>
                                            <h4>Watering</h4>
                                            <p>
                                                {detectionResult.detectedDisease === 'Root Rot' 
                                                    ? 'Reduce watering frequency' 
                                                    : 'Maintain regular watering schedule'}
                                            </p>
                                        </div>
                                        <div className="remedy-card">
                                            <div className="remedy-icon">☀️</div>
                                            <h4>Sunlight</h4>
                                            <p>Ensure proper sunlight exposure</p>
                                        </div>
                                        <div className="remedy-card">
                                            <div className="remedy-icon">🌡️</div>
                                            <h4>Environment</h4>
                                            <p>Improve air circulation</p>
                                        </div>
                                        <div className="remedy-card">
                                            <div className="remedy-icon">✂️</div>
                                            <h4>Pruning</h4>
                                            <p>Remove affected leaves</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="care-playbook">
                                    <h3>🧭 Care Playbook</h3>
                                    <ul className="care-checklist">
                                        {getCarePlaybook(detectionResult.detectedDisease).map((tip, idx) => (
                                            <li key={idx}>{tip}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="products-section">
                                    <h3>🛒 Suggested Products</h3>
                                    <div className="products-grid">
                                        {getProductRecommendations(detectionResult.detectedDisease).map((product, index) => (
                                            <div key={index} className="product-card">
                                                <div className="product-icon">{product.image}</div>
                                                <h4>{product.name}</h4>
                                                <p className="product-price">{product.price}</p>
                                                <button className="btn-add-cart">Add to Cart</button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Disease History */}
                {showHistory && (
                    <section className="history-section">
                        <div className="history-card">
                            <h2>📋 Detection History</h2>
                            {diseaseHistory.length === 0 ? (
                                <div className="no-history">
                                    <p>No detection history yet. Upload an image to get started!</p>
                                </div>
                            ) : (
                                <div className="history-grid">
                                    {diseaseHistory.map((record) => (
                                        <div key={record.id} className="history-item">
                                            <div className="history-image">
                                                <img src={record.uploadedImage || '/placeholder-leaf.jpg'} alt="Plant" />
                                            </div>
                                            <div className="history-info">
                                                <div className="history-disease" style={{ color: getDiseaseColor(record.detectedDisease) }}>
                                                    {record.detectedDisease}
                                                </div>
                                                <div className="history-severity" style={{ color: getSeverityColor(record.severity) }}>
                                                    {record.severity} Severity
                                                </div>
                                                <div className="history-date">
                                                    {new Date(record.detectionDate).toLocaleDateString()}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* How It Works */}
                <section className="how-it-works">
                    <h2>🤖 How AI Diagnosis Works</h2>
                    <div className="steps-grid">
                        <div className="step-card">
                            <div className="step-number">1</div>
                            <div className="step-icon">📸</div>
                            <h3>Take Photo</h3>
                            <p>Capture a clear image of the affected plant leaves</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">2</div>
                            <div className="step-icon">🔍</div>
                            <h3>AI Analysis</h3>
                            <p>Our AI scans and identifies disease patterns</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">3</div>
                            <div className="step-icon">🎯</div>
                            <h3>Get Diagnosis</h3>
                            <p>Receive instant diagnosis with severity level</p>
                        </div>
                        <div className="step-card">
                            <div className="step-number">4</div>
                            <div className="step-icon">💊</div>
                            <h3>Get Solutions</h3>
                            <p>Follow care instructions and product recommendations</p>
                        </div>
                    </div>
                </section>

                {/* Disease Info Cards */}
                <section className="disease-info-section">
                    <h2>🦠 Common Plant Diseases</h2>
                    <div className="disease-cards-grid">
                        <div className="disease-card">
                            <div className="disease-icon">🟤</div>
                            <h3>Brown Spot</h3>
                            <p>Fungal infection causing brown spots on leaves. Often due to overwatering or poor air circulation.</p>
                            <span className="disease-tag">Fungal</span>
                        </div>
                        <div className="disease-card">
                            <div className="disease-icon">🌊</div>
                            <h3>Root Rot</h3>
                            <p>Roots decay due to excessive moisture. Plant wilts despite wet soil. Requires immediate action.</p>
                            <span className="disease-tag">Bacterial</span>
                        </div>
                        <div className="disease-card">
                            <div className="disease-icon">🍄</div>
                            <h3>Fungus</h3>
                            <p>White powdery growth on leaves. Thrives in humid conditions. Spread through air.</p>
                            <span className="disease-tag">Fungal</span>
                        </div>
                        <div className="disease-card">
                            <div className="disease-icon">🐛</div>
                            <h3>Pest Attack</h3>
                            <p>Insects damaging leaves and stems. Look for holes, discoloration, or visible pests.</p>
                            <span className="disease-tag">Pest</span>
                        </div>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="ai-footer">
                <p>💡 Tip: For best results, take photos in natural daylight and include multiple leaves if possible.</p>
                <p>© 2026 FLORANEST AI Plant Doctor - Powered by Advanced Machine Learning</p>
            </footer>
        </div>
    );
}

export default AIDiagnosis;
