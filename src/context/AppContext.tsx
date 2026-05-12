import React, { createContext, useContext, useState, useEffect } from "react";
import { dictionary } from "../utils/dictionary";

// 1. Описываем структуру данных пользователя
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

interface AppContextType {
  lang: "ru" | "kk";
  setLang: (lang: "ru" | "kk") => void;
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
  translate: (text: string, lang: "ru" | "kk") => string;
  t: (text: string) => string;
  user: UserData;
  setUser: (user: UserData) => void;
}

// Локальные системные переводы (быстрый доступ)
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
  // --- ЛОГИКА ЯЗЫКА ---
  // Используем функцию-инициализатор, чтобы прочитать localStorage ПЕРЕД первым рендером
  const [lang, setLang] = useState<"ru" | "kk">(() => {
    const saved = localStorage.getItem("app_lang");
    return (saved === "kk" || saved === "ru") ? saved : "ru";
  });

  // Синхронизируем стейт с localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem("app_lang", lang);
    console.log("Language updated to:", lang);
  }, [lang]);

  // --- ЛОГИКА ТЕМЫ ---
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

  // --- ФУНКЦИИ ПЕРЕВОДА ---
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

  // --- ДАННЫЕ ПОЛЬЗОВАТЕЛЯ ---
  const [user, setUser] = useState<UserData>(() => {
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

  useEffect(() => {
    localStorage.setItem("user_data", JSON.stringify(user));
  }, [user]);

  return (
    <AppContext.Provider value={{ 
      lang, setLang, isDark, setIsDark, translate,
      t, 
      user, setUser 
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