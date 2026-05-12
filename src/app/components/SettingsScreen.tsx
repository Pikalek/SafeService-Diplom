import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Globe,
  Bell,
  Lock,
  Eye,
  ChevronRight,
} from "lucide-react";
import { useAppContext } from "../../context/AppContext";

export function SettingsScreen() {
  const navigate = useNavigate();
  
  const { lang, setLang, t } = useAppContext(); 

  const [notifications, setNotifications] = useState({
    orders: true,
    messages: true,
    promotions: false,
  });

  const [showLegal, setShowLegal] = useState<{ title: string; content: string } | null>(null);

  // Исправлено: Каждое предложение теперь оборачивается в t() отдельно,
  // чтобы функция перевода могла найти соответствие в словаре.
  const legalTexts = {
    terms: {
      title: t("Условия использования"),
      content: `${t("1. Общие положения")}\n${t("Используя SafeService, вы соглашаетесь с данными правилами.")}\n\n${t("2. Регистрация")}\n${t("Вы обязуетесь предоставлять достоверную информацию при создании профиля.")}\n\n${t("3. Безопасность")}\n${t("Сервис обеспечивает защиту транзакций, но пользователь несет ответственность за сохранность пароля.")}\n\n${t("4. Оплата")}\n${t("Все платежи проходят через защищенный шлюз. Возврат средств осуществляется согласно регламенту сервиса.")}`
    },
    privacy: {
      title: t("Политика конфиденциальности"),
      content: `${t("1. Сбор данных")}\n${t("Мы собираем только те данные, которые необходимы для работы сервиса (имя, телефон).")}\n\n${t("2. Использование")}\n${t("Ваши данные используются для связи с исполнителями и обработки заказов.")}\n\n${t("3. Передача третьим лицам")}\n${t("Мы не передаем ваши личные данные рекламным компаниям.")}\n\n${t("4. Хранение")}\n${t("Данные хранятся в зашифрованном виде на защищенных серверах.")}`
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-200">
        <button onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('Настройки')}</h1>
        <p className="text-gray-600">{t('Управление приложением')}</p>
      </div>

      {/* Language */}
      <div className="px-6 py-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('Основные')}</h2>
        <div className="bg-white rounded-2xl shadow-sm">
          <div className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Globe className="w-6 h-6 text-blue-700" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">{t('Язык интерфейса')}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setLang("ru")}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      lang === "ru"
                        ? "bg-blue-700 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Русский
                  </button>
                  <button
                    onClick={() => setLang("kk")}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      lang === "kk"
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

      {/* Notifications */}
      <div className="px-6 pb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">{t('Уведомления')}</h2>
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Bell className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t('О заказах')}</h3>
                  <p className="text-sm text-gray-600">{t('Статус выполнения')}</p>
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
                  <h3 className="font-semibold text-gray-900">{t('Сообщения')}</h3>
                  <p className="text-sm text-gray-600">{t('Новые чаты')}</p>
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
                  <h3 className="font-semibold text-gray-900">{t('Акции')}</h3>
                  <p className="text-sm text-gray-600">{t('Специальные предложения')}</p>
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
          {t('Конфиденциальность и безопасность')}
        </h2>
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
          <button 
            onClick={() => navigate("/security-center")}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Lock className="w-6 h-6 text-blue-700" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">{t('Конфиденциальность')}</h3>
                <p className="text-sm text-gray-600">{t('Управление данными')}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          <button 
            onClick={() => navigate("/security")}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Eye className="w-6 h-6 text-gray-700" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900">{t('Видимость профиля')}</h3>
                <p className="text-sm text-gray-600">{t('Кто видит ваши данные')}</p>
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
          <p className="text-xs text-gray-500">{t('Версия')} 1.0.0</p>
          <div className="mt-3 flex justify-center gap-4 text-sm">
            <button 
              onClick={() => setShowLegal(legalTexts.terms)}
              className="text-blue-700 hover:underline"
            >
              {t('Условия использования')}
            </button>
            <span className="text-gray-300">|</span>
            <button 
              onClick={() => setShowLegal(legalTexts.privacy)}
              className="text-blue-700 hover:underline"
            >
              {t('Политика конфиденциальности')}
            </button>
          </div>
        </div>
      </div>

      {/* Модальное окно для статей */}
      {showLegal && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col">
          <div className="px-6 pt-12 pb-4 border-b flex items-center gap-4">
            <button onClick={() => setShowLegal(null)}>
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <h2 className="text-xl font-bold text-gray-900">{showLegal.title}</h2>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 text-gray-600 leading-relaxed">
            {showLegal.content.split('\n').map((line, i) => (
              <p key={i} className={line.trim() === "" ? "h-2" : "mb-2"}>
                {line}
              </p>
            ))}
          </div>
          
          <div className="p-6 bg-gray-50">
            <button 
              onClick={() => setShowLegal(null)}
              className="w-full py-4 bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-200"
            >
              {t('Принять и закрыть')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}