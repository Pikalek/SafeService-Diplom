import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Shield } from "lucide-react";

export function SplashScreen() {
  const navigate = useNavigate();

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
        
        <p className="text-blue-100 text-lg">
          Безопасные услуги рядом
        </p>
      </div>
    </div>
  );
}
