import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, Star, Filter, Navigation } from 'lucide-react';
import { providers } from '../data/mockData';

export function ProvidersMapScreen() {
  const navigate = useNavigate();
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);

  const selectedProviderData = selectedProvider 
    ? providers.find(p => p.id === selectedProvider) 
    : null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-blue-700 px-6 pt-12 pb-4 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="text-white">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-white">Карта исполнителей</h1>
          </div>
          <button className="text-white">
            <Filter className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Map Area - Simplified representation */}
      <div className="flex-1 relative bg-gray-100">
        {/* Mock map background with grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(100, 116, 139, 0.05) 25%, rgba(100, 116, 139, 0.05) 26%, transparent 27%, transparent 74%, rgba(100, 116, 139, 0.05) 75%, rgba(100, 116, 139, 0.05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(100, 116, 139, 0.05) 25%, rgba(100, 116, 139, 0.05) 26%, transparent 27%, transparent 74%, rgba(100, 116, 139, 0.05) 75%, rgba(100, 116, 139, 0.05) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '50px 50px',
          backgroundPosition: 'center center'
        }}>
          {/* Streets representation */}
          <div className="absolute inset-0">
            <svg className="w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <line x1="0" y1="30%" x2="100%" y2="30%" stroke="#64748b" strokeWidth="3" />
              <line x1="0" y1="60%" x2="100%" y2="60%" stroke="#64748b" strokeWidth="3" />
              <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#64748b" strokeWidth="3" />
              <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#64748b" strokeWidth="3" />
            </svg>
          </div>
        </div>

        {/* User location marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg animate-pulse" />
            <div className="absolute inset-0 w-4 h-4 bg-blue-600 rounded-full opacity-30 animate-ping" />
          </div>
          <p className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-gray-700 bg-white px-2 py-1 rounded-lg shadow">
            Вы здесь
          </p>
        </div>

        {/* Provider markers */}
        {providers.map((provider, index) => {
          const positions = [
            { top: '25%', left: '40%' },
            { top: '45%', left: '65%' },
            { top: '35%', left: '25%' },
            { top: '65%', left: '45%' },
            { top: '55%', left: '75%' },
            { top: '70%', left: '30%' },
          ];

          const position = positions[index] || { top: '50%', left: '50%' };
          const isSelected = selectedProvider === provider.id;

          return (
            <button
              key={provider.id}
              onClick={() => setSelectedProvider(provider.id)}
              className="absolute z-20 group"
              style={position}
            >
              <div className={`relative transition-transform ${isSelected ? 'scale-125' : 'group-hover:scale-110'}`}>
                <div className={`w-10 h-10 rounded-full border-3 ${
                  isSelected ? 'border-blue-600 ring-4 ring-blue-200' : 'border-white'
                } shadow-lg overflow-hidden`}>
                  <img 
                    src={provider.photo} 
                    alt={provider.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {provider.verified && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
                
                {/* Tooltip */}
                {!isSelected && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                      {provider.name}
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
                  </div>
                )}
              </div>
            </button>
          );
        })}

        {/* My Location Button */}
        <button className="absolute bottom-24 right-6 z-30 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
          <Navigation className="w-5 h-5 text-blue-600" />
        </button>
      </div>

      {/* Bottom Sheet - Provider Details */}
      {selectedProviderData && (
        <div className="flex-shrink-0 bg-white rounded-t-3xl shadow-2xl p-6 max-h-72 overflow-y-auto">
          <div className="flex gap-4 mb-4">
            <img
              src={selectedProviderData.photo}
              alt={selectedProviderData.name}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">{selectedProviderData.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{selectedProviderData.category}</p>
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{selectedProviderData.rating}</span>
                </div>
                <span className="text-gray-400">•</span>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{selectedProviderData.distance}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Цена</span>
              <span className="font-semibold text-gray-900">{selectedProviderData.price}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Заказов выполнено</span>
              <span className="font-semibold text-gray-900">{selectedProviderData.ordersCompleted}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Trust Score</span>
              <span className="font-semibold text-blue-700">{selectedProviderData.trustScore}%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate(`/provider/${selectedProviderData.id}`)}
              className="py-3 bg-blue-700 text-white rounded-xl font-medium hover:bg-blue-800 transition-colors"
            >
              Подробнее
            </button>
            <button
              onClick={() => navigate(`/order/${selectedProviderData.id}`)}
              className="py-3 bg-white border border-blue-700 text-blue-700 rounded-xl font-medium hover:bg-blue-50 transition-colors"
            >
              Заказать
            </button>
          </div>
        </div>
      )}

      {/* Bottom Sheet Placeholder - when no provider selected */}
      {!selectedProviderData && (
        <div className="flex-shrink-0 bg-white rounded-t-3xl shadow-2xl p-6">
          <div className="text-center text-gray-500">
            <MapPin className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">Выберите исполнителя на карте</p>
            <p className="text-xs text-gray-400 mt-1">Нажмите на маркер для подробной информации</p>
          </div>
        </div>
      )}
    </div>
  );
}
