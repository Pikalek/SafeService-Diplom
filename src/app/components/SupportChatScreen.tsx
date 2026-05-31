import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Send, Bot, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
}

export function SupportChatScreen() {
  const navigate = useNavigate();
  const { t } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: t(
        'Салем! Я — ИИ-ассистент платформы. 🛡️ Я обучен на базе правил кибербезопасности и нашей Escrow-системы. Задайте любой вопрос об оплате, проверках или спорах.',
      ),
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Быстрые сценарии на старте (Quick Replies)
  const quickQuestions = [
    {
      text: t('Как работает Escrow?'),
      query: 'расскажи про escrow систему и гарантии',
    },
    {
      text: t('Мастер подозрительный'),
      query: 'что делать если мастер подозрительный или заблокирован',
    },
    {
      text: t('Как вернуть деньги?'),
      query: 'как мне вернуть мои деньги обратно на баланс',
    },
  ];

  // Автопрокрутка вниз при новом сообщении или анимации печати
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // --- УМНЫЙ СЕМАНТИЧЕСКИЙ ДВИЖОК (ЛОКАЛЬНЫЙ NLP) ---
  const analyzeIntent = (userInput: string): string => {
    // Очищаем текст от знаков препинания и делим на токены (слова)
    const tokens = userInput
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, '') // Убрали странный font-bold и правильно оставили знаки
      .split(/\s+/); // Делит по любому количеству пробелов, чтобы не плодить пустые строки

    // Расширенная ИБ и логическая база данных синонимов
    const dictionary = {
      GREETING: [
        'привет',
        'салем',
        'здравствуйте',
        'добрый день',
        'добрый вечер',
        'hi',
        'hello',
        'саламатсыз ба',
        'приветик',
      ],
      SMALL_TALK: [
        'как дела',
        'как ты',
        'что делаешь',
        'как жизнь',
        'калайсын',
        'калай',
        'ты тут',
        'как поживаешь',
      ],
      GRATITUDE: [
        'спасибо',
        'рахмет',
        'благодарю',
        'отлично',
        'супер',
        'понял',
        'спс',
        'thanks',
        'круто',
      ],
      ESCROW_PAYMENT: [
        'оплата',
        'оплатить',
        'деньги',
        'тенге',
        'карта',
        'баланс',
        'каспи',
        'сумма',
        'бабки',
        'счет',
        'заплатить',
        'escrow',
        'эскроу',
        'гарант',
        'зарезервировано',
        'төлем',
        'ақша',
      ],
      SECURITY_FRAUD: [
        'скам',
        'обман',
        'мошенник',
        'кидок',
        'украл',
        'испарился',
        'пропал',
        'не отвечает',
        'заблокирован',
        'подозрительный',
        'взлом',
        'безопасность',
        'жалоба',
        'спор',
        'арбитраж',
      ],
      ORDER_FLOW: [
        'заказ',
        'тапсырыс',
        'статус',
        'кнопка',
        'принять',
        'завершить',
        'отменить',
        'отмена',
        'сделать',
        'работа',
        'мастер',
        'исполнитель',
        'профиль',
      ],
      VERIFICATION: [
        'проверка',
        'верификация',
        'галочка',
        'паспорт',
        'удостоверение',
        'документы',
        'модерация',
        'trust',
        'рейтинг',
        'отзывы',
        'честно',
        'проверен',
      ],
    };

    // Объявляем счетчики для совпадений
    const scores = {
      GREETING: 0,
      SMALL_TALK: 0,
      GRATITUDE: 0,
      ESCROW_PAYMENT: 0,
      SECURITY_FRAUD: 0,
      ORDER_FLOW: 0,
      VERIFICATION: 0,
    };

    // Считаем пересечения токенов с базой синонимов
    tokens.forEach((token) => {
      Object.keys(dictionary).forEach((intent) => {
        const keywords = dictionary[intent as keyof typeof dictionary];
        if (
          keywords.some(
            (keyword) => token.includes(keyword) || keyword.includes(token),
          )
        ) {
          scores[intent as keyof typeof scores] += 1;
        }
      });
    });

    // Ищем категорию с максимальным весом
    let maxScore = 0;
    let finalIntent = 'UNKNOWN';

    Object.keys(scores).forEach((intent) => {
      if (scores[intent as keyof typeof scores] > maxScore) {
        maxScore = scores[intent as keyof typeof scores];
        finalIntent = intent;
      }
    });

    return maxScore > 0 ? finalIntent : 'UNKNOWN';
  };

  const processBotResponse = (text: string) => {
    setIsTyping(true);

    // Симуляция задержки ответа "мыслящего ИИ"
    setTimeout(() => {
      const intent = analyzeIntent(text);
      let botResponse = t(
        'Я распознал ваш запрос, но мне не хватает данных в текущей сессии. Пожалуйста, конкретизируйте: вас интересует оплата, отмена заказа или верификация мастера?',
      );

      switch (intent) {
        case 'GREETING':
          botResponse = t(
            'Приветствую! 👋 Рад помочь. Какой у вас вопрос по работе нашей безопасной платформы?',
          );
          break;
        case 'SMALL_TALK':
          botResponse = t(
            'Всё отлично! 🤖 Мои ИИ-алгоритмы работают на полную мощность, анализируя безопасность сделок. Готов ответить на любой ваш рабочий вопрос!',
          );
          break;
        case 'GRATITUDE':
          botResponse = t(
            'Всегда пожалуйста! Рад, что смог помочь. Наша главная задача — ваша безопасность. Нужна ли помощь по другим функциям?',
          );
          break;
        case 'ESCROW_PAYMENT':
          botResponse = t(
            "Безопасность транзакций: Платформа использует Escrow-аккаунт. Когда вы нажимаете 'Заказать', сумма резервируется внутри системы. Мастер не имеет доступа к деньгам, пока вы лично не подтвердите успешное выполнение работы.",
          );
          break;
        case 'SECURITY_FRAUD':
          botResponse = t(
            "⚡ Внимание! Если вы столкнулись с подозрительными действиями или мастер просит предоплату вне приложения, немедленно нажмите 'Открыть спор' в меню заказа. Наша ИБ-команда заморозит транзакцию и проведет расследование с возвратом средств.",
          );
          break;
        case 'ORDER_FLOW':
          botResponse = t(
            "Управление заказами: Весь цикл (Подтверждение -> В работе -> Выполнено) полностью фиксируется в системе. Каждое изменение статуса меняет распределение прав доступа к Escrow-счету. Следите за этапами во вкладке 'Мои заказы'.",
          );
          break;
        case 'VERIFICATION':
          botResponse = t(
            'Политика верификации: Синяя галочка выдается ИИ-модулем модерации только после успешной проверки биометрии лица, сверки с государственными базами данных и валидации паспорта. Это исключает создание фейковых аккаунтов.',
          );
          break;
      }

      const botMsg: Message = {
        id: Date.now() + 1,
        text: botResponse,
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1100);
  };

  const handleSend = (textToSend = inputValue) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: textToSend,
      sender: 'user',
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    processBotResponse(textToSend);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto shadow-2xl">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 border-b flex items-center gap-4 bg-white sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 bg-gray-100 rounded-full active:scale-90 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-200">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-gray-900">
                {t('Служба поддержки')}
              </span>
              <Sparkles className="w-3 h-3 text-blue-500 fill-blue-500" />
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">
              {t('Локальный ИИ-Аналитик')}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Анимация точек */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white px-4 py-3 rounded-2xl border border-gray-100 rounded-tl-none shadow-sm">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Умные подсказки Quick Replies (прячутся после начала активного диалога) */}
      {messages.length === 1 && !isTyping && (
        <div className="px-6 py-2 flex flex-col gap-2 bg-gray-50">
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
            {t('Быстрые сценарии:')}
          </p>
          <div className="flex flex-col gap-1.5">
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q.query)}
                className="text-xs bg-white text-gray-700 border border-gray-200 rounded-xl px-3 py-2.5 font-medium shadow-sm active:scale-[0.99] transition-all text-left hover:border-blue-300 hover:text-blue-700"
              >
                {q.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white border-t pb-8">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2 focus-within:border-blue-400 transition-colors">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('Задайте вопрос по ИБ или Escrow...')}
            className="flex-1 bg-transparent border-none focus:outline-none text-sm py-2"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputValue.trim()}
            className="p-2 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-200 active:scale-95 disabled:opacity-30 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
