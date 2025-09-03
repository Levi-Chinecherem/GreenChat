import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import CreateGroupModal from '../components/CreateGroupModal';

export default function DashboardPage({
  user,
  users,
  groups,
  activeChat,
  onSetActiveChat,
  onJoinGroup,
  onLeaveGroup,
  onCreateGroup
}) {
  const [messages, setMessages] = useState([]);
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);

  // Load messages for active chat
  useEffect(() => {
    if (!activeChat) {
      setMessages([]);
      return;
    }

    const storedMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];
    let chatMessages = [];
    
    if (activeChat.type === 'private') {
      const chatId = [user.id, activeChat.user.id].sort().join('_');
      chatMessages = storedMessages.filter(m => m.chatId === chatId);
    } else {
      chatMessages = storedMessages.filter(m => m.chatId === activeChat.group.id);
    }
    
    setMessages(chatMessages);
  }, [activeChat, user]);

  const sendMessage = (text) => {
    if (!activeChat || !text.trim()) return;

    const message = {
      id: Date.now(),
      senderId: user.id,
      text,
      timestamp: new Date(),
      chatId: activeChat.type === 'private' ? 
        [user.id, activeChat.user.id].sort().join('_') : 
        activeChat.group.id
    };

    const storedMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];
    const updatedMessages = [...storedMessages, message];
    
    setMessages(updatedMessages);
    localStorage.setItem('chatMessages', JSON.stringify(updatedMessages));
  };

  const handleCreateGroup = (groupName) => {
    onCreateGroup(groupName);
    setShowCreateGroupModal(false);
  };

  const publicGroups = groups.filter(group => !group.members.includes(user.id));

  return (
    <>
      <div className="flex flex-col md:flex-row w-full h-full">
        <Sidebar
          user={user}
          users={users}
          groups={groups}
          activeChat={activeChat}
          onSetActiveChat={onSetActiveChat}
          onLeaveGroup={onLeaveGroup}
          onCreateGroup={() => setShowCreateGroupModal(true)}
        />
        
        <ChatArea
          activeChat={activeChat}
          messages={messages}
          users={users}
          currentUser={user}
          onSendMessage={sendMessage}
          onJoinGroup={onJoinGroup}
          groups={publicGroups}
        />
      </div>

      {showCreateGroupModal && (
        <CreateGroupModal
          onCreateGroup={handleCreateGroup}
          onCancel={() => setShowCreateGroupModal(false)}
        />
      )}
    </>
  );
}