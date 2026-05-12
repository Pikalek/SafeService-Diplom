import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Mail, CheckCircle2 } from "lucide-react";
import { useAppContext } from "../../context/AppContext";

export function ForgotPasswordScreen() {
  const { lang, translate } = useAppContext();
  const t = (text: string) => translate(text, lang);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSent, setIsSent] = useState(false);
  const navigate = useNavigate();

  const handleReset = (e: FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError(t("Введите корректный Email"));
      return;
    }

    setError("");
    setIsSent(true);
  };

  if (isSent) {
    return (
      <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto px-6 justify-center text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{t("Проверьте почту")}</h2>
        <p className="text-gray-600 mb-8">
          {t("Мы отправили инструкции на")} {email}
        </p>
        <button onClick={() => navigate("/login")} className="w-full bg-blue-700 text-white py-4 rounded-xl font-semibold">
          {t("Вернуться ко входу")}
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto p-6">
      <button onClick={() => navigate(-1)} className="mb-8 w-fit"><ArrowLeft /></button>
      <div className="mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
          <Mail className="w-8 h-8 text-blue-700" />
        </div>
        <h1 className="text-3xl font-bold mb-2">{t("Восстановление")}</h1>
        <p className="text-gray-600">{t("Мы отправим вам ссылку для смены пароля")}</p>
      </div>
      <form onSubmit={handleReset} className="space-y-6">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`w-full p-4 border rounded-xl ${error ? "border-red-500 bg-red-50" : "border-gray-300"}`}
          placeholder="example@mail.com"
        />
        {error && <p className="text-red-500 text-xs">{error}</p>}
        <button type="submit" className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold">{t("Отправить")}</button>
      </form>
    </div>
  );
}
