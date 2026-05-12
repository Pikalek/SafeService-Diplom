import { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router';
import { 
  ArrowLeft, 
  MapPin, 
  Star, 
  Filter, 
  Navigation, 
  Search 
} from 'lucide-react';
import { YMaps, Map, Placemark } from '@pbe/react-yandex-maps';
import { providers } from '../data/mockData';

interface Provider {
  id: string;
  name: string;
  photo: string;
  category: string;
  rating: number;
  distance: string;
  price: string;
  ordersCompleted: number;
  trustScore: number;
  verified?: boolean;
}

export function ProvidersMapScreen() {
  const navigate = useNavigate();
  const mapRef = useRef<any>(null);
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyVerified, setOnlyVerified] = useState(false);

  const almatyCenter = [43.238949, 76.889709];

  // 1. Фиксируем координаты мастеров, чтобы они не менялись при клике
  const providersWithCoords = useMemo(() => {
    return (providers as Provider[]).map((p, index) => ({
      ...p,
      // Генерируем стабильные координаты один раз
      coords: [
        almatyCenter[0] + (Math.sin(index) * 0.02), 
        almatyCenter[1] + (Math.cos(index) * 0.02)
      ]
    }));
  }, []);

  // 2. Фильтруем уже тех, у кого есть координаты
  const filteredProviders = useMemo(() => {
    return providersWithCoords.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = onlyVerified ? p.verified : true;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, onlyVerified, providersWithCoords]);

  const selectedProviderData = useMemo(() => 
    filteredProviders.find(p => p.id === selectedProviderId),
    [selectedProviderId, filteredProviders]
  );

  const goToMyLocation = () => {
    if (mapRef.current) {
      mapRef.current.setCenter(almatyCenter, 14, { duration: 500 });
    }
  };

  return (
    <div className="h-screen bg-white max-w-md mx-auto flex flex-col overflow-hidden relative">
      
      {/* Header */}
      <div className="bg-blue-600 px-6 pt-12 pb-6 text-white flex flex-col gap-4 shadow-lg z-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-1 active:scale-90 transition-all">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold tracking-tight text-white">Мастера Алматы</h1>
          </div>
          <button 
            onClick={() => setOnlyVerified(!onlyVerified)}
            className={`p-2 rounded-full transition-all ${onlyVerified ? 'bg-white text-blue-600 shadow-lg' : 'hover:bg-white/10 text-white'}`}
          >
            <Filter className="w-6 h-6" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск мастера или услуги..."
            className="w-full bg-blue-500/30 border border-blue-400/30 rounded-2xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all"
          />
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 relative bg-[#f8f9fa]">
        <YMaps query={{ lang: 'ru_RU' }}>
          <Map 
            defaultState={{ center: almatyCenter, zoom: 12 }} 
            width="100%" 
            height="100%"
            instanceRef={(ref) => (mapRef.current = ref)}
            options={{ suppressMapOpenBlock: true }}
          >
            <Placemark 
              geometry={almatyCenter} 
              options={{ preset: 'islands#blueUserCircleIcon', iconColor: '#1e4ed8' }}
            />

            {filteredProviders.map((p) => (
              <Placemark
                key={p.id}
                geometry={p.coords}
                onClick={() => setSelectedProviderId(p.id)} // Исправлено на ID
                options={{
                  preset: p.verified ? 'islands#blueEducationIcon' : 'islands#blueHomeIcon',
                  iconColor: selectedProviderId === p.id ? '#1e3a8a' : '#3b82f6'
                }}
              />
            ))}
          </Map>
        </YMaps>

        <button 
          onClick={goToMyLocation}
          className="absolute bottom-6 right-6 z-10 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center text-blue-600 active:scale-90 border border-gray-100"
        >
          <Navigation className="w-6 h-6 rotate-45" />
        </button>
      </div>

      {/* Bottom Sheet */}
      <div className={`bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-40 transition-all duration-300 ${
        selectedProviderData ? 'translate-y-0' : 'translate-y-[20%]'
      }`}>
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto my-4" />
        
        {selectedProviderData ? (
          <div className="px-6 pb-10">
            <div className="flex gap-4 mb-6">
              <div className="relative">
                <img src={selectedProviderData.photo} alt="" className="w-16 h-16 rounded-2xl object-cover" />
                {selectedProviderData.verified && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center border-2 border-white">
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 text-lg">{selectedProviderData.name}</h3>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-lg">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-bold text-yellow-700">{selectedProviderData.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500">{selectedProviderData.category}</p>
                <div className="flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{selectedProviderData.distance}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => navigate(`/provider/${selectedProviderData.id}`)} 
                className="py-3.5 bg-gray-100 text-gray-900 rounded-2xl font-bold text-sm"
              >
                Профиль
              </button>
              <button 
                onClick={() => navigate(`/order/${selectedProviderId}`)} 
                className="py-3.5 bg-blue-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-blue-200"
              >
                Заказать
              </button>
            </div>
          </div>
        ) : (
          <div className="px-6 pb-12 text-center">
            <p className="text-sm font-bold text-gray-900">Мастера Алматы</p>
            <p className="text-xs text-gray-500 mt-1">Выберите метку на карте</p>
          </div>
        )}
      </div>
    </div>
  );
}