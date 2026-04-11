import { Link } from "react-router";
import { Shield } from "lucide-react";
import { messages } from "../data/mockData";

export function MessagesScreen() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Сообщения</h1>
        <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
          <Shield className="w-4 h-4" />
          <span>Все чаты защищены</span>
        </div>
      </div>

      {/* Messages List */}
      <div className="divide-y divide-gray-100">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Нет сообщений</p>
          </div>
        ) : (
          messages.map((message) => (
            <Link
              key={message.id}
              to={`/chat/${message.orderId}`}
              className="block bg-white hover:bg-gray-50 transition-colors"
            >
              <div className="px-6 py-4 flex items-center gap-4">
                <div className="relative">
                  <img
                    src={message.providerPhoto}
                    alt={message.providerName}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  {message.unread > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-semibold">
                        {message.unread}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {message.providerName}
                    </h3>
                    <span className="text-xs text-gray-500">{message.timestamp}</span>
                  </div>
                  <p
                    className={`text-sm truncate ${
                      message.unread > 0
                        ? "text-gray-900 font-medium"
                        : "text-gray-600"
                    }`}
                  >
                    {message.lastMessage}
                  </p>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
