import { useParams, useNavigate, Link } from "react-router";
import {
  ArrowLeft,
  Star,
  MapPin,
  CheckCircle2,
  Shield,
  FileCheck,
  Heart,
} from "lucide-react";
import { providers } from "../data/mockData";
import { TrustScoreBadge } from "./TrustScoreBadge";
import { useApp } from "../../context/AppContext"; // Импортируем контекст

export function ProviderProfileScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useApp(); // Подключаем функцию перевода
  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return <div className="p-10 text-center font-bold">{t("Исполнитель не найден")}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header with Image */}
      <div className="relative">
        <img
          src={provider.photo}
          alt={provider.name}
          className="w-full h-64 object-cover"
        />
        
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>

        <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
          <Heart className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* Profile Info */}
      <div className="px-6 py-6 bg-white">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {provider.name}
            </h1>
            <p className="text-gray-600">{t(provider.category)}</p>
          </div>
          {provider.verified && (
            <div className="flex items-center gap-1 text-blue-700 bg-blue-100 px-3 py-1.5 rounded-full">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-semibold">{t("Проверен")}</span>
            </div>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="font-bold text-lg">{provider.rating}</span>
            <span className="text-gray-600">({provider.reviewsCount} {t("отзывов")})</span>
          </div>
          <div className="text-gray-600">
            {provider.ordersCompleted} {t("заказов")}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap gap-3 mb-4">
          {provider.documentsVerified && (
            <div className="flex items-center gap-1.5 text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg">
              <FileCheck className="w-4 h-4" />
              <span>{t("Документы проверены")}</span>
            </div>
          )}
          {provider.profileConfirmed && (
            <div className="flex items-center gap-1.5 text-xs text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t("Профиль подтвержден")}</span>
            </div>
          )}
        </div>

        {provider.guaranteedSafe && (
          <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-xl">
            <Shield className="w-5 h-5" />
            <span className="font-semibold">{t("Гарантия безопасной сделки")}</span>
          </div>
        )}
      </div>

      {/* Trust Score */}
      <div className="px-6 py-6 bg-gray-50">
        <TrustScoreBadge provider={provider} detailed />
      </div>

      {/* Description */}
      <div className="px-6 py-6 bg-white mt-2">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">{t("Описание")}</h2>
        <p className="text-gray-700 leading-relaxed">{provider.description}</p>
      </div>

      {/* Services */}
      <div className="px-6 py-6 bg-white mt-2">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">{t("Услуги")}</h2>
        <div className="flex flex-wrap gap-2">
          {provider.services.map((service, index) => (
            <div
              key={index}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm"
            >
              {t(service)}
            </div>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="px-6 py-6 bg-white mt-2">
        <h2 className="text-lg font-semibold text-gray-900 mb-2">{t("Стоимость")}</h2>
        <div className="text-2xl font-bold text-blue-700">{provider.price}</div>
      </div>

      {/* Reviews Preview */}
      <div className="px-6 py-6 bg-white mt-2 mb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">{t("Отзывы")}</h2>
          <button className="text-sm text-blue-700 font-semibold">
            {t("Все отзывы")}
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="border-b border-gray-100 pb-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">5 {t("дней назад")}</span>
            </div>
            <p className="text-gray-700">
              {t("Отличный мастер! Все сделал быстро и качественно. Рекомендую!")}
            </p>
            <p className="text-sm text-gray-500 mt-2">Александр К.</p>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 max-w-md mx-auto">
        <Link
          to={`/order/${provider.id}`}
          className="block w-full bg-blue-700 text-white py-4 rounded-xl font-semibold text-center hover:bg-blue-800 transition-colors shadow-sm"
        >
          {t("Заказать услугу")}
        </Link>
      </div>
    </div>
  );
}