import React from 'react';

function Alert({ onClose }) {
    return (
        <div className="alert-modal">
            <div className="alert-content">
                <h3>A Special Message for You</h3>
                <p>
                    It sounds like you are going through a very difficult time. Please know that your feelings are valid, and there is help available.
                    Take a deep breath. You are not alone in this.
                </p>
                <p>
                    <strong>Remember to breathe. Inhale slowly, exhale slowly.</strong>
                </p>
                <p>
                    Please consider reaching out to a professional who can support you. You are valuable and you deserve help.
                </p>
                <button onClick={onClose}>Close</button>
            </div>
        </div>
    );
}

export default Alert;
