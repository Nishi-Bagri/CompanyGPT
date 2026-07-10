function RecentChats({ chats = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6">

      <h2 className="text-xl font-bold mb-5">
        Recent Conversations
      </h2>

      {chats.length === 0 ? (
        <p className="text-slate-500">
          No conversations yet.
        </p>
      ) : (
        <div className="space-y-4">

          {chats.map((chat) => (
            <div
              key={chat.id}
              className="border-b pb-3 hover:text-blue-600 cursor-pointer"
            >
              💬 {chat.title}
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default RecentChats;