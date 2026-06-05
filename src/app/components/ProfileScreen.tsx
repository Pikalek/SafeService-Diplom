import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  User,
  Settings,
  Shield,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  AlertCircle,
  Edit3,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function ProfileScreen() {
  const navigate = useNavigate();
  const { user, t } = useApp(); // Добавили t для перевода
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const handleConfirmLogout = () => {
    localStorage.removeItem("authToken");
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 px-6 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center border-4 border-blue-600/30 shadow-xl overflow-hidden">
               <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
                alt="avatar" 
                className="w-full h-full object-cover"
               />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{user.name}</h2>
              <p className="text-blue-100 opacity-80">{user.phone || t("Номер не указан")}</p>
            </div>
          </div>
          
          <button 
            onClick={() => navigate('/edit-profile')}
            className="p-3 bg-white/20 hover:bg-white/30 rounded-2xl text-white transition-all active:scale-90"
          >
            <Edit3 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 -mt-4 relative z-20">
        <div className="bg-white rounded-3xl shadow-lg p-4 grid grid-cols-3 gap-4 border border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">12</div>
            <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{t("Заказов")}</div>
          </div>
          <div className="text-center border-x border-gray-100">
            <div className="text-2xl font-bold text-gray-900">3</div>
            <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{t("Избранное")}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">5.0</div>
            <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{t("Рейтинг")}</div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-6 py-6 space-y-4">
        {user.isProvider && (
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 rounded-2xl p-4 text-white shadow-md shadow-blue-200 mb-2">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-blue-100">{t("Ваш статус")}:</p>
                <p className="font-bold text-lg">{t("Специалист")} ({t(user.category)})</p>
                {user.skills && <p className="text-[10px] text-blue-100 mt-1 opacity-80">{user.skills}</p>}
              </div>
              <div className="bg-white/20 p-2 rounded-lg text-xs font-bold uppercase tracking-tighter">Active</div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
          <Link
            to="/edit-profile"
            className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{t("Мои данные")}</div>
                <div className="text-xs text-gray-500">{t("Навыки, услуги и контакты")}</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </Link>

          <Link
            to="/security-center"
            className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-700" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{t("Центр безопасности")}</div>
                <div className="text-xs text-gray-500">{t("Защита аккаунта")}</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </Link>

          <Link
            to="/settings"
            className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <Settings className="w-5 h-5 text-gray-700" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{t("Настройки")}</div>
                <div className="text-xs text-gray-500">{t("Язык и уведомления")}</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </Link>

          <Link 
            to="/notifications"
            className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 text-sm">{t("Уведомления")}</div>
                <div className="text-xs text-gray-500">{t("Настройки пушей")}</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
          <Link 
            to="/help"
            className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900 text-sm">{t("Помощь")}</div>
                <div className="text-xs text-gray-500">{t("FAQ и поддержка")}</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-300" />
          </Link>
        </div>

        <button 
          onClick={() => setShowExitConfirm(true)}
          className="w-full bg-white rounded-3xl shadow-sm flex items-center justify-between px-4 py-4 hover:bg-red-50 transition-all border border-transparent hover:border-red-100 group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
              <LogOut className="w-5 h-5 text-red-600" />
            </div>
            <div className="text-left font-semibold text-red-600 text-sm">{t("Выйти")}</div>
          </div>
          <ChevronRight className="w-5 h-5 text-red-200" />
        </button>
      </div>

      {/* Модалка подтверждения */}
      {showExitConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-6 z-[100]">
          <div className="bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl text-center">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6 mx-auto">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t("Завершить сеанс?")}</h3>
            <p className="text-gray-500 mb-8 text-sm">{t("Ваши настройки сохранятся, но придется авторизоваться снова.")}</p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={handleConfirmLogout} 
                className="w-full py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-200 active:scale-95 transition-all"
              >
                {t("Да, выйти")}
              </button>
              <button 
                onClick={() => setShowExitConfirm(false)} 
                className="w-full py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold active:scale-95 transition-all"
              >
                {t("Отмена")}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="px-6 pb-12 text-center text-xs text-gray-400 font-medium uppercase tracking-widest">
        SafeService App v1.0.0
      </div>
    </div>
  );
}
