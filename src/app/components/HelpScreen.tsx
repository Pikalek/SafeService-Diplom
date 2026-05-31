import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  ChevronDown,
  MessageCircle,
  Mail,
  ShieldCheck,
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
      answer: t(
        "Выберите нужную категорию на главном экране, найдите мастера и нажмите 'Заказать'. Обсудите детали в чате и подтвердите время визита.",
      ),
    },
    {
      question: t('Как работает система безопасной оплаты?'), // Исправлено для совпадения со словарем
      answer: t(
        'Средства резервируются в системе и переводятся исполнителю только после вашего подтверждения выполнения работы.',
      ),
    },
    {
      question: t('Что делать, если работа выполнена некачественно?'), // Исправлено для совпадения со словарем
      answer: t(
        'Вы можете открыть спор в деталях заказа. Наша поддержка проверит отчеты и поможет вернуть средства.',
      ),
    },
    {
      question: t('Как повысить Trust Score исполнителя?'),
      answer: t(
        'Оставляйте честные отзывы и оценки. Рейтинг строится на истории успешно завершенных сделок.',
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-100 rounded-full active:scale-90 transition-transform outline-none"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">{t('Помощь')}</h1>
      </div>

      <div className="p-6 pb-24">
        {/* FAQ Section */}
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          {t('Часто задаваемые вопросы')}
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left transition-colors outline-none"
              >
                <span
                  className={`font-semibold leading-tight transition-colors ${openIndex === index ? 'text-blue-600' : 'text-gray-800'}`}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-blue-600' : 'text-gray-400'}`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <h2 className="text-lg font-bold text-gray-900 mt-8 mb-4">
          {t('Связаться с нами')}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            // ИСПРАВЛЕНО: Переход теперь идет на /support-chat, а не на динамический роут чата
            onClick={() => navigate('/support-chat')}
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 active:scale-95 transition-all shadow-sm hover:border-blue-200"
          >
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-1">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm font-bold text-gray-800">
              {t('Чат поддержки')}
            </span>
          </button>

          <a
            href="mailto:support@safe-service.kz"
            className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 active:scale-95 transition-all text-center shadow-sm hover:border-gray-300"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-1">
              <Mail className="w-6 h-6 text-gray-600" />
            </div>
            <span className="text-sm font-bold text-gray-800">
              {t('Написать Email')}
            </span>
          </a>
        </div>

        {/* Safe Transaction Info */}
        <div className="mt-8 p-5 bg-white rounded-2xl border border-green-100 shadow-sm flex items-start gap-4">
          <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">
              {t('Ваша защита — наш приоритет')}
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              {t(
                'Все сделки проходят через систему безопасных платежей. Мы гарантируем возврат средств, если услуга не была оказана.',
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
