import GroupList from './GroupList';
import UserList from './UserList';

export default function Sidebar({
  user,
  users,
  groups,
  activeChat,
  onSetActiveChat,
  onLeaveGroup,
  onCreateGroup
}) {
  const userGroups = groups.filter(group => group.members.includes(user.id));
  const otherUsers = users.filter(u => u.id !== user.id);

  return (
    <aside className="w-full md:w-64 bg-white rounded-lg shadow-md p-4 mb-4 md:mb-0 md:mr-4">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Groups</h2>
        <button 
          onClick={onCreateGroup}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg mb-3 transition-colors"
        >
          Create New Group
        </button>
        <GroupList
          groups={userGroups}
          activeChat={activeChat}
          onSetActiveChat={onSetActiveChat}
          onLeaveGroup={onLeaveGroup}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Direct Messages</h2>
        <UserList
          users={otherUsers}
          activeChat={activeChat}
          onSetActiveChat={onSetActiveChat}
        />
      </div>
    </aside>
  );
}