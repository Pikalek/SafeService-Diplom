import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export function HelpScreen() {
  const navigate = useNavigate();
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: t('Как заказать услугу?'),
      answer: t("Выберите нужную категорию на главном экране, найдите мастера и нажмите 'Заказать'. Обсудите детали в чате и подтвердите время визита."),
    },
    {
      question: t('Как работает безопасная сделка?'),
      answer: t('Деньги резервируются на платформе и переводятся мастеру только после того, как вы подтвердите успешное выполнение работы в приложении.'),
    },
    {
      question: t('Что делать, если мастер не пришел?'),
      answer: t("Вы можете отменить заказ в разделе 'Мои заказы'. Зарезервированные средства мгновенно вернутся на ваш баланс."),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-100 rounded-full active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">{t('Помощь')}</h1>
      </div>

      <div className="p-6">
        {/* FAQ Section */}
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {t('Часто задаваемые вопросы')}
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left transition-colors"
              >
                <span className="font-semibold text-gray-800 leading-tight">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-blue-600 w-5 h-5" />
                ) : (
                  <ChevronDown className="text-gray-400 w-5 h-5" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-5 pb-4 text-sm text-gray-600 animate-in slide-in-from-top-2 duration-200">
                  <div className="pt-2 border-t border-gray-50">
                    {faq.answer}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">
          {t('Связаться с нами')}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/support-chat')}
            className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-2xl border border-blue-100 active:scale-95 transition-all shadow-sm shadow-blue-100/50"
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-1">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm font-bold text-blue-700">
              {t('Чат с поддержкой')}
            </span>
          </button>

          <a
            href={`mailto:support@diplom-app.kz?subject=${t('Вопрос из приложения')}`}
            className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-2xl border border-gray-100 active:scale-95 transition-all text-center"
          >
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mb-1">
              <Mail className="w-6 h-6 text-gray-600" />
            </div>
            <span className="text-sm font-bold text-gray-800">
              {t('Написать Email')}
            </span>
          </a>
        </div>

        <div className="mt-8 p-4 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
          <p className="text-xs font-medium leading-relaxed opacity-90">
            {t('Наш ИИ-помощник работает 24/7 и готов ответить на технические вопросы мгновенно.')}
          </p>
        </div>
      </div>
    </div>
  );
}
