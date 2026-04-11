import { Outlet, Link, useLocation } from "react-router";
import { Home, ShoppingBag, MessageSquare, Heart, User, Sparkles } from "lucide-react";
import { useState } from "react";
import { AIAssistant } from "../components/AIAssistant";

export function MainLayout() {
  const location = useLocation();
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  
  const navItems = [
    { path: '/app', icon: Home, label: 'Главная' },
    { path: '/app/orders', icon: ShoppingBag, label: 'Заказы' },
    { path: '/app/messages', icon: MessageSquare, label: 'Сообщения' },
    { path: '/app/favorites', icon: Heart, label: 'Избранное' },
    { path: '/app/profile', icon: User, label: 'Профиль' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 max-w-md mx-auto relative">
      <Outlet />
      
      {/* AI Assistant Floating Button */}
      <button
        onClick={() => setShowAIAssistant(true)}
        className="fixed bottom-20 right-6 w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-40 animate-pulse"
      >
        <Sparkles className="w-6 h-6 text-white" />
      </button>

      {/* AI Assistant Modal */}
      <AIAssistant isOpen={showAIAssistant} onClose={() => setShowAIAssistant(false)} />
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center flex-1 h-full"
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? 'text-blue-700' : 'text-gray-500'
                  }`}
                />
                <span
                  className={`text-xs mt-1 ${
                    isActive ? 'text-blue-700' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}