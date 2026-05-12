import { useState, useEffect } from "react"; // Добавили хуки
import { Link } from "react-router";
import { Star, CheckCircle2, Heart } from "lucide-react";
import { providers } from "../data/mockData";

export function FavoritesScreen() {
  // 1. Загружаем список ID избранных из памяти или берем дефолтные [1, 2, 3]
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : ["1", "2", "3"]; 
  });

  // 2. Сохраняем изменения в память при каждом клике
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // 3. Функция для удаления из избранного
  const toggleFavorite = (id: string) => {
    setFavoriteIds(prev => prev.filter(favId => favId !== id));
  };

  // Фильтруем массив провайдеров, оставляя только тех, чьи ID есть в избранном
  const favoriteProviders = providers.filter(p => favoriteIds.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Избранное</h1>
        <p className="text-sm text-gray-600 mt-2">
          {favoriteProviders.length} исполнителей
        </p>
      </div>

      {/* Favorites List */}
      <div className="px-6 py-6 space-y-4 pb-20">
        {favoriteProviders.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">Нет избранных исполнителей</p>
            <Link
              to="/app"
              className="inline-block mt-4 text-blue-700 font-semibold hover:underline"
            >
              Найти исполнителей
            </Link>
          </div>
        ) : (
          favoriteProviders.map((provider) => (
            <div
              key={provider.id}
              className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 transition-all active:scale-[0.98]"
            >
              <div className="flex gap-4 mb-4">
                <img
                  src={provider.photo}
                  alt={provider.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 truncate">{provider.name}</h3>
                    {/* Кнопка теперь рабочая */}
                    <button 
                      onClick={() => toggleFavorite(provider.id)}
                      className="text-red-500 p-1 hover:bg-red-50 rounded-full transition-colors active:scale-125"
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                  </div>

                  <p className="text-sm text-gray-600 mb-2">{provider.category}</p>

                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{provider.rating}</span>
                      <span className="text-gray-500">({provider.reviewsCount})</span>
                    </div>
                    <span className="text-gray-500">
                      {provider.ordersCompleted} заказов
                    </span>
                  </div>

                  <div className="mt-2">
                    <span className="text-blue-700 font-bold text-lg">
                      {provider.price} ₸/час
                    </span>
                  </div>
                </div>
              </div>

              {provider.verified && (
                <div className="mb-3 pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-2 text-xs text-green-600 font-medium bg-green-50 w-fit px-2 py-1 rounded-lg">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Проверенный исполнитель</span>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Link
                  to={`/provider/${provider.id}`}
                  className="flex-1 py-2.5 px-4 text-center text-blue-700 border-2 border-blue-700 rounded-xl font-bold hover:bg-blue-50 transition-all active:scale-95"
                >
                  Профиль
                </Link>
                <Link
                  to={`/order/${provider.id}`}
                  className="flex-1 py-2.5 px-4 text-center bg-blue-700 text-white rounded-xl font-bold hover:bg-blue-800 transition-all shadow-md shadow-blue-100 active:scale-95"
                >
                  Заказать
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}