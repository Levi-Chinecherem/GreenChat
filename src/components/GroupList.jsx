export default function GroupList({ groups, activeChat, onSetActiveChat, onLeaveGroup }) {
  return (
    <ul className="space-y-2">
      {groups.map(group => (
        <li 
          key={group.id} 
          className={`p-2 rounded-lg cursor-pointer flex justify-between items-center ${activeChat && activeChat.type === 'group' && activeChat.group.id === group.id ? 'bg-green-100' : 'hover:bg-gray-100'}`}
          onClick={() => onSetActiveChat({ type: 'group', group })}
        >
          <span>{group.avatar} {group.name}</span>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onLeaveGroup(group.id);
            }}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            Leave
          </button>
        </li>
      ))}
    </ul>
  );
}