// import React, { useState, useEffect, useRef } from 'react';
// import Alert from './Alert';
// import { nlpService } from '../services/nlpService';

// function Chatbot({ user, onChatEnd, initialChat }) {
//     const [messages, setMessages] = useState([]);
//     const [input, setInput] = useState('');
//     const [isTyping, setIsTyping] = useState(false);
//     const [suggestions, setSuggestions] = useState([]);
//     const [showAlert, setShowAlert] = useState(false);
//     const [askedQuestions, setAskedQuestions] = useState(new Set());
//     const chatEndRef = useRef(null);

//     useEffect(() => {
//         const setupChat = async () => {
//             if (initialChat && initialChat.messages.length > 0) {
//                 setMessages(initialChat.messages);
//                 const previousQuestions = new Set(initialChat.messages.filter(m => m.sender === 'bot').map(m => m.text));
//                 setAskedQuestions(previousQuestions);

//                 const lastUserMessage = initialChat.messages.slice().reverse().find(msg => msg.sender === 'user');
//                 if (lastUserMessage) {
//                     setIsTyping(true);
//                     const analysis = await nlpService.analyzeText(lastUserMessage.text, previousQuestions);
//                     if (analysis.isCritical) setShowAlert(true);

//                     const followUpQuestion = { text: analysis.question, sender: 'bot' };
//                     setMessages(prev => [...prev, followUpQuestion]);
//                     setSuggestions(analysis.suggestions);
//                     setAskedQuestions(prev => new Set(prev).add(analysis.question));
//                     setIsTyping(false);
//                 } else {
//                     setSuggestions(["Let's continue where we left off.", "I want to talk about something new."]);
//                 }
//             } else {
//                 const initialQuestion = `Hello ${user.name}, it's good to see you. What's one word you would use to describe your week so far?`;
//                 const initialSuggestions = ["Hectic", "Peaceful", "Productive", "Challenging"];
//                 setMessages([{ text: initialQuestion, sender: 'bot' }]);
//                 setSuggestions(initialSuggestions);
//                 setAskedQuestions(new Set([initialQuestion]));
//             }
//         };
//         setupChat();
//     }, [user.name, initialChat]);

//     useEffect(() => {
//         chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [messages, isTyping]);

//     const handleSend = async (text = input) => {
//         if (text.trim() && !isTyping) {
//             const userMessage = { text, sender: 'user' };
//             setMessages(prev => [...prev, userMessage]);

//             setIsTyping(true);
//             setInput('');
//             setSuggestions([]); // Clear suggestions immediately for a clean look

//             // --- NEW: Special handling for fallback suggestions ---
//             if (text === "Yes, there's something else.") {
//                 setTimeout(() => {
//                     const botMessage = { text: "Of course. Please feel free to type what's on your mind below. I'm here to listen.", sender: 'bot' };
//                     setMessages(prev => [...prev, botMessage]);
//                     // No new suggestions are set, encouraging the user to type freely.
//                     setIsTyping(false);
//                 }, 800); // A shorter delay for this simple response
//                 return; // Exit the function to prevent calling nlpService for this turn
//             }
//             if (text === "No, that's all for now.") {
//                 setTimeout(() => {
//                     const botMessage = { text: "Thank you for talking with me today. Remember, you can always come back to chat. Feel free to end the session when you're ready.", sender: 'bot' };
//                     setMessages(prev => [...prev, botMessage]);
//                     setIsTyping(false);
//                 }, 800);
//                 return; // Exit the function
//             }
//             // --- End of new section ---

//             // Pass the current set of asked questions to the service
//             const analysis = await nlpService.analyzeText(text, askedQuestions);

//             if (analysis.isCritical) {
//                 setShowAlert(true);
//             }

//             // Add the new question to our tracking set before displaying it
//             setAskedQuestions(prev => new Set(prev).add(analysis.question));

//             const botMessage = { text: analysis.question, sender: 'bot' };
//             setMessages(prev => [...prev, botMessage]);
//             setSuggestions(analysis.suggestions);

//             setIsTyping(false);
//         }
//     };

//     const handleEndChat = () => {
//         onChatEnd({ messages, date: new Date().toISOString() });
//         alert(`Chat ended. Your session has been saved.`);
//     };

//     return (
//         <div className="chatbot-container">
//             {showAlert && <Alert onClose={() => setShowAlert(false)} />}
//             <div className="chat-window">
//                 {messages.map((msg, index) => (
//                     <div key={index} className={`message ${msg.sender}`}>
//                         <p>{msg.text}</p>
//                     </div>
//                 ))}
//                 {isTyping && (
//                     <div className="message bot">
//                         <div className="typing-indicator">
//                             <span></span><span></span><span></span>
//                         </div>
//                     </div>
//                 )}
//                 <div ref={chatEndRef} />
//             </div>

//             <div className="suggestions-area">
//                 {suggestions.map((s, index) => (
//                     <button key={index} onClick={() => handleSend(s)} className="suggestion-chip">
//                         {s}
//                     </button>
//                 ))}
//             </div>

//             <div className="chat-input-area">
//                 <input
//                     type="text"
//                     value={input}
//                     onChange={(e) => setInput(e.target.value)}
//                     onKeyPress={(e) => e.key === 'Enter' && handleSend()}
//                     placeholder="Type a message or choose an option..."
//                     disabled={isTyping}
//                 />
//                 <button onClick={() => handleSend()} disabled={isTyping}>
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
//                         <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
//                     </svg>
//                 </button>
//             </div>
//             <button onClick={handleEndChat} className="end-chat-button">End Chat & See Analysis</button>
//         </div>
//     );
// }

// export default Chatbot;




