import React, { useState, useEffect } from 'react';
import Registration from './components/Registration';
import Login from './components/Login';
import Chatbot from './components/Chatbot';
import PatientHistory from './components/PatientHistory';
import AdminLogin from './components/AdminLogin';       // Import new component
import AdminDashboard from './components/AdminDashboard'; // Import new component

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false); // New state for admin status
  const [view, setView] = useState('login');
  const [chatToContinue, setChatToContinue] = useState(null);

  useEffect(() => {
    const loggedInUser = sessionStorage.getItem('currentUser');
    const adminStatus = sessionStorage.getItem('isAdmin');
    if (adminStatus) {
      setIsAdmin(true);
      setView('admin_dashboard');
    } else if (loggedInUser) {
      setCurrentUser(JSON.parse(loggedInUser));
      setView('chatbot');
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    setView('chatbot');
  };

  const handleAdminLogin = () => {
    setIsAdmin(true);
    sessionStorage.setItem('isAdmin', 'true');
    setView('admin_dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
    setChatToContinue(null);
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('isAdmin');
    setView('login');
  };

  const handleRegistration = (newUser) => {
    const users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[newUser.email]) {
      alert('An account with this email already exists.');
      return;
    }
    users[newUser.email] = { ...newUser, chatHistory: [] };
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please log in.');
    setView('login');
  };

  const handleContinueChat = (chatIndex) => {
    const chatSession = currentUser.chatHistory[chatIndex];
    setChatToContinue({ index: chatIndex, messages: chatSession.messages });
    setView('chatbot');
  };

  const handleChatEnd = (finalChatSession) => {
    if (!currentUser) return;
    const users = JSON.parse(localStorage.getItem('users')) || {};
    let user = users[currentUser.email];
    if (user) {
      if (chatToContinue !== null) user.chatHistory[chatToContinue.index] = finalChatSession;
      else user.chatHistory.push(finalChatSession);
      users[currentUser.email] = user;
      localStorage.setItem('users', JSON.stringify(users));
      setCurrentUser(user);
      sessionStorage.setItem('currentUser', JSON.stringify(user));
    }
    setChatToContinue(null);
    setView('history');
  };

  const startNewChat = () => {
    setChatToContinue(null);
    setView('chatbot');
  }

  const renderMainContent = () => {
    if (isAdmin) {
      return <AdminDashboard />;
    }
    switch (view) {
      case 'login':
        return <Login onLogin={handleLogin} onSwitchToRegister={() => setView('registration')} />;
      case 'registration':
        return <Registration onRegister={handleRegistration} />;
      case 'chatbot':
        return <Chatbot user={currentUser} onChatEnd={handleChatEnd} initialChat={chatToContinue} />;
      case 'history':
        return <PatientHistory user={currentUser} onContinueChat={handleContinueChat} />;
      case 'admin_login':
        return <AdminLogin onAdminLogin={handleAdminLogin} onSwitchToUserLogin={() => setView('login')} />;
      default:
        return <Login onLogin={handleLogin} onSwitchToRegister={() => setView('registration')} />;
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>{isAdmin ? 'Admin Portal' : 'SereneMind Chat'}</h1>
        <nav>
          {isAdmin ? (
            <button onClick={handleLogout}>Logout Admin</button>
          ) : currentUser ? (
            <>
              <button onClick={startNewChat}>New Chat</button>
              <button onClick={() => setView('history')}>History</button>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              {view !== 'admin_login' && <button onClick={() => setView('admin_login')}>Admin Login</button>}
              {view === 'admin_login' && <button onClick={() => setView('login')}>User Login</button>}
            </>
          )}
        </nav>
      </header>
      <main>
        {renderMainContent()}
      </main>
    </div>
  );
}

export default App;
