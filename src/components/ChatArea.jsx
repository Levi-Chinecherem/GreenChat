import { useRef, useEffect } from 'react';
import Message from './Message';
import MessageInput from './MessageInput';

export default function ChatArea({
  activeChat,
  messages,
  users,
  currentUser,
  onSendMessage,
  onJoinGroup,
  groups // public groups to join
}) {
  const messageEndRef = useRef(null);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!activeChat) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-white rounded-lg shadow-md">
        <div className="text-6xl mb-4">💬</div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">Welcome to GreenChat</h2>
        <p className="text-gray-500 max-w-md">
          Select a conversation from the sidebar or join a public group to start chatting.
        </p>
        
        {groups.length > 0 && (
          <div className="mt-8 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Public Groups You Can Join</h3>
            <ul className="space-y-3">
              {groups.map(group => (
                <li key={group.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                  <span>{group.avatar} {group.name}</span>
                  <button 
                    onClick={() => onJoinGroup(group.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm transition-colors"
                  >
                    Join
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col bg-white rounded-lg shadow-md overflow-hidden">
      <div className="border-b border-gray-200 p-4 flex items-center">
        <span className="text-xl mr-2">
          {activeChat.type === 'private' ? activeChat.user.avatar : activeChat.group.avatar}
        </span>
        <h2 className="text-xl font-semibold text-gray-800">
          {activeChat.type === 'private' ? activeChat.user.name : activeChat.group.name}
        </h2>
        {activeChat.type === 'group' && (
          <span className="ml-2 text-sm text-gray-500">
            ({activeChat.group.members.length} members)
          </span>
        )}
      </div>

      <div className="flex-grow p-4 overflow-y-auto bg-gray-50">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map(message => (
              <Message
                key={message.id}
                message={message}
                sender={users.find(u => u.id === message.senderId)}
                isOwnMessage={message.senderId === currentUser.id}
                showSender={activeChat.type === 'group'}
              />
            ))}
            <div ref={messageEndRef} />
          </div>
        )}
      </div>

      <MessageInput onSendMessage={onSendMessage} />
    </div>
  );
}