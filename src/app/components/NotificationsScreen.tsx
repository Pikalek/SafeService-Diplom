import { useNavigate } from 'react-router';
import { ArrowLeft, MessageSquare, CheckCircle, Phone } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export function NotificationsScreen() {
  const navigate = useNavigate();
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-md px-6 pt-12 pb-4 border-b border-gray-100 flex items-center gap-4 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-100 rounded-full active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">{t('Уведомления')}</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Первая карточка - Уведомление от Асқара */}
        <div className="bg-white rounded-[32px] p-5 shadow-sm border border-blue-50">
          <div className="flex gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-200">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900">{t('Мастер ответил!')}</h3>
                <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded-full uppercase">{t('Новое')}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                {/* Исправлено имя на реального мастера и сообщение, как в чатах */}
                {t('Асқар: "30 минуттан кейін боламын. Дайын болыңыз."')}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate(-1)}
              className="py-3 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm active:scale-95 transition-transform"
            >
              {t('Позже')}
            </button>
            <button
              onClick={() => navigate('/chat/1')}
              className="py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md shadow-blue-100 active:scale-95 transition-all"
            >
              {t('Ответить')}
            </button>
          </div>
        </div>

        {/* Вторая карточка - Заказ завершен */}
        <div className="bg-white rounded-[32px] p-5 shadow-sm border border-green-50">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-bold text-gray-900">{t('Заказ завершен')}</h3>
                <span className="text-[10px] text-gray-400">14:20</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">{t('Услуга "Ремонт крана" выполнена. Не забудьте оценить работу мастера!')}</p>
              <button
                onClick={() => navigate('/app/orders')}
                className="mt-3 text-sm font-bold text-green-600 underline active:opacity-60 transition-opacity block"
              >
                {t('Оставить отзыв')}
              </button>
            </div>
          </div>
        </div>

        {/* Третья карточка - Пропущенный звонок */}
        <div className="bg-red-50 rounded-[32px] p-5 border border-red-100">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
              <Phone className="w-6 h-6 text-red-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-red-900">{t('Пропущенный звонок')}</h3>
              <p className="text-sm text-red-700 mt-1 leading-relaxed">
                {t('Мастер не смог до вас дозвониться. Свяжитесь с ним как можно скорее через чат.')}
              </p>
              <button
                onClick={() => navigate('/app/messages')}
                className="mt-2 text-xs font-bold text-red-600 uppercase tracking-wider"
              >
                {t('Перезвонить в чате')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}