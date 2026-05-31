import { useState } from 'react';
import { X, Search, Shield, CreditCard, AlertCircle, MessageCircle, ChevronDown, HelpCircle } from 'lucide-react';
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
  
  // Состояние для открытия конкретного вопроса (аккордеон)
  const [openQuestionIndex, setOpenQuestionIndex] = useState<number | null>(null);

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
      title: t('Безопасность сделки'),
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
        // Логика помощи с оплатой
        onClose();
      },
    },
    {
  id: 'report',
  title: t('Сообщить о проблеме'),
  description: t('Служба поддержки 24/7'),
  icon: AlertCircle,
  color: 'bg-red-100 text-red-600',
  action: () => {
    // Используем ровно тот путь, который указан в твоем router
    navigate('/support-chat'); 
    onClose();
  },
},
  ];

  const faqs = [
    {
      question: t('Как работает система безопасной оплаты?'),
      answer: t('Средства резервируются в системе и переводятся исполнителю только после вашего подтверждения выполнения работы.')
    },
    {
      question: t('Что делать, если работа выполнена некачественно?'),
      answer: t('Вы можете открыть спор в деталях заказа. Наша поддержка проверит отчеты и поможет вернуть средства.')
    },
    {
      question: t('Как повысить Trust Score исполнителя?'),
      answer: t('Оставляйте честные отзывы и оценки. Рейтинг строится на истории успешно завершенных сделок.')
    },
    {
      question: t('Можно ли отменить заказ?'),
      answer: t('Отмена возможна до момента, пока исполнитель не приступил к работе. В ином случае — через чат поддержки.')
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[85vh] overflow-hidden shadow-2xl animate-slide-up">
        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{t('Поддержка SafeService')}</h2>
              <p className="text-xs text-gray-500">{t('Чем мы можем вам помочь?')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(85vh-100px)]">
          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={action.action}
                  className="w-full text-left bg-gray-50 hover:bg-gray-100 rounded-2xl p-4 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 text-sm mb-0.5">{action.title}</h3>
                      <p className="text-xs text-gray-500 truncate">{action.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Popular Questions (Accordion) */}
          <div className="mt-8">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 px-1">
              <MessageCircle className="w-4 h-4 text-gray-400" />
              {t('Популярные вопросы')}
            </h3>
            <div className="space-y-1">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-50 last:border-0">
                  <button
                    onClick={() => setOpenQuestionIndex(openQuestionIndex === index ? null : index)}
                    className="w-full flex items-center justify-between text-left py-3.5 px-1 group outline-none"
                  >
                    <span className={`text-[14px] transition-colors ${openQuestionIndex === index ? 'text-blue-600 font-medium' : 'text-gray-700'}`}>
                      {faq.question}
                    </span>
                    <ChevronDown 
                      className={`w-4 h-4 transition-transform duration-300 ${openQuestionIndex === index ? 'rotate-180 text-blue-500' : 'text-gray-300'}`} 
                    />
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openQuestionIndex === index ? 'max-h-32 opacity-100 pb-4' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-[13px] text-gray-500 leading-relaxed px-1">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}