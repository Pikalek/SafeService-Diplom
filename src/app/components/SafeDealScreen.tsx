import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Shield, Star, CheckCircle2, AlertCircle, Lock, Clock } from 'lucide-react';
import { providers, orders } from '../data/mockData';

export function SafeDealScreen() {
  const navigate = useNavigate();
  const { orderId } = useParams();
  
  const order = orders.find((o) => o.id === orderId);
  const provider = order ? providers.find((p) => p.id === order.providerId) : null;

  if (!order || !provider) {
    return <div>Заказ не найден</div>;
  }

  const riskLevel = order.riskLevel || 'low';
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return { bg: 'bg-green-100', text: 'text-green-700', icon: 'text-green-600' };
      case 'medium':
        return { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: 'text-yellow-600' };
      case 'high':
        return { bg: 'bg-red-100', text: 'text-red-700', icon: 'text-red-600' };
      default:
        return { bg: 'bg-gray-100', text: 'text-gray-700', icon: 'text-gray-600' };
    }
  };

  const getRiskText = (level: string) => {
    switch (level) {
      case 'low':
        return 'Низкий риск';
      case 'medium':
        return 'Средний риск';
      case 'high':
        return 'Высокий риск';
      default:
        return 'Неизвестно';
    }
  };

  const colors = getRiskColor(riskLevel);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 px-6 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold text-white">Безопасная сделка</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* SafeDeal Card */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Безопасная сделка SafeService</h2>
              <p className="text-sm text-gray-600">Ваши деньги в безопасности</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 space-y-3">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm text-gray-700">
                  Деньги резервируются системой до подтверждения выполнения работы
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="text-sm text-gray-700">
                  Исполнитель получит оплату только после вашего подтверждения
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm text-gray-700">
                  Гарантия возврата средств при невыполнении услуги
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Provider Info */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Информация об исполнителе</h3>
          
          <div className="flex gap-4 mb-4">
            <img
              src={provider.photo}
              alt={provider.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-gray-900">{provider.name}</h4>
                {provider.verified && (
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{provider.rating}</span>
                </div>
                <span>•</span>
                <span>{provider.ordersCompleted} заказов</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">Trust Score</p>
              <p className="text-lg font-bold text-gray-900">{provider.trustScore}%</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1">Уровень</p>
              <p className="text-sm font-semibold text-gray-900">{provider.trustLevel}</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Документы проверены</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Профиль подтвержден</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Гарантированная безопасность</span>
            </div>
          </div>
        </div>

        {/* Risk Analysis */}
        <div className={`${colors.bg} rounded-2xl shadow-sm p-5`}>
          <div className="flex items-center gap-2 mb-4">
            {riskLevel === 'low' ? (
              <CheckCircle2 className={`w-5 h-5 ${colors.icon}`} />
            ) : (
              <AlertCircle className={`w-5 h-5 ${colors.icon}`} />
            )}
            <h3 className={`font-semibold ${colors.text}`}>Анализ безопасности</h3>
          </div>

          <div className="bg-white rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Уровень риска</span>
              <span className={`text-sm font-semibold ${colors.text}`}>{getRiskText(riskLevel)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Рейтинг исполнителя</span>
              <span className="text-sm font-semibold text-gray-900">{provider.rating} / 5.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Выполнено заказов</span>
              <span className="text-sm font-semibold text-gray-900">{provider.ordersCompleted}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Отзывы</span>
              <span className="text-sm font-semibold text-gray-900">{provider.reviewsCount}</span>
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="font-semibold text-gray-900 mb-4">Детали заказа</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Услуга</span>
              <span className="text-sm font-medium text-gray-900">{order.service}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Дата</span>
              <span className="text-sm font-medium text-gray-900">{order.date}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Время</span>
              <span className="text-sm font-medium text-gray-900">{order.time}</span>
            </div>
            <div className="pt-3 border-t flex items-center justify-between">
              <span className="font-semibold text-gray-900">Итого к оплате</span>
              <span className="text-xl font-bold text-blue-700">{order.price}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <button
            onClick={() => navigate(`/payment/${order.id}`)}
            className="w-full py-4 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
          >
            <Lock className="w-5 h-5" />
            Продолжить с защищенной оплатой
          </button>
          <button
            onClick={() => navigate(-1)}
            className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors"
          >
            Назад
          </button>
        </div>
      </div>
    </div>
  );
}
