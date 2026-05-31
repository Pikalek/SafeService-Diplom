import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router";
import { Shield, Search, Filter, CheckCheck } from "lucide-react";
import { messages as initialMessages } from "../data/mockData";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "./ui/dropdown-menu";
import { useAppContext } from "../../context/AppContext";

interface ChatMessage {
  id: string;
  orderId: string;
  providerName: string;
  providerPhoto: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

export function MessagesScreen() {
  const navigate = useNavigate();
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);

  const [chatList, setChatList] = useState<ChatMessage[]>(() => {
    // 1. Получаем данные из localStorage
    const saved = localStorage.getItem("app_messages_state");
    let baseMessages = saved ? JSON.parse(saved) : initialMessages;
    
    // 2. ФИЛЬТРАЦИЯ: Полностью вырезаем техподдержку и ИИ
    const filtered = baseMessages.filter((msg: ChatMessage) => 
      msg.providerName !== "Служба поддержки" && 
      msg.providerName !== "SafeService AI" && 
      msg.orderId !== "support-ai" && // ID из твоего URL на скриншоте
      msg.orderId !== "ai-assistant" &&
      msg.orderId !== "system-support"
    );

    return filtered;
  });

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Эффект для принудительной очистки старого кеша (выполнится один раз)
  useEffect(() => {
    const hasCleaned = sessionStorage.getItem("cache_cleaned_v1");
    if (!hasCleaned) {
      localStorage.removeItem("app_messages_state"); // Удаляем старый кеш с поддержкой
      sessionStorage.setItem("cache_cleaned_v1", "true");
      window.location.reload(); // Перезагружаем для чистого запуска
    }
  }, []);

  // Сохраняем только отфильтрованный список
  useEffect(() => {
    localStorage.setItem("app_messages_state", JSON.stringify(chatList));
  }, [chatList]);

  const openChat = (id: string, orderId: string) => {
    setChatList((prev: ChatMessage[]) =>
      prev.map((msg: ChatMessage) => (msg.id === id ? { ...msg, unread: 0 } : msg))
    );
    setTimeout(() => {
      navigate(`/chat/${orderId}`);
    }, 150);
  };

  const markAllAsRead = () => {
    setChatList((prev: ChatMessage[]) => prev.map((msg: ChatMessage) => ({ ...msg, unread: 0 })));
  };

  const filteredMessages = useMemo(() => {
    return chatList.filter((msg: ChatMessage) => {
      const matchesSearch = msg.providerName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === "unread" ? msg.unread > 0 : true;
      return matchesSearch && matchesFilter;
    });
  }, [chatList, activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{t("Сообщения")}</h1>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 bg-gray-50 rounded-full text-gray-500 hover:bg-gray-100 transition-all active:scale-90 outline-none">
                <Filter className="w-5 h-5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2 shadow-xl border-gray-100 rounded-2xl bg-white z-50">
              <DropdownMenuItem onClick={() => setActiveFilter("all")} className="rounded-lg py-2 cursor-pointer focus:bg-gray-50 outline-none">
                {t("Все сообщения")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveFilter("unread")} className="rounded-lg py-2 cursor-pointer focus:bg-gray-50 outline-none">
                {t("Только непрочитанные")}
              </DropdownMenuItem>
              <div className="h-px bg-gray-100 my-1" />
              <DropdownMenuItem onClick={markAllAsRead} className="rounded-lg py-2 text-blue-600 font-medium cursor-pointer focus:bg-blue-50 outline-none">
                <CheckCheck className="mr-2 h-4 w-4" /> {t("Прочитать все")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder={t("Поиск чатов...")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-2xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
        </div>

        <div className="flex gap-2">
          <button onClick={() => setActiveFilter("all")} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${activeFilter === "all" ? "bg-blue-700 text-white shadow-lg shadow-blue-200" : "bg-gray-100 text-gray-500"}`}>
            {t("Все")}
          </button>
          <button onClick={() => setActiveFilter("unread")} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${activeFilter === "unread" ? "bg-blue-700 text-white shadow-lg shadow-blue-200" : "bg-gray-100 text-gray-500"}`}>
            {t("Непрочитанные")}
            {chatList.some((m: ChatMessage) => m.unread > 0) && (
              <span className={`w-1.5 h-1.5 rounded-full ${activeFilter === 'unread' ? 'bg-white' : 'bg-red-50'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-sm">{t("Чатов пока нет")}</div>
        ) : (
          filteredMessages.map((message: ChatMessage) => (
            <div key={message.id} onClick={() => openChat(message.id, message.orderId)} className="block bg-white hover:bg-gray-50 transition-all cursor-pointer border-b border-gray-50 active:bg-gray-100">
              <div className="px-6 py-4 flex items-center gap-4">
                <div className="relative">
                  <img src={message.providerPhoto} alt={message.providerName} className="w-14 h-14 rounded-full object-cover border border-gray-100 shadow-sm" />
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full" />
                  {message.unread > 0 && (
                    <div className="absolute -top-1 -left-1 min-w-[20px] h-5 bg-red-500 rounded-full flex items-center justify-center border-2 border-white px-1">
                      <span className="text-[10px] text-white font-black">{message.unread}</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between mb-0.5">
                    <h3 className="font-bold text-gray-900 truncate text-[15px]">{message.providerName}</h3>
                    <span className="text-[11px] text-gray-400 font-medium">{t(message.timestamp)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-[13px] truncate ${message.unread > 0 ? "text-gray-900 font-extrabold" : "text-gray-500"}`}>
                      {t(message.lastMessage)}
                    </p>
                    {message.unread === 0 && <CheckCheck className="w-4 h-4 text-blue-500 shrink-0" />}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Security Info */}
      <div className="px-6 pb-28 pt-4 bg-white">
        <div className="flex items-center gap-2 text-[11px] font-medium text-green-600 bg-green-50 w-fit px-3 py-1.5 rounded-lg">
          <Shield className="w-3.5 h-3.5" />
          <span>{t("Все чаты защищены сквозным шифрованием")}</span>
        </div>
      </div>
    </div>
  );
}