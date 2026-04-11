import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Shield, Eye, EyeOff, Fingerprint } from "lucide-react";

export function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto">
      <div className="flex-1 px-6 pt-12">
        <div className="mb-8">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-blue-700" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Вход</h1>
          <p className="text-gray-600">Рады видеть вас снова!</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email или телефон
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent"
              placeholder="example@mail.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Пароль
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-sm text-blue-700 hover:underline">
              Забыли пароль?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-4 rounded-xl font-semibold hover:bg-blue-800 transition-colors shadow-sm"
          >
            Войти
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">или</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/app")}
            className="w-full border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
          >
            <Fingerprint className="w-5 h-5" />
            Face ID / Touch ID
          </button>
        </form>

        <div className="mt-8 text-center">
          <span className="text-gray-600">Нет аккаунта? </span>
          <Link to="/register" className="text-blue-700 font-semibold hover:underline">
            Зарегистрироваться
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
          <Shield className="w-4 h-4 text-blue-700" />
          <span>Защищенный вход</span>
        </div>
      </div>
    </div>
  );
}
