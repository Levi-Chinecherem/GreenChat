export default function UserList({ users, activeChat, onSetActiveChat }) {
  return (
    <ul className="space-y-2">
      {users.map(user => (
        <li 
          key={user.id} 
          className={`p-2 rounded-lg cursor-pointer ${activeChat && activeChat.type === 'private' && activeChat.user.id === user.id ? 'bg-green-100' : 'hover:bg-gray-100'}`}
          onClick={() => onSetActiveChat({ type: 'private', user })}
        >
          {user.avatar} {user.name}
        </li>
      ))}
    </ul>
  );
}