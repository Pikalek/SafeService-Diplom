import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Smartphone,
  Lock,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Monitor,
  Tablet
} from "lucide-react";
import { useApp } from "../../context/AppContext";

export function SecurityScreen() {
  const navigate = useNavigate();
  const { t } = useApp();

  const [sessions, setSessions] = useState([
    { id: 1, name: "MacBook Pro", city: "Астана, Казахстан", date: "5 марта, 2026 в 09:15", type: 'desktop' },
    { id: 2, name: "iPad Air", city: "Алматы, Казахстан", date: "3 марта, 2026 в 18:42", type: 'tablet' },
  ]);

  const terminateSession = (id: number) => {
    setSessions(prev => prev.filter(session => session.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto flex flex-col font-sans pb-10">
      {/* HEADER */}
      <div className="bg-blue-600 p-6 pt-12 flex items-center gap-4 sticky top-0 z-40 shadow-lg shrink-0">
        <button onClick={() => navigate(-1)} className="p-2 bg-white/20 rounded-full text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-black text-white uppercase tracking-wider">
          {t('Управление сессиями')}
        </h1>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        {/* LOGIN HISTORY */}
        <section>
          <h2 className="text-[11px] font-black uppercase text-gray-400 mb-3 ml-2 tracking-widest">
            {t('История входов')}
          </h2>
          
          <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden divide-y divide-gray-50">
            {/* Current Session */}
            <div className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-white">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">iPhone 15 Pro</h3>
                    <span className="text-[8px] bg-green-500 text-white px-2 py-0.5 rounded-full font-black uppercase">
                      {t('ONLINE')}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Алматы, Казахстан</p>
                  <p className="text-[10px] text-gray-400 mt-1 italic">{t('Текущее устройство')}</p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
            </div>

            {/* Other Sessions */}
            {sessions.map((session) => (
              <div key={session.id} className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 font-bold">
                    {session.type === 'desktop' ? <Monitor className="w-6 h-6" /> : <Tablet className="w-6 h-6" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">{session.name}</h3>
                    <p className="text-xs text-gray-500">{session.city}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{session.date}</p>
                  </div>
                  <button onClick={() => terminateSession(session.id)} className="p-2 text-red-500">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            {sessions.length === 0 && (
              <div className="p-10 text-center">
                <p className="text-xs text-gray-400 font-bold uppercase">
                  {t('Других активных сессий не найдено')}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* NOTIFICATIONS */}
        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">{t('Уведомления о входе')}</h3>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                {t('Мы пришлем пуш-уведомление, если заметим активность с нового устройства.')}
              </p>
            </div>
          </div>
        </section>

        {/* ACTION BUTTON */}
        <button onClick={() => navigate('/security-center')} className="w-full bg-white rounded-[28px] p-5 shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white">
            <Lock className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="font-bold text-gray-900">{t('Изменить пароль')}</h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase">
              {t('Последнее обновление')}: 15 {t('дней назад')}
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}