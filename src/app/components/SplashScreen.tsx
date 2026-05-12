import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Shield } from "lucide-react";
import { useAppContext } from "../../context/AppContext"; // Импортируем хук

export function SplashScreen() {
  const navigate = useNavigate();
  const { t } = useAppContext(); // Достаем функцию перевода

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 to-blue-900 flex flex-col items-center justify-center max-w-md mx-auto">
      <div className="text-center">
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl">
            <Shield className="w-14 h-14 text-blue-700" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-3">SafeService</h1>
        
        {/* Теперь текст будет переводиться сразу при старте */}
        <p className="text-blue-100 text-lg">
          {t('Безопасные услуги рядом')}
        </p>
      </div>
    </div>
  );
}