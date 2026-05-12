import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, CheckCircle2, Clock, MapPin, Phone, MessageCircle } from 'lucide-react';
import { orders, providers } from '../data/mockData';
import { Progress } from './ui/progress';
import { useAppContext } from '../../context/AppContext';

export function OrderTrackingScreen() {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);

  const order = orders.find((o) => o.id === orderId);
  const provider = order ? providers.find((p) => p.id === order.providerId) : null;

  if (!order || !provider) {
    return <div>{t('Заказ не найден')}</div>;
  }

  const trackingSteps = order.trackingSteps || [
    { id: '1', title: 'Заказ создан', completed: true, timestamp: '2026-03-11 09:30' },
    { id: '2', title: 'Исполнитель принял заказ', completed: true, timestamp: '2026-03-11 10:00' },
    { id: '3', title: 'Исполнитель в пути', completed: false },
    { id: '4', title: 'Работа выполняется', completed: false },
    { id: '5', title: 'Заказ завершен', completed: false },
  ];

  const completedSteps = trackingSteps.filter(step => step.completed).length;
  const progress = (completedSteps / trackingSteps.length) * 100;

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return t('Ожидает подтверждения');
      case 'confirmed':
        return t('Подтвержден');
      case 'in-progress':
        return t('В процессе');
      case 'completed':
        return t('Завершен');
      case 'cancelled':
        return t('Отменен');
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'confirmed':
        return 'bg-blue-100 text-blue-700';
      case 'in-progress':
        return 'bg-purple-100 text-purple-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 px-6 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold text-white">{t('Отслеживание заказа')}</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Order Status Card */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">{t('Заказ')} #{order.id}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
              {getStatusText(order.status)}
            </span>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2 text-sm">
              <span className="text-gray-600">{t('Прогресс')}</span>
              <span className="font-semibold text-gray-900">{completedSteps} {t('из')} {trackingSteps.length}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">{t('Дата')}</p>
              <p className="text-sm font-semibold text-gray-900">{order.date}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">{t('Время')}</p>
              <p className="text-sm font-semibold text-gray-900">{order.time}</p>
            </div>
          </div>
        </div>

        {/* Tracking Steps */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-5">{t('Этапы выполнения')}</h3>

          <div className="relative">
            {trackingSteps.map((step, index) => {
              const isLast = index === trackingSteps.length - 1;
              const isCompleted = step.completed;
              const isNext = !isCompleted && index > 0 && trackingSteps[index - 1].completed;

              return (
                <div key={step.id} className="relative pb-8 last:pb-0">
                  {/* Connecting line */}
                  {!isLast && (
                    <div
                      className={`absolute left-4 top-10 w-0.5 h-full -ml-px ${
                        isCompleted ? 'bg-green-600' : 'bg-gray-200'
                      }`}
                    />
                  )}

                  <div className="relative flex items-start gap-4">
                    {/* Step icon */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isCompleted
                          ? 'bg-green-600'
                          : isNext
                          ? 'bg-blue-600'
                          : 'bg-gray-200'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : isNext ? (
                        <Clock className="w-4 h-4 text-white animate-pulse" />
                      ) : (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>

                    {/* Step content */}
                    <div className="flex-1 pt-0.5">
                      <h4
                        className={`font-medium ${
                          isCompleted ? 'text-gray-900' : isNext ? 'text-blue-700' : 'text-gray-400'
                        }`}
                      >
                        {t(step.title)}
                      </h4>
                      {step.timestamp && (
                        <p className="text-sm text-gray-500 mt-1">{step.timestamp}</p>
                      )}
                      {isNext && (
                        <p className="text-sm text-blue-600 mt-1 font-medium">{t('В процессе...')}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Provider Card */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">{t('Исполнитель')}</h3>

          <div className="flex gap-4 mb-4">
            <img
              src={provider.photo}
              alt={provider.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-1">{provider.name}</h4>
              <p className="text-sm text-gray-600">{t(order.service)}</p>
              <div className="flex items-center gap-1 mt-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">{provider.distance}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 bg-blue-700 text-white rounded-xl font-medium hover:bg-blue-800 transition-colors flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              {t('Позвонить')}
            </button>
            <button
              onClick={() => navigate(`/chat/${order.id}`)}
              className="py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              {t('Написать')}
            </button>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">{t('Детали заказа')}</h3>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500 mb-1">{t('Описание')}</p>
              <p className="text-sm text-gray-900">{t(order.description)}</p>
            </div>
            <div className="pt-3 border-t flex items-center justify-between">
              <span className="font-semibold text-gray-900">{t('Стоимость')}</span>
              <span className="text-xl font-bold text-blue-700">{order.price}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {order.status === 'in-progress' && (
          <div className="space-y-3 pb-6">
            <button className="w-full py-4 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors">
              {t('Подтвердить выполнение')}
            </button>
            <button className="w-full py-3 bg-white border border-red-200 text-red-600 rounded-xl font-medium hover:bg-red-50 transition-colors">
              {t('Сообщить о проблеме')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
