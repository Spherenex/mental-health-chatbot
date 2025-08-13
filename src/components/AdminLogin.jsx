import React, { useState } from 'react';

const ADMIN_EMAIL = "admin@app.com";
const ADMIN_PASSWORD = "password";

function AdminLogin({ onAdminLogin, onSwitchToUserLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // --- UPDATED LINE ---
        // .trim() removes any accidental spaces from the start or end of the input.
        if (email.trim() === ADMIN_EMAIL && password.trim() === ADMIN_PASSWORD) {
            onAdminLogin();
        } else {
            alert('Invalid admin credentials.');
        }
    };

    return (
        <div className="form-container">
            <h2>Admin Login</h2>
            <p className="form-subtitle">Access the patient monitoring dashboard</p>
            <form onSubmit={handleSubmit} className="form-layout">
                <div className="input-group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    <input type="email" placeholder="Admin Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="input-group">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <button type="submit">Login as Admin</button>
            </form>
            <p className="form-switcher">
                Not an admin? <button onClick={onSwitchToUserLogin} className="link-button">Go to User Login</button>
            </p>
        </div>
    );
}

export default AdminLogin;
