import React, { createContext, useContext, useState, useEffect } from "react";
import { dictionary } from "../utils/dictionary";
import { orders as mockOrders } from "../app/data/mockData";

// --- ФУНКЦИЯ ЦЕНТРАЛИЗОВАННОЙ ЗАЩИТЫ ОТ XSS (Глобальный санитайзер ввода) ---
export const sanitizeInput = (text: string): string => {
  if (!text) return "";
  return text
    .replace(/</g, "&lt;")   // Нейтрализует открывающие HTML-теги <
    .replace(/>/g, "&gt;")   // Нейтрализует закрывающие HTML-теги >
    .replace(/"/g, "&quot;") // Экранирует двойные кавычки, ломая атрибуты тегов
    .replace(/'/g, "&#x27;") // Экранирует одинарные кавычки
    .replace(/\//g, "&#x2F;") // Обезвреживает закрывающие слеши в потенциальных тегах вроде </script>
    .replace(/<\/?[^>]+(>|$)/g, ""); // Регулярное выражение жестко вырезает любые остаточные структуры HTML
};

interface UserData {
  name: string;
  phone: string;
  email: string;
  bio: string;
  skills: string;
  category: string;
  price: string;
  isProvider: boolean;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  isDocumentsVerified: boolean;
}

export interface GlobalReview {
  orderId: string;
  providerId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GlobalOrder {
  id: string;
  providerId: string;
  providerName: string;
  providerPhoto: string;
  service: string;
  price: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "in-progress" | "completed" | "cancelled";
  description?: string;
}

interface AppContextType {
  lang: "ru" | "kk";
  setLang: (lang: "ru" | "kk") => void;
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
  translate: (text: string, lang: "ru" | "kk") => string;
  t: (text: string) => string;
  user: UserData;
  setUser: (user: UserData) => void;
  reviews: GlobalReview[];
  addReview: (review: GlobalReview) => void;
  ordersList: GlobalOrder[];
  completeOrder: (orderId: string) => void;
  addNewOrder: (orderData: Omit<GlobalOrder, "id" | "status">) => void;
  
  // Экспортируем утилиту ИБ, чтобы ее можно было вызывать из любого экрана через useApp()
  sanitizeInput: (text: string) => string;
}

const translations: any = {
  ru: {
    search: "Поиск услуг...",
    categories: "Категории",
    login: "Вход",
    register: "Регистрация",
    forgotPassword: "Забыли пароль?",
    settings: "Настройки",
    theme: "Темная тема"
  },
  kk: {
    search: "Қызметтерді іздеу...",
    categories: "Санаттар",
    login: "Кіру",
    register: "Тіркелу",
    forgotPassword: "Құпия сөзді ұмыттыңыз ба?",
    settings: "Баптаулар",
    theme: "Қараңғы режим"
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<"ru" | "kk">(() => {
    const saved = localStorage.getItem("app_lang");
    return (saved === "kk" || saved === "ru") ? saved : "ru";
  });

  useEffect(() => {
    localStorage.setItem("app_lang", lang);
  }, [lang]);

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("is_dark") === "true";
  });

  useEffect(() => {
    localStorage.setItem("is_dark", isDark.toString());
    const authPages = ['/login', '/register', '/forgot-password'];
    const isAuthPage = authPages.some(page => window.location.pathname.includes(page));

    if (isDark && !isAuthPage) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const translate = (text: string, targetLang: "ru" | "kk") => {
    if (targetLang === "ru") return text;
    return (dictionary[targetLang] as any)?.[text] ?? text;
  };

  const t = (text: string): string => {
    if (translations[lang] && translations[lang][text]) {
      return translations[lang][text];
    }
    return translate(text, lang);
  };

  const [user, setInternalUser] = useState<UserData>(() => {
    const saved = localStorage.getItem("user_data");
    const defaultData = {
      name: "Бекзат",
      phone: "+7 (777) 123-45-67",
      email: "bekzat@example.com",
      bio: "",
      skills: "",
      category: "Клининг",
      price: "",
      isProvider: false,
      isPhoneVerified: true,
      isEmailVerified: false,
      isDocumentsVerified: false
    };
    return saved ? { ...defaultData, ...JSON.parse(saved) } : defaultData;
  });

  // ИБ-ОБЕРТКА НАД СЕТТЕРОМ ПРОФИЛЯ: Автоматически фильтрует критические текстовые поля
  const setUser = (userData: UserData) => {
    const safeUser: UserData = {
      ...userData,
      name: sanitizeInput(userData.name).substring(0, 40), // Строгий лимит длины имени
      bio: sanitizeInput(userData.bio).substring(0, 200),
      skills: sanitizeInput(userData.skills).substring(0, 150),
      phone: userData.phone.replace(/[^0-9+() \-]/g, "") // Разрешаем только телефонные символы
    };
    setInternalUser(safeUser);
  };

  useEffect(() => {
    localStorage.setItem("user_data", JSON.stringify(user));
  }, [user]);

  const [reviews, setReviews] = useState<GlobalReview[]>(() => {
    const saved = localStorage.getItem("app_global_reviews");
    if (!saved) {
      const oldSaved = localStorage.getItem("submitted_reviews");
      if (oldSaved) {
        try {
          const parsed = JSON.parse(oldSaved);
          return Object.entries(parsed).map(([orderId, data]: any) => ({
            orderId,
            providerId: "3",
            author: "Александр К.",
            rating: data.rating,
            comment: sanitizeInput(data.comment), // На всякий случай фильтруем старые моки
            date: "Сегодня"
          }));
        } catch (e) { return []; }
      }
    }
    return saved ? JSON.parse(saved) : [];
  });

  const addReview = (newReview: GlobalReview) => {
    setReviews((prev) => {
      const updated = [newReview, ...prev];
      localStorage.setItem("app_global_reviews", JSON.stringify(updated));
      return updated;
    });
  };

  const [ordersList, setOrdersList] = useState<GlobalOrder[]>(() => {
    const saved = localStorage.getItem("app_orders_list");
    return saved ? JSON.parse(saved) : mockOrders;
  });

  const completeOrder = (orderId: string) => {
    setOrdersList((prevOrders) => {
      const updated = prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: "completed" as const } : order
      );
      localStorage.setItem("app_orders_list", JSON.stringify(updated));
      return updated;
    });
  };

  // ИБ-ВАЛИДАЦИЯ ПРИ СОЗДАНИИ ЗАКАЗА: Защита текстового описания от вредоносных скриптов
  const addNewOrder = (orderData: Omit<GlobalOrder, "id" | "status">) => {
    setOrdersList((prevOrders) => {
      const newOrder: GlobalOrder = {
        id: `dyn-order-${Date.now()}`,
        status: "pending",
        ...orderData,
        // Очищаем описание услуги от инъекций разметки или JS-кода
        description: orderData.description ? sanitizeInput(orderData.description).substring(0, 300) : ""
      };
      const updated = [newOrder, ...prevOrders];
      localStorage.setItem("app_orders_list", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AppContext.Provider value={{ 
      lang, setLang, isDark, setIsDark, translate,
      t, 
      user, setUser,
      reviews, addReview,
      ordersList, completeOrder, addNewOrder,
      sanitizeInput // Экспортируем функцию санитизации
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

export const useAppContext = useApp;