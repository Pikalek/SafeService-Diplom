import { useState } from "react";
import { Link } from "react-router";
import { Search, Star, CheckCircle2, Shield, Map } from "lucide-react";
import { categories, providers } from "../data/mockData";

// Icons mapping
const iconComponents: Record<string, any> = {
  Wrench: () => "🔧",
  Sparkles: () => "✨",
  Truck: () => "🚚",
  Laptop: () => "💻",
  MessageSquare: () => "💬",
  Home: () => "🏠",
};

export function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProviders = providers.filter((provider) => {
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || provider.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">SafeService</h1>
          <Link
            to="/app/providers-map"
            className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <Map className="w-5 h-5 text-white" />
          </Link>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск услуг..."
            className="w-full pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Категории</h2>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((category) => {
            const Icon = iconComponents[category.icon];
            const isSelected = selectedCategory === category.name;
            
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(isSelected ? null : category.name)}
                className={`p-4 rounded-2xl shadow-sm transition-all ${
                  isSelected
                    ? "bg-blue-700 text-white"
                    : "bg-white text-gray-700 hover:shadow-md"
                }`}
              >
                <div className="text-2xl mb-2">{Icon()}</div>
                <p className="text-xs font-medium">{category.name}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Popular Services */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {selectedCategory ? selectedCategory : "Популярные услуги"}
          </h2>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-sm text-blue-700"
            >
              Показать все
            </button>
          )}
        </div>

        <div className="space-y-4">
          {filteredProviders.map((provider) => (
            <Link
              key={provider.id}
              to={`/provider/${provider.id}`}
              className="block bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-4"
            >
              <div className="flex gap-4">
                <img
                  src={provider.photo}
                  alt={provider.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{provider.name}</h3>
                    {provider.verified && (
                      <CheckCircle2 className="w-5 h-5 text-blue-700 flex-shrink-0" />
                    )}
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
                  
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-blue-700 font-semibold">
                      {provider.price}
                    </span>
                    <div className="flex items-center gap-1 text-xs">
                      <Shield className="w-3 h-3 text-blue-600" />
                      <span className="font-semibold text-blue-600">{provider.trustScore}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {provider.verified && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-xs text-green-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Проверенный исполнитель</span>
                  </div>
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}