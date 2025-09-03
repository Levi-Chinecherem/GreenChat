export default function Message({ message, sender, isOwnMessage, showSender }) {
  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-xs md:max-w-md rounded-lg p-3 ${isOwnMessage ? 'bg-green-100' : 'bg-white shadow-sm'}`}
      >
        {showSender && !isOwnMessage && (
          <div className="font-medium text-sm text-gray-700">
            {sender?.name || 'Unknown User'}
          </div>
        )}
        <div className="text-gray-800">{message.text}</div>
        <div className="text-xs text-gray-500 text-right mt-1">
          {new Date(message.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}