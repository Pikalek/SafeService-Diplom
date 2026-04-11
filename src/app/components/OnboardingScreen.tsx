import { useState } from "react";
import { useNavigate } from "react-router";
import { ShieldCheck, Lock, MessageSquareText } from "lucide-react";

const slides = [
  {
    icon: ShieldCheck,
    title: "Проверенные исполнители",
    description: "Все мастера проходят тщательную проверку документов и подтверждение личности",
  },
  {
    icon: Lock,
    title: "Безопасная сделка",
    description: "Деньги переводятся исполнителю только после выполнения работы",
  },
  {
    icon: MessageSquareText,
    title: "Защищенный чат",
    description: "Все переписки защищены шифрованием для вашей безопасности",
  },
];

export function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="mb-12">
          <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center">
            <Icon className="w-16 h-16 text-blue-700" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          {slide.title}
        </h2>

        <p className="text-gray-600 text-center text-lg mb-12">
          {slide.description}
        </p>

        {/* Dots */}
        <div className="flex gap-2 mb-12">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "w-8 bg-blue-700"
                  : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6">
        <button
          onClick={handleNext}
          className="w-full bg-blue-700 text-white py-4 rounded-xl font-semibold hover:bg-blue-800 transition-colors"
        >
          {currentSlide === slides.length - 1 ? "Начать" : "Далее"}
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full text-gray-600 py-4 mt-3"
        >
          Пропустить
        </button>
      </div>
    </div>
  );
}
