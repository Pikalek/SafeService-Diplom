import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Send, Bot, User, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function SupportChatScreen() {
  const navigate = useNavigate();
  const { t } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState([
    { id: 1, text: t("Салем! Я — ИИ-ассистент поддержки. 👋 Опишите ваш вопрос, и я помогу вам разобраться с сервисом."), sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Автопрокрутка вниз при новом сообщении
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMsg = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    
    setIsTyping(true);
    
    // Имитация логики "умного" ответа
    setTimeout(() => {
      let botResponse = t("Я передал ваш запрос техническим специалистам. Обычно они отвечают в течение 5-10 минут. Могу я помочь чем-то еще?");
      
      const lowerInput = inputValue.toLowerCase();
      
      if (lowerInput.includes("заказ") || lowerInput.includes("тапсырыс")) {
        botResponse = t("Чтобы проверить статус заказа, перейдите в раздел 'Мои заказы'. Там отображается текущий этап работы мастера.");
      } else if (lowerInput.includes("оплат") || lowerInput.includes("төлем")) {
        botResponse = t("Все оплаты проходят через нашу безопасную систему. Мастер получит деньги только после того, как вы подтвердите выполнение.");
      }

      const botMsg = { id: Date.now() + 1, text: botResponse, sender: 'bot' };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto shadow-2xl">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 border-b flex items-center gap-4 bg-white sticky top-0 z-10">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 bg-gray-100 rounded-full active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-200">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-gray-900">{t("Служба поддержки")}</span>
              <Sparkles className="w-3 h-3 text-blue-500 fill-blue-500" />
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">{t("ИИ Ассистент")}</div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-3 rounded-2xl border border-gray-100 rounded-tl-none shadow-sm">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t pb-8">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2 focus-within:border-blue-400 transition-colors">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t("Ваш вопрос...")}
            className="flex-1 bg-transparent border-none focus:outline-none text-sm py-2"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="p-2 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-200 active:scale-95 disabled:opacity-30 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}