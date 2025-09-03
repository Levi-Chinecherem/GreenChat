import { useState, useEffect } from 'react';
import Header from './components/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  // Load initial data from localStorage
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('chatUsers')) || [];
    setUsers(storedUsers);

    const storedGroups = JSON.parse(localStorage.getItem('chatGroups')) || [];
    setGroups(storedGroups);
  }, []);

  const handleRegister = (userData) => {
    const newUser = { ...userData, id: Date.now(), avatar: '😊' };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setUser(newUser);
    localStorage.setItem('chatUsers', JSON.stringify(updatedUsers));
    setCurrentView('dashboard');
  };

  const handleLogin = (username) => {
    const foundUser = users.find(u => u.username === username);
    if (foundUser) {
      setUser(foundUser);
      setCurrentView('dashboard');
    } else {
      alert('User not found. Please register first.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
    setActiveChat(null);
  };

  const createGroup = (groupName) => {
    const newGroup = {
      id: Date.now(),
      name: groupName,
      members: [user.id],
      avatar: '🆕'
    };
    const updatedGroups = [...groups, newGroup];
    setGroups(updatedGroups);
    localStorage.setItem('chatGroups', JSON.stringify(updatedGroups));
  };

  const joinGroup = (groupId) => {
    const updatedGroups = groups.map(group => {
      if (group.id === groupId && !group.members.includes(user.id)) {
        return { ...group, members: [...group.members, user.id] };
      }
      return group;
    });
    setGroups(updatedGroups);
    localStorage.setItem('chatGroups', JSON.stringify(updatedGroups));
  };

  const leaveGroup = (groupId) => {
    const updatedGroups = groups.map(group => {
      if (group.id === groupId) {
        return { ...group, members: group.members.filter(id => id !== user.id) };
      }
      return group;
    });
    setGroups(updatedGroups);
    localStorage.setItem('chatGroups', JSON.stringify(updatedGroups));
    
    if (activeChat && activeChat.type === 'group' && activeChat.id === groupId) {
      setActiveChat(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 flex flex-col">
      <Header user={user} onLogout={handleLogout} />
      
      <main className="flex-grow container mx-auto p-4 flex flex-col md:flex-row h-[calc(100vh-130px)]">
        {currentView === 'login' && (
          <Login onLogin={handleLogin} onSwitchToRegister={() => setCurrentView('register')} />
        )}
        
        {currentView === 'register' && (
          <Register onRegister={handleRegister} onSwitchToLogin={() => setCurrentView('login')} />
        )}
        
        {currentView === 'dashboard' && user && (
          <Dashboard
            user={user}
            users={users}
            groups={groups}
            activeChat={activeChat}
            onSetActiveChat={setActiveChat}
            onJoinGroup={joinGroup}
            onLeaveGroup={leaveGroup}
            onCreateGroup={createGroup}
          />
        )}
      </main>
    </div>
  );
}

export default App;