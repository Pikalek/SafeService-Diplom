import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Описываем структуру юзера
interface UserData {
  name: string;
  phone: string;
  email: string;
  bio: string;
  skills: string;
  category: string;
  price: string;
  isProvider: boolean;
  // Добавляем эти флаги, чтобы экраны не ругались, даже если ты не выводишь шкалу
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  isDocumentsVerified: boolean;
}

interface AppContextType {
  lang: "ru" | "kk";
  setLang: (lang: "ru" | "kk") => void;
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
  t: any;
  user: UserData;
  setUser: (user: UserData) => void;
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
  const [lang, setLang] = useState<"ru" | "kk">("ru");
  const [isDark, setIsDark] = useState(false);

  const [user, setUser] = useState<UserData>(() => {
    const saved = localStorage.getItem("user_data");
    const defaultData = {
      name: "Бекзат",
      phone: "+7 (777) 123-45-67", // Начальное значение, чтобы не было пусто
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

  useEffect(() => {
    const authPages = ['/login', '/register', '/forgot-password'];
    const isAuthPage = authPages.some(page => window.location.pathname.includes(page));

    if (isDark && !isAuthPage) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <AppContext.Provider value={{ 
      lang, setLang, isDark, setIsDark, 
      t: translations[lang],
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