import React, { useState, useEffect, useRef } from 'react';
import Alert from './Alert';
import { nlpService } from '../services/nlpService';

// We need the scoring logic here to perform a final analysis.
// This is a simplified version of the keyword list from the service.
const emotionScoring = {
    happy: { keywords: ["happy", "great", "good", "wonderful", "amazing"], score: 2 },
    sad: { keywords: ["sad", "lonely", "down", "miserable"], score: -2 },
    fear: { keywords: ["anxious", "worried", "nervous", "scared"], score: -2 },
    anger: { keywords: ["angry", "mad", "frustrated"], score: -1 },
    critical: { keywords: ["kill myself", "end my life", "suicidal", "no hope"], score: -10 }
};

function Chatbot({ user, onChatEnd, initialChat }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [showAlert, setShowAlert] = useState(false);
    const [askedQuestions, setAskedQuestions] = useState(new Set());
    const chatEndRef = useRef(null);

    useEffect(() => {
        // ... (The setup logic remains the same as the previous answer)
        const setupChat = async () => {
            if (initialChat && initialChat.messages.length > 0) {
                setMessages(initialChat.messages);
                const previousQuestions = new Set(initialChat.messages.filter(m => m.sender === 'bot').map(m => m.text));
                setAskedQuestions(previousQuestions);

                const lastUserMessage = initialChat.messages.slice().reverse().find(msg => msg.sender === 'user');
                if (lastUserMessage) {
                    setIsTyping(true);
                    const analysis = await nlpService.analyzeText(lastUserMessage.text, previousQuestions);
                    if (analysis.isCritical) setShowAlert(true);

                    const followUpQuestion = { text: analysis.question, sender: 'bot' };
                    setMessages(prev => [...prev, followUpQuestion]);
                    setSuggestions(analysis.suggestions);
                    setAskedQuestions(prev => new Set(prev).add(analysis.question));
                    setIsTyping(false);
                } else {
                    setSuggestions(["Let's continue where we left off.", "I want to talk about something new."]);
                }
            } else {
                const initialQuestion = `Hello ${user.name}, it's good to see you. What's one word you would use to describe your week so far?`;
                const initialSuggestions = ["Hectic", "Peaceful", "Productive", "Challenging"];
                setMessages([{ text: initialQuestion, sender: 'bot' }]);
                setSuggestions(initialSuggestions);
                setAskedQuestions(new Set([initialQuestion]));
            }
        };
        setupChat();
    }, [user.name, initialChat]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleSend = async (text = input) => {
        // ... (The handleSend logic remains the same as the previous answer)
        if (text.trim() && !isTyping) {
            const userMessage = { text, sender: 'user' };
            setMessages(prev => [...prev, userMessage]);
            setIsTyping(true);
            setInput('');
            setSuggestions([]);

            if (text === "Yes, there's something else.") {
                setTimeout(() => {
                    setMessages(prev => [...prev, { text: "Of course. Please feel free to type what's on your mind below. I'm here to listen.", sender: 'bot' }]);
                    setIsTyping(false);
                }, 800);
                return;
            }
            if (text === "No, that's all for now.") {
                setTimeout(() => {
                    setMessages(prev => [...prev, { text: "Thank you for talking with me today. Remember, you can always come back to chat. Feel free to end the session when you're ready.", sender: 'bot' }]);
                    setIsTyping(false);
                }, 800);
                return;
            }

            const analysis = await nlpService.analyzeText(text, askedQuestions);
            if (analysis.isCritical) setShowAlert(true);

            setAskedQuestions(prev => new Set(prev).add(analysis.question));
            setMessages(prev => [...prev, { text: analysis.question, sender: 'bot' }]);
            setSuggestions(analysis.suggestions);
            setIsTyping(false);
        }
    };

    // --- THIS IS THE UPDATED FUNCTION ---
    const handleEndChat = () => {
        let totalScore = 0;
        const userMessages = messages.filter(msg => msg.sender === 'user');

        userMessages.forEach(msg => {
            const lowerText = msg.text.toLowerCase();
            for (const [emotion, config] of Object.entries(emotionScoring)) {
                if (config.keywords.some(keyword => lowerText.includes(keyword))) {
                    totalScore += config.score;
                    break; // Count only the first detected emotion per message
                }
            }
        });

        let finalEmotion = 'Neutral';
        if (totalScore > 2) finalEmotion = 'Happy';
        else if (totalScore < -5) finalEmotion = 'Critical';
        else if (totalScore < 0) finalEmotion = 'Sad';

        // Pass the complete session object, including the new finalEmotion
        onChatEnd({
            messages,
            date: new Date().toISOString(),
            finalEmotion
        });

        alert(`Chat ended. Your session analysis has been saved to your history.`);
    };
    // --- End of updated function ---

    return (
        <div className="chatbot-container">
            {/* The JSX part of this component remains unchanged */}
            {showAlert && <Alert onClose={() => setShowAlert(false)} />}
            <div className="chat-window">
                {messages.map((msg, index) => (
                    <div key={index} className={`message ${msg.sender}`}><p>{msg.text}</p></div>
                ))}
                {isTyping && <div className="message bot"><div className="typing-indicator"><span /><span /><span /></div></div>}
                <div ref={chatEndRef} />
            </div>
            <div className="suggestions-area">
                {suggestions.map((s, index) => <button key={index} onClick={() => handleSend(s)} className="suggestion-chip">{s}</button>)}
            </div>
            <div className="chat-input-area">
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="Type a message or choose an option..." disabled={isTyping} />
                <button onClick={() => handleSend()} disabled={isTyping}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
                </button>
            </div>
            <button onClick={handleEndChat} className="end-chat-button">End Chat & See Analysis</button>
        </div>
    );
}

export default Chatbot;
