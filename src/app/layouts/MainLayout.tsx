import { Outlet, Link, useLocation } from 'react-router';
import { Home, ShoppingBag, MessageSquare, Heart, User, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AIAssistant } from '../components/AIAssistant';
import { motion, AnimatePresence } from 'framer-motion';
// Импортируем хук из твоего контекста
import { useApp } from '../../context/AppContext';

export function MainLayout() {
  const location = useLocation();
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  // Подключаем функции перевода через useApp
  const { lang, translate } = useApp();
  const t = (text: string) => translate(text, lang);

  const navItems = [
    { path: '/app', icon: Home, label: 'Главная' },
    { path: '/app/orders', icon: ShoppingBag, label: 'Заказы' },
    { path: '/app/messages', icon: MessageSquare, label: 'Сообщения' },
    { path: '/app/favorites', icon: Heart, label: 'Избранное' },
    { path: '/app/profile', icon: User, label: 'Профиль' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 max-w-md mx-auto relative isolate overflow-hidden">
      
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname} 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12, ease: "linear" }}
          className="w-full"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      {/* AI Button */}
      <button
        onClick={() => setShowAIAssistant(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full shadow-lg flex items-center justify-center z-40"
      >
        <Sparkles className="w-6 h-6 text-white" />
      </button>

      <AIAssistant isOpen={showAIAssistant} onClose={() => setShowAIAssistant(false)} />

      {/* Навигация */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 max-w-md mx-auto h-16">
        <div className="flex justify-around items-center h-full">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center flex-1 h-full active:opacity-60"
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-700' : 'text-gray-500'}`} />
                <span className={`text-[10px] font-medium mt-1 ${isActive ? 'text-blue-700' : 'text-gray-500'}`}>
                  {/* Оборачиваем текст в t() для перевода */}
                  {t(item.label)}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}