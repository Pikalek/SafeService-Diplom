import { Link } from 'react-router';
import {
  User,
  Settings,
  Shield,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react';

export function ProfileScreen() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 px-6 pt-12 pb-8">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-blue-700" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Сисенов Бекзат</h2>
            <p className="text-blue-100">+7 (777) 123-45-67</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 -mt-4">
        <div className="bg-white rounded-2xl shadow-sm p-4 grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">12</div>
            <div className="text-sm text-gray-600">Заказов</div>
          </div>
          <div className="text-center border-x border-gray-200">
            <div className="text-2xl font-bold text-gray-900">3</div>
            <div className="text-sm text-gray-600">Избранных</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">5</div>
            <div className="text-sm text-gray-600">Отзывов</div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <Link
            to="/security-center"
            className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">
                  Центр безопасности
                </div>
                <div className="text-sm text-gray-600">2FA, история входов</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>

          <div className="border-t border-gray-100">
            <Link
              to="/settings"
              className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Settings className="w-5 h-5 text-gray-700" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Настройки</div>
                  <div className="text-sm text-gray-600">
                    Язык, тема, уведомления
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>
          </div>

          <div className="border-t border-gray-100">
            <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Bell className="w-5 h-5 text-gray-700" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Уведомления</div>
                  <div className="text-sm text-gray-600">
                    Настройки оповещений
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-gray-700" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Помощь</div>
                <div className="text-sm text-gray-600">FAQ и поддержка</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors text-red-600">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <LogOut className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Выйти</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Version */}
      <div className="px-6 pb-6 text-center text-sm text-gray-500">
        Версия 1.0.0
      </div>
    </div>
  );
}
