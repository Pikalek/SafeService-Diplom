import { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft,
  Send,
  Paperclip,
  Image as ImageIcon,
  Phone,
  Shield,
} from 'lucide-react';
import { orders } from '../data/mockData';
import { useAppContext } from '../../context/AppContext';

interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'provider';
  timestamp: string;
}

export function ChatScreen() {
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);
  const { orderId } = useParams();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId);

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: t('Здравствуйте! Принял ваш заказ.'),
      sender: 'provider',
      timestamp: '10:00',
    },
    {
      id: '2',
      text: t('Здравствуйте! Когда сможете приступить?'),
      sender: 'user',
      timestamp: '10:05',
    },
    {
      id: '3',
      text: t('Буду через 30 минут'),
      sender: 'provider',
      timestamp: '10:25',
    },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const triggerFileSelect = () => fileInputRef.current?.click();
  const triggerImageSelect = () => imageInputRef.current?.click();

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`${t('Файл')} "${file.name}" ${t('выбран для отправки')}`);
    }
  };

  if (!order) {
    return <div className="p-10 text-center">{t('Заказ не найден')}</div>;
  }

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        text: message,
        sender: 'user',
        timestamp: new Date().toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  return (
    <div className="h-screen bg-gray-50 max-w-md mx-auto flex flex-col overflow-hidden">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        type="file"
        accept="image/*"
        ref={imageInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 border-b border-gray-200 shadow-sm z-10">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => navigate(-1)}
            className="p-1 -ml-1 active:scale-90 transition-transform"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center active:scale-90 transition-transform">
            <Phone className="w-5 h-5 text-blue-700" />
          </button>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <img
            src={order.providerPhoto}
            alt={order.providerName}
            className="w-12 h-12 rounded-full object-cover border border-gray-100"
          />
          <div>
            <div className="font-bold text-gray-900 leading-tight">
              {order.providerName}
            </div>
            <div className="text-xs text-gray-500">{order.service}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-green-600 bg-green-50 px-2.5 py-1 rounded-full w-fit">
          <Shield className="w-3.5 h-3.5" />
          <span className="font-bold uppercase tracking-wider">
            {t('Чат защищен')}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 px-6 py-4 space-y-4 overflow-y-auto bg-[#f0f2f5]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-blue-700 text-white rounded-tr-none'
                  : 'bg-white text-gray-900 rounded-tl-none'
              }`}
            >
              <p className="text-[14px] leading-relaxed">{msg.text}</p>
              <p
                className={`text-[10px] mt-1 text-right ${
                  msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'
                }`}
              >
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4 pb-8">
        <form onSubmit={handleSend} className="flex items-center gap-1">
          <button
            type="button"
            onClick={triggerFileSelect}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-blue-700 active:scale-90 transition-all"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={triggerImageSelect}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-blue-700 active:scale-90 transition-all"
          >
            <ImageIcon className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('Сообщение...')}
            className="flex-1 px-4 py-2.5 bg-gray-100 border-none rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-700/20 text-sm transition-all"
          />

          <button
            type="submit"
            disabled={!message.trim()}
            className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white hover:bg-blue-800 disabled:opacity-40 disabled:grayscale transition-all active:scale-95 ml-1 shadow-md shadow-blue-200"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
