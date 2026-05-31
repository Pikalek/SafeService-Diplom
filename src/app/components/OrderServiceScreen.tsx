import { useState, type ChangeEvent, type FormEvent, type MouseEvent } from "react";
import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, Image, X } from "lucide-react";
import { providers } from "../data/mockData";
import { useAppContext } from "../../context/AppContext";

export function OrderServiceScreen() {
  const params = useParams();
  // Считываем id мастера из параметров роута
  const id = params.id; 
  const navigate = useNavigate();
  
  const { lang, translate, addNewOrder } = useAppContext();
  const t = (text: string) => translate(text, lang);
  
  const provider = providers.find((p) => p.id === id);

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    description: "",
  });
  const [images, setImages] = useState<string[]>([]);

  if (!provider) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 max-w-md mx-auto">
        <div className="text-center font-bold text-gray-500">{t("Исполнитель не найден")}</div>
      </div>
    );
  }

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // Имитируем загрузку (в реальном проекте здесь будет FormData или FileReader)
      const newImages = Array.from(files).map(() => "https://via.placeholder.com/150");
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement> | MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.description) return;

    // Форматируем цену для сохранения в историю
    const orderPrice = `${provider.priceSettings.amount} ₸`;

    // 1. Создаем реальный заказ в глобальном стейте / localStorage
    addNewOrder({
      providerId: provider.id,
      providerName: provider.name,
      providerPhoto: provider.photo,
      service: provider.category,
      price: orderPrice,
      date: formData.date.split("-").reverse().join("."), // Конвертируем YYYY-MM-DD в DD.MM.YYYY
      time: formData.time,
      description: formData.description,
    });

    // 2. Перенаправляем на страницу списка заказов внутри MainLayout лейаута
    navigate("/app/orders");
  };

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-200">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 p-1 hover:bg-gray-100 rounded-full transition-colors inline-block"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t("Заказ услуги")}</h1>
        <div className="flex items-center gap-3">
          <img
            src={provider.photo}
            alt={provider.name}
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <div className="font-semibold text-gray-900">{provider.name}</div>
            <div className="text-sm text-gray-600">{t(provider.category)}</div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-6 py-6 space-y-6">
        {/* Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            {t("Выберите дату")}
          </label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent bg-white"
              required
            />
          </div>
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            {t("Выберите время")}
          </label>
          <div className="relative">
            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent bg-white"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            {t("Описание задачи")}
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent resize-none bg-white text-gray-800"
            placeholder={t("Опишите подробно, что нужно сделать...")}
            required
          />
        </div>

        {/* Images */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">
            {t("Прикрепить фото (необязательно)")}
          </label>

          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-3">
              {images.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-24 object-cover rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors bg-white">
            <Image className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">{t("Нажмите для загрузки")}</span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Price Estimate */}
        <div className="bg-blue-50 p-4 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">{t("Примерная стоимость")}</span>
            <span className="text-xl font-bold text-blue-700">
              {lang === 'kk'
                ? `${provider.priceSettings.amount} ₸ бастап`
                : `от ${provider.priceSettings.amount} ₸`
              }
            </span>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            {t("Точная стоимость будет согласована с исполнителем")}
          </p>
        </div>
      </form>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 max-w-md mx-auto z-10">
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-700 text-white py-4 rounded-xl font-semibold hover:bg-blue-800 transition-colors shadow-sm active:scale-[0.99]"
        >
          {t("Отправить заказ")}
        </button>
      </div>
    </div>
  );
}