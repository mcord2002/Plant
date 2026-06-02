import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './AIChatbot.css';

function AIChatbot() {
    const [messages, setMessages] = useState([
        {
            sender: 'bot',
            text: 'Hi, I am your gardening copilot. Ask me anything about plant care, fertilizer mixing, disease first-aid, or product recommendations.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const [optionsOpen, setOptionsOpen] = useState(false);
    const [suggestions] = useState([
        'How do I revive yellow leaves on my Monstera?',
        'Fertilizer mix ratio for tomatoes?',
        'Quick first-aid for powdery mildew',
        'Suggest low-light beginner plants',
        'How often to water succulents?'
    ]);
    const chatEndRef = useRef(null);

    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    const knowledgeBase = [
        {
            keywords: ['fertilizer', 'mix', 'ratio'],
            reply: 'Fertilizer mix guide:\n- Leafy greens: 10-10-10 at 1/4 strength weekly\n- Flowering plants: 5-10-10 at 1/2 strength every 10-14 days\n- Tomatoes/peppers: 4-6-8 at 1/2 strength weekly once flowering\nAlways water soil first, then feed, and flush with plain water once a month.'
        },
        {
            keywords: ['disease', 'mildew', 'spot', 'rot', 'pest'],
            reply: 'Disease first-aid:\n1) Isolate the plant.\n2) Remove infected leaves.\n3) Wipe leaves with 1 tsp neem oil + 1 tsp mild soap + 1L water.\n4) Improve airflow & reduce overhead watering.\n5) For powdery mildew: 1 tsp baking soda + 1 tsp soap + 1L water, spray weekly.'
        },
        {
            keywords: ['beginner', 'new', 'easy', 'low maintenance'],
            reply: 'Beginner picks: ZZ plant, Snake plant, Pothos, Peace lily (bright indirect), Philodendron Brasil, Spider plant. Tips: bright indirect light, water when top 1-2 inches dry, well-draining mix, avoid overpotting.'
        },
        {
            keywords: ['recommend', 'product', 'buy', 'tool'],
            reply: 'Product recommendations:\n- Soil: airy mix (60% potting soil, 20% perlite, 20% coco coir).\n- Fertilizer: balanced 10-10-10 for foliage; bloom booster 5-10-10 when flowering.\n- Tools: moisture meter, fine-mist sprayer, neem oil, pruning snips.\n- Watering: bottom watering tray for roots-first hydration.'
        },
        {
            keywords: ['water', 'watering', 'schedule'],
            reply: 'Watering guide: check soil 1-2 inches deep; water when dry. Tropicals: keep lightly moist, never soggy. Succulents: soak then dry fully (7-14 days). Winter: reduce frequency ~30%. Always use drainage.'
        }
    ];

    const generateBotReply = (userMessage) => {
        const text = userMessage.toLowerCase();
        for (const item of knowledgeBase) {
            if (item.keywords.some(k => text.includes(k))) {
                return item.reply;
            }
        }
        return 'Here are quick actions I can do:\n• Diagnose leaf issues (spots, yellowing, curl)\n• Suggest fertilizer plan by plant type\n• Give first-aid for pests/diseases\n• Recommend products for your light level\n• Build a simple weekly care schedule';
    };

    const handleSend = () => {
        if (!input.trim()) return;
        const userMsg = {
            sender: 'user',
            text: input.trim(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setTyping(true);

        setTimeout(() => {
            const botReply = generateBotReply(userMsg.text);
            const botMsg = {
                sender: 'bot',
                text: botReply,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, botMsg]);
            setTyping(false);
        }, 600);
    };

    const handleSuggestionClick = (text) => {
        setInput(text);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="ai-page">
            <nav className="ai-navbar">
                <div className="nav-brand">
                    <Link to="/">🌿 FLORANEST</Link>
                </div>
                <div className="nav-links">
                    <Link to="/plants">Shop</Link>
                    <Link to="/blogs">Blog</Link>
                    <Link to="/ai-chatbot" className="active">AI Assistant</Link>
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

            <div className="ai-hero">
                <div>
                    <p className="eyebrow">AI Gardening Copilot</p>
                    <h1>Ask me anything about plant care</h1>
                    <p className="subtext">Care schedules, fertilizer mixes, disease first-aid, and product picks tailored to your situation.</p>
                </div>
                <div className="hero-badges">
                    <span>💧 Watering schedules</span>
                    <span>🌱 Beginner guidance</span>
                    <span>🧪 Fertilizer mixing</span>
                    <span>🛡️ Disease first-aid</span>
                </div>
            </div>

            <div className="ai-layout">
                <aside className="ai-side">
                    <h3>Quick prompts</h3>
                    <div className="prompt-grid">
                        {suggestions.map((s, idx) => (
                            <button key={idx} className="prompt-pill" onClick={() => handleSuggestionClick(s)}>
                                {s}
                            </button>
                        ))}
                    </div>
                    <div className="mini-card">
                        <h4>Fertilizer Cheat Sheet</h4>
                        <ul>
                            <li>Leafy: 10-10-10 @ 1/4 strength weekly</li>
                            <li>Flowering: 5-10-10 @ 1/2 strength biweekly</li>
                            <li>Veggies: 4-6-8 @ 1/2 strength weekly</li>
                        </ul>
                    </div>
                    <div className="mini-card">
                        <h4>Disease First-Aid</h4>
                        <ul>
                            <li>Isolate + prune infected parts</li>
                            <li>Neem + mild soap spray weekly</li>
                            <li>Boost airflow, avoid wet leaves</li>
                        </ul>
                    </div>
                </aside>

                <main className="ai-chat">
                    <div className="chat-window">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`chat-bubble ${msg.sender}`}>
                                <div className="bubble-meta">
                                    <span>{msg.sender === 'bot' ? 'Florabot' : 'You'}</span>
                                    <span className="time">{msg.time}</span>
                                </div>
                                <p>{msg.text}</p>
                            </div>
                        ))}
                        {typing && (
                            <div className="chat-bubble bot typing">
                                <div className="dots">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        )}
                        <div ref={chatEndRef}></div>
                    </div>

                    <div className="composer">
                        <input
                            type="text"
                            placeholder="Type your plant question..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyPress}
                        />
                        <button onClick={handleSend}>Send →</button>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default AIChatbot;
