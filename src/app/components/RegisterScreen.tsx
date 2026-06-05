import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Shield, Eye, EyeOff, Check, X } from "lucide-react";
import { useApp } from "../../context/AppContext"; // Импортируем контекст

export function RegisterScreen() {
  const { t, fetchUser } = useApp(); // Подключаем функцию перевода
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = t("Введите полное имя");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = t("Некорректный email");
    }

    if (formData.phone.length < 10) {
      newErrors.phone = t("Введите корректный номер телефона");
    }

    if (formData.password.length < 8) {
      newErrors.password = t("Пароль должен быть не менее 8 символов");
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t("Пароли не совпадают");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (validate()) {
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formData.phone,
          password: formData.password,
          fullName: formData.name,
          email: formData.email, // <--- ВЫ ЗАБЫЛИ ЭТУ СТРОКУ
          role: "client"
        }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Регистрация успешна:", data);
        const token = data.token ?? data.authToken;

        if (token) {
          localStorage.setItem("authToken", token);
          await fetchUser(token);
          navigate("/app");
        } else {
          navigate("/login");
        }
      } else {
        alert(data.error || "Ошибка регистрации");
      }
    } catch (error) {
      console.error("Ошибка сети:", error);
      alert("Сервер недоступен!");
    }
  }
};

  const getPasswordStrength = () => {
    const { password } = formData;
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength();
  const strengthLabels = [t("Слабый"), t("Средний"), t("Хороший"), t("Отличный")];
  const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500"];

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto">
      <div className="px-6 pt-12 pb-8">
        <div className="mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-blue-700" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t("Регистрация")}</h1>
          <p className="text-gray-600">{t("Создайте безопасный аккаунт")}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Имя */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t("Имя")}</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                errors.name ? "border-red-500 bg-red-50" : "border-gray-300 focus:ring-blue-700"
              }`}
              placeholder={t("Имя Фамилия")}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
          </div>

          {/* Телефон */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t("Телефон")}</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                errors.phone ? "border-red-500 bg-red-50" : "border-gray-300 focus:ring-blue-700"
              }`}
              placeholder="+7 (___) ___-__-__"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t("Email")}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                errors.email ? "border-red-500 bg-red-50" : "border-gray-300 focus:ring-blue-700"
              }`}
              placeholder="example@mail.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
          </div>

          {/* Пароль */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t("Пароль")}</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.password ? "border-red-500 bg-red-50" : "border-gray-300 focus:ring-blue-700"
                }`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            
            {formData.password && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded transition-colors ${
                        i < passwordStrength ? strengthColors[passwordStrength - 1] : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-600">
                  {passwordStrength > 0 && `${t("Надежность")}: ${strengthLabels[passwordStrength - 1]}`}
                </p>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>
            )}
          </div>

          {/* Подтверждение пароля */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t("Подтверждение пароля")}</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
                  errors.confirmPassword ? "border-red-500 bg-red-50" : "border-gray-300 focus:ring-blue-700"
                }`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {formData.confirmPassword && (
              <div className="mt-2 flex items-center gap-1 text-sm">
                {formData.password === formData.confirmPassword ? (
                  <div className="flex items-center text-green-600 gap-1">
                    <Check className="w-4 h-4" /> <span>{t("Пароли совпадают")}</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600 gap-1">
                    <X className="w-4 h-4" /> <span>{t("Пароли не совпадают")}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-4 rounded-xl font-semibold hover:bg-blue-800 transition-all shadow-sm active:scale-95"
          >
            {t("Зарегистрироваться")}
          </button>
        </form>

        <div className="mt-6 text-center">
          <span className="text-gray-600">{t("Уже есть аккаунт?")} </span>
          <Link to="/login" className="text-blue-700 font-semibold hover:underline">{t("Войти")}</Link>
        </div>
      </div>
    </div>
  );
}
