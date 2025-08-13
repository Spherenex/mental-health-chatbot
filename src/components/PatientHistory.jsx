// import React, { useState } from 'react';

// function PatientHistory({ user }) {
//     if (!user || !user.chatHistory || user.chatHistory.length === 0) {
//         return <div className="history-container"><p>No chat history found.</p></div>;
//     }

//     return (
//         <div className="history-container">
//             <h2>Chat History for {user.name}</h2>
//             {user.chatHistory.slice().reverse().map((session, index) => (
//                 <div key={index} className="history-session">
//                     <h3>
//                         Session from {new Date(session.date).toLocaleString()} -
//                         Final Emotion: <span className={`emotion-badge emotion-${session.finalEmotion?.toLowerCase()}`}>{session.finalEmotion}</span>
//                     </h3>
//                     <div className="chat-log">
//                         {session.messages.map((msg, msgIndex) => (
//                             <div key={msgIndex} className={`message ${msg.sender}`}>
//                                 <p><strong>{msg.sender === 'bot' ? 'Bot' : user.name}:</strong> {msg.text}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             ))}
//         </div>
//     );
// }

// export default PatientHistory;





import React from 'react';

function PatientHistory({ user, onContinueChat }) {
    if (!user || !user.chatHistory || !user.chatHistory.length) {
        return <div className="history-container"><p>No chat history found. Start a new conversation to build your history!</p></div>;
    }

    return (
        <div className="history-container">
            <h2>Chat History for {user.name}</h2>
            {user.chatHistory.slice().reverse().map((session, index) => {
                const originalIndex = user.chatHistory.length - 1 - index;
                const emotion = session.finalEmotion || 'Neutral'; // Fallback for older chats

                return (
                    <div key={originalIndex} className="history-session">
                        <div className="history-session-header">
                            <div>
                                <h3>Session from {new Date(session.date).toLocaleString()}</h3>
                                <div className="session-emotion">
                                    Overall Emotion:
                                    <span className={`emotion-badge emotion-${emotion.toLowerCase()}`}>
                                        {emotion}
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={() => onContinueChat(originalIndex)}
                                className="continue-chat-button"
                            >
                                Continue Chat
                            </button>
                        </div>
                        <div className="chat-log">
                            {session.messages.map((msg, msgIndex) => (
                                <div key={msgIndex} className={`message ${msg.sender}`}>
                                    <p><strong>{msg.sender === 'bot' ? 'Bot' : user.name}:</strong> {msg.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default PatientHistory;







// import React from 'react';

// // The 'onContinueChat' prop is new. It will be a function passed from App.jsx.
// function PatientHistory({ user, onContinueChat }) {
//     if (!user || !user.chatHistory || user.chatHistory.length === 0) {
//         return <div className="history-container"><p>No chat history found. Start a new conversation to build your history!</p></div>;
//     }

//     return (
//         <div className="history-container">
//             <h2>Chat History for {user.name}</h2>
//             {user.chatHistory.slice().reverse().map((session, index) => {
//                 // We calculate the original index because we reversed the array for display
//                 const originalIndex = user.chatHistory.length - 1 - index;
//                 return (
//                     <div key={originalIndex} className="history-session">
//                         <div className="history-session-header">
//                             <h3>Session from {new Date(session.date).toLocaleString()}</h3>
//                             <button
//                                 onClick={() => onContinueChat(originalIndex)}
//                                 className="continue-chat-button"
//                             >
//                                 Continue Chat
//                             </button>
//                         </div>
//                         <div className="chat-log">
//                             {session.messages.map((msg, msgIndex) => (
//                                 <div key={msgIndex} className={`message ${msg.sender}`}>
//                                     <p><strong>{msg.sender === 'bot' ? 'Bot' : user.name}:</strong> {msg.text}</p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 );
//             })}
//         </div>
//     );
// }

// export default PatientHistory;

