export interface PriceSettings {
  amount: number;         // Числовое значение цены (например, 3000)
  type: 'hour' | 'order'; // Тип: за час или за заказ
}

export interface Provider {
  id: string;
  name: string;
  photo: string;
  rating: number;
  reviewsCount: number;
  ordersCompleted: number;
  verified: boolean;
  category: string;
  description: string;
  priceSettings: PriceSettings; // Исправлено для динамического перевода цен
  services: string[];
  documentsVerified: boolean;
  profileConfirmed: boolean;
  guaranteedSafe: boolean;
  trustScore: number; // 0-100
  trustLevel: 'Bronze' | 'Silver' | 'Gold' | 'Verified Pro';
  phoneVerified: boolean;
  emailVerified: boolean;
  distance?: string; // расстояние от пользователя
  lat?: number; // координаты для карты (Алматы)
  lng?: number;
}

export interface Order {
  id: string;
  providerId: string;
  providerName: string;
  providerPhoto: string;
  service: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  price: string;
  description: string;
  trackingSteps?: OrderTrackingStep[];
  riskLevel?: 'low' | 'medium' | 'high';
}

export interface OrderTrackingStep {
  id: string;
  title: string;
  completed: boolean;
  timestamp?: string;
}

export interface Message {
  id: string;
  orderId: string;
  providerName: string;
  providerPhoto: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

export const categories = [
  { id: '1', name: 'Ремонт', icon: 'Wrench' },
  { id: '2', name: 'Уборка', icon: 'Sparkles' },
  { id: '3', name: 'Доставка', icon: 'Truck' },
  { id: '4', name: 'IT услуги', icon: 'Laptop' },
  { id: '5', name: 'Консультации', icon: 'MessageSquare' },
  { id: '6', name: 'Бытовые услуги', icon: 'Home' },
];

// Геолокация Алматы (Центр): ~43.2389, 76.8897
export const providers: Provider[] = [
  {
    id: '1',
    name: 'Асқар Рахымбаев',
    photo: 'https://images.unsplash.com/photo-1676630656246-3047520adfdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoYW5keW1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mjk5NzgyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviewsCount: 127,
    ordersCompleted: 245,
    verified: true,
    category: 'Ремонт',
    description: 'Профессиональный мастер по ремонту. Электрика, сантехника, мелкий бытовой ремонт.',
    priceSettings: { amount: 3000, type: 'hour' },
    services: ['Электрика', 'Сантехника', 'Мелкий ремонт', 'Установка техники'],
    documentsVerified: true,
    profileConfirmed: true,
    guaranteedSafe: true,
    trustScore: 95,
    trustLevel: 'Verified Pro',
    phoneVerified: true,
    emailVerified: true,
    distance: '5 км',
    lat: 43.245000,
    lng: 76.905000,
  },
  {
    id: '2',
    name: 'Әлия Сүлейменова',
    photo: 'https://images.unsplash.com/photo-1763495195143-f3d6650630f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjbGVhbmVyJTIwd29tYW58ZW58MXx8fHwxNzczMDE0NDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5.0,
    reviewsCount: 89,
    ordersCompleted: 156,
    verified: true,
    category: 'Уборка',
    description: 'Качественная уборка квартир и офисов. Опыт работы более 5 лет. Все моющие средства привожу с собой.',
    priceSettings: { amount: 2500, type: 'hour' },
    services: ['Генеральная уборка', 'Поддерживающая уборка', 'Мойка окон', 'Химчистка'],
    documentsVerified: true,
    profileConfirmed: true,
    guaranteedSafe: true,
    trustScore: 90,
    trustLevel: 'Gold',
    phoneVerified: true,
    emailVerified: true,
    distance: '3 км',
    lat: 43.230000,
    lng: 76.875000,
  },
  {
    id: '3',
    name: 'Дәурен Қожахметов',
    photo: 'https://images.unsplash.com/photo-1768633647910-7e6fb53e5b0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJVCUyMHNwZWNpYWxpc3QlMjB0ZWNobmljaWFufGVufDF8fHx8MTc3MzA1MjM3MHww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviewsCount: 201,
    ordersCompleted: 312,
    verified: true,
    category: 'IT услуги',
    description: 'Опытный IT специалист. Компьютерная помощь, настройка роутеров, установка Windows и программного обеспечения.',
    priceSettings: { amount: 4000, type: 'hour' },
    services: ['Настройка ПК', 'Установка ПО', 'Ремонт компьютеров', 'Настройка сети'],
    documentsVerified: true,
    profileConfirmed: true,
    guaranteedSafe: true,
    trustScore: 85,
    trustLevel: 'Silver',
    phoneVerified: true,
    emailVerified: true,
    distance: '7 км',
    lat: 43.250000,
    lng: 76.930000,
  },
  {
    id: '4',
    name: 'Мұрат Аманжолов',
    photo: 'https://images.unsplash.com/photo-1543499459-d1460946bdc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMGNvdXJpZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMwNTIzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    reviewsCount: 342,
    ordersCompleted: 567,
    verified: true,
    category: 'Доставка',
    description: 'Быстрая и надежная доставка по городу. Работаю круглосуточно. Любые документы и посылки.',
    priceSettings: { amount: 1500, type: 'order' },
    services: ['Доставка еды', 'Доставка посылок', 'Доставка документов', 'Экспресс доставка'],
    documentsVerified: true,
    profileConfirmed: true,
    guaranteedSafe: true,
    trustScore: 80,
    trustLevel: 'Bronze',
    phoneVerified: true,
    emailVerified: true,
    distance: '10 км',
    lat: 43.260000,
    lng: 76.890000,
  },
  {
    id: '5',
    name: 'Динара Оспанова',
    photo: 'https://images.unsplash.com/photo-1758524056096-6bedf35a33f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjb25zdWx0YW50JTIwYWR2aXNvcnxlbnwxfHx8fDE3NzMwNTIzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviewsCount: 78,
    ordersCompleted: 134,
    verified: true,
    category: 'Консультации',
    description: 'Бизнес-консультант. Помогу с развитием вашего бизнеса, маркетинговой стратегией и финансовым планированием.',
    priceSettings: { amount: 5000, type: 'hour' },
    services: ['Бизнес консультации', 'Маркетинг', 'Финансовое планирование', 'Стратегия'],
    documentsVerified: true,
    profileConfirmed: true,
    guaranteedSafe: true,
    trustScore: 95,
    trustLevel: 'Verified Pro',
    phoneVerified: true,
    emailVerified: true,
    distance: '2 км',
    lat: 43.225000,
    lng: 76.915000,
  },
  {
    id: '6',
    name: 'Нұрлан Сәдуақасов',
    photo: 'https://images.unsplash.com/photo-1741418566305-8568a8a6f221?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXBhaXIlMjB0ZWNobmljaWFuJTIwd29ya2VyfGVufDF8fHx8MT7MzA1MjM3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviewsCount: 156,
    ordersCompleted: 289,
    verified: true,
    category: 'Бытовые услуги',
    description: 'Мастер на все руки. Сборка мебели, бытовой монтаж, ремонтные работы по дому.',
    priceSettings: { amount: 2000, type: 'hour' },
    services: ['Сборка мебели', 'Монтаж', 'Мелкий ремонт', 'Установка техники'],
    documentsVerified: true,
    profileConfirmed: true,
    guaranteedSafe: true,
    trustScore: 85,
    trustLevel: 'Silver',
    phoneVerified: true,
    emailVerified: true,
    distance: '4 км',
    lat: 43.235000,
    lng: 76.860000,
  },
];

export const orders: Order[] = [
  {
    id: '1',
    providerId: '1',
    providerName: 'Асқар Рахымбаев',
    providerPhoto: 'https://images.unsplash.com/photo-1676630656246-3047520adfdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoYW5keW1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mjk5NzgyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    service: 'Ремонт электрики',
    date: '2026-05-27',
    time: '14:00',
    status: 'confirmed',
    price: '6000 ₸',
    description: 'Нужно починить розетку в спальне',
    trackingSteps: [
      { id: '1', title: 'Заказ подтвержден', completed: true, timestamp: '2026-05-27 10:00' },
      { id: '2', title: 'Мастер в пути', completed: false },
      { id: '3', title: 'Работа завершена', completed: false },
    ],
    riskLevel: 'low',
  },
  {
    id: '2',
    providerId: '2',
    providerName: 'Әлия Сүлейменова',
    providerPhoto: 'https://images.unsplash.com/photo-1763495195143-f3d6650630f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjbGVhbmVyJTIwd29tYW58ZW58MXx8fHwxNzczMDE0NDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    service: 'Генеральная уборка',
    date: '2026-05-29',
    time: '10:00',
    status: 'pending',
    price: '12000 ₸',
    description: 'Уборка 3-комнатной квартиры',
  },
  {
    id: '3',
    providerId: '3',
    providerName: 'Дәурен Қожахметов',
    providerPhoto: 'https://images.unsplash.com/photo-1768633647910-7e6fb53e5b0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJVCUyMHNwZWNpYWxpc3QlMjB0ZWNobmljaWFufGVufDF8fHx8MT7MzA1MjM3MHww&ixlib=rb-4.1.0&q=80&w=1080',
    service: 'Настройка компьютера',
    date: '2026-05-20',
    time: '16:00',
    status: 'completed',
    price: '8000 ₸',
    description: 'Переустановка операционной системы Windows и настройка драйверов.',
  },
];

export const messages: Message[] = [
  {
    id: '1',
    orderId: '1',
    providerName: 'Асқар Рахымбаев',
    providerPhoto: 'https://images.unsplash.com/photo-1676630656246-3047520adfdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoYW5keW1hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3Mjk5NzgyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    lastMessage: 'Буду через 30 минут.',
    timestamp: '18:25',
    unread: 2,
  },
  {
    id: '2',
    orderId: '2',
    providerName: 'Әлия Сүлейменова',
    providerPhoto: 'https://images.unsplash.com/photo-1763495195143-f3d6650630f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjbGVhbmVyJTIwd29tYW58ZW58MXx8fHwxNzczMDE0NDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    lastMessage: 'Хорошо, ожидаю подтверждения заказа.',
    timestamp: 'Вчера',
    unread: 0,
  },
];