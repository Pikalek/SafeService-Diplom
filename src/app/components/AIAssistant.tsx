import { useState } from 'react';
import { X, Sparkles, Search, Shield, CreditCard, AlertCircle, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useAppContext } from '../../context/AppContext';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const navigate = useNavigate();
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  const quickActions = [
    {
      id: 'find',
      title: t('Найти исполнителя'),
      description: t('Помогу подобрать лучшего специалиста'),
      icon: Search,
      color: 'bg-blue-100 text-blue-600',
      action: () => {
        navigate('/app/providers-map');
        onClose();
      },
    },
    {
      id: 'safety',
      title: t('Проверить безопасность сделки'),
      description: t('Анализ надежности исполнителя'),
      icon: Shield,
      color: 'bg-green-100 text-green-600',
      action: () => {
        navigate('/security-center');
        onClose();
      },
    },
    {
      id: 'payment',
      title: t('Помощь с оплатой'),
      description: t('Безопасные способы расчета'),
      icon: CreditCard,
      color: 'bg-purple-100 text-purple-600',
      action: () => {
        onClose();
        // Show payment help
      },
    },
    {
      id: 'report',
      title: t('Сообщить о проблеме'),
      description: t('Служба поддержки 24/7'),
      icon: AlertCircle,
      color: 'bg-red-100 text-red-600',
      action: () => {
        onClose();
        // Open support
      },
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[85vh] overflow-hidden shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">{t('Помощник SafeService')}</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
          <p className="text-blue-100 text-sm">
            {t('Чем я могу вам помочь сегодня?')}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(85vh-140px)]">
          {/* Quick Actions */}
          <div className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => {
                    setSelectedAction(action.id);
                    action.action();
                  }}
                  className="w-full text-left bg-gray-50 hover:bg-gray-100 rounded-2xl p-4 transition-all hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Suggested Questions */}
          <div className="mt-6 pt-6 border-t">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-gray-600" />
              {t('Популярные вопросы')}
            </h3>
            <div className="space-y-2">
              {[
                t('Как работает система безопасной оплаты?'),
                t('Что делать, если работа выполнена некачественно?'),
                t('Как повысить Trust Score исполнителя?'),
                t('Можно ли отменить заказ?'),
              ].map((question, index) => (
                <button
                  key={index}
                  className="w-full text-left text-sm text-blue-700 hover:text-blue-800 hover:bg-blue-50 rounded-lg px-3 py-2 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* AI Features Badge */}
          <div className="mt-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-purple-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{t('AI-помощник')}</h4>
                <p className="text-sm text-gray-600">
                  {t('Я использую искусственный интеллект для анализа безопасности сделок и подбора лучших исполнителей для вас.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
