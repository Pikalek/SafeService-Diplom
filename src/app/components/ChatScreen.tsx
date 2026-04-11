import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Send,
  Paperclip,
  Image as ImageIcon,
  Phone,
  Shield,
} from "lucide-react";
import { orders } from "../data/mockData";

interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "provider";
  timestamp: string;
}

export function ChatScreen() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      text: "Здравствуйте! Принял ваш заказ.",
      sender: "provider",
      timestamp: "10:00",
    },
    {
      id: "2",
      text: "Здравствуйте! Когда сможете приступить?",
      sender: "user",
      timestamp: "10:05",
    },
    {
      id: "3",
      text: "Буду через 30 минут",
      sender: "provider",
      timestamp: "10:25",
    },
  ]);

  if (!order) {
    return <div>Заказ не найден</div>;
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        text: message,
        sender: "user",
        timestamp: new Date().toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages([...messages, newMessage]);
      setMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Phone className="w-5 h-5 text-blue-700" />
          </button>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <img
            src={order.providerPhoto}
            alt={order.providerName}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <div className="font-semibold text-gray-900">{order.providerName}</div>
            <div className="text-sm text-gray-600">{order.service}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg w-fit">
          <Shield className="w-4 h-4" />
          <span className="font-semibold">Чат защищен</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-6 py-4 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                msg.sender === "user"
                  ? "bg-blue-700 text-white"
                  : "bg-white text-gray-900"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.sender === "user" ? "text-blue-100" : "text-gray-500"
                }`}
              >
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center text-gray-500"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center text-gray-500"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Сообщение..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent"
          />

          <button
            type="submit"
            className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
