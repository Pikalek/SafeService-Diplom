import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Globe,
  Moon,
  Bell,
  Lock,
  Eye,
  ChevronRight,
} from "lucide-react";

export function SettingsScreen() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState<"ru" | "kk">("ru");
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    orders: true,
    messages: true,
    promotions: false,
  });

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-200">
        <button onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Настройки</h1>
        <p className="text-gray-600">Управление приложением</p>
      </div>

      {/* Language */}
      <div className="px-6 py-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Основные</h2>
        <div className="bg-white rounded-2xl shadow-sm">
          <div className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-blue-700" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">Язык интерфейса</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setLanguage("ru")}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      language === "ru"
                        ? "bg-blue-700 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Русский
                  </button>
                  <button
                    onClick={() => setLanguage("kk")}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      language === "kk"
                        ? "bg-blue-700 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Қазақша
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Theme */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Moon className="w-6 h-6 text-gray-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Темная тема</h3>
                <p className="text-sm text-gray-600">Снижает нагрузку на глаза</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-700"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="px-6 pb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Уведомления</h2>
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Bell className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">О заказах</h3>
                  <p className="text-sm text-gray-600">Статус выполнения</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.orders}
                  onChange={(e) =>
                    setNotifications({ ...notifications, orders: e.target.checked })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-700"></div>
              </label>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Bell className="w-6 h-6 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Сообщения</h3>
                  <p className="text-sm text-gray-600">Новые чаты</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.messages}
                  onChange={(e) =>
                    setNotifications({ ...notifications, messages: e.target.checked })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-700"></div>
              </label>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Bell className="w-6 h-6 text-purple-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Акции</h3>
                  <p className="text-sm text-gray-600">Специальные предложения</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.promotions}
                  onChange={(e) =>
                    setNotifications({
                      ...notifications,
                      promotions: e.target.checked,
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-700"></div>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="px-6 pb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Конфиденциальность и безопасность
        </h2>
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Lock className="w-6 h-6 text-blue-700" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Конфиденциальность</h3>
                <p className="text-sm text-gray-600">Управление данными</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Eye className="w-6 h-6 text-gray-700" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">Видимость профиля</h3>
                <p className="text-sm text-gray-600">Кто видит ваши данные</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* About */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">SafeService</p>
          <p className="text-xs text-gray-500">Версия 1.0.0</p>
          <div className="mt-3 flex justify-center gap-4 text-sm">
            <button className="text-blue-700">Условия использования</button>
            <span className="text-gray-300">|</span>
            <button className="text-blue-700">Политика конфиденциальности</button>
          </div>
        </div>
      </div>
    </div>
  );
}
