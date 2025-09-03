export default function Header({ user, onLogout }) {
  return (
    <header className="bg-green-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold flex items-center">
          <span className="mr-2">💬</span> GreenChat
        </h1>
        {user && (
          <div className="flex items-center space-x-4">
            <span className="bg-green-700 px-3 py-1 rounded-full">
              {user.avatar} {user.name}
            </span>
            <button 
              onClick={onLogout}
              className="bg-green-900 hover:bg-green-950 px-4 py-2 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}