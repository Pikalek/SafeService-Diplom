import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Shield,
  Smartphone,
  Lock,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

export function SecurityScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-200">
        <button onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Безопасность</h1>
        <p className="text-gray-600">Управление настройками безопасности</p>
      </div>

      {/* Two-Factor Authentication */}
      <div className="px-6 py-6">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-blue-700" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">
                  Двухфакторная аутентификация
                </h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-700"></div>
                </label>
              </div>
              <p className="text-sm text-gray-600">
                Дополнительная защита вашего аккаунта через SMS или приложение
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Login History */}
      <div className="px-6 pb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">История входов</h2>
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100">
          {/* Current Session */}
          <div className="p-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Smartphone className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">iPhone 15 Pro</h3>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    Текущий
                  </span>
                </div>
                <p className="text-sm text-gray-600">Алматы, Казахстан</p>
                <p className="text-xs text-gray-500 mt-1">Сегодня, 14:23</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
            </div>
          </div>

          {/* Previous Sessions */}
          <div className="p-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Smartphone className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">MacBook Pro</h3>
                <p className="text-sm text-gray-600">Астана, Казахстан</p>
                <p className="text-xs text-gray-500 mt-1">5 марта, 2026 в 09:15</p>
              </div>
              <button className="text-sm text-red-600 font-semibold">Завершить</button>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Smartphone className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">iPad</h3>
                <p className="text-sm text-gray-600">Алматы, Казахстан</p>
                <p className="text-xs text-gray-500 mt-1">3 марта, 2026 в 18:42</p>
              </div>
              <button className="text-sm text-red-600 font-semibold">Завершить</button>
            </div>
          </div>
        </div>
      </div>

      {/* Suspicious Activity */}
      <div className="px-6 pb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Подозрительная активность
        </h2>
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">
                Уведомления о безопасности
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Мы будем уведомлять вас о любых подозрительных входах или изменениях
                в вашем аккаунте
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Включить уведомления</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-700"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="px-6 pb-6">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <button className="w-full flex items-center gap-4 text-left">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6 text-gray-700" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Изменить пароль</h3>
              <p className="text-sm text-gray-600">Последнее изменение 15 дней назад</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
