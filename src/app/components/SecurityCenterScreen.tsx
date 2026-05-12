import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { 
  ArrowLeft, ShieldCheck, Lock, Smartphone, 
  ChevronRight, Mail, AppWindow, Key, CheckCircle, 
  ShieldAlert, Eye, EyeOff, AlertTriangle, Phone, ChevronDown, Search
} from 'lucide-react';
// 1. ИМПОРТИРУЕМ КОНТЕКСТ
import { useApp } from '../../context/AppContext';

// --- СПИСОК СТРАН ---
const COUNTRIES = [
  { code: '+7', label: 'Казахстан', flag: '🇰🇿' },
  { code: '+7', label: 'Россия', flag: '🇷🇺' },
  { code: '+998', label: 'Узбекистан', flag: '🇺🇿' },
  { code: '+996', label: 'Кыргызстан', flag: '🇰🇬' },
  { code: '+375', label: 'Беларусь', flag: '🇧🇾' },
  { code: '+90', label: 'Турция', flag: '🇹🇷' },
  { code: '+1', label: 'США', flag: '🇺🇸' },
  { code: '+44', label: 'Великобритания', flag: '🇬🇧' },
  { code: '+49', label: 'Германия', flag: '🇩🇪' },
  { code: '+971', label: 'ОАЭ', flag: '🇦🇪' },
];

const getPasswordStrength = (pass: string) => {
  if (!pass) return { label: 'Введите пароль', color: 'bg-gray-200', width: '0%', text: 'text-gray-400' };
  let score = 0;
  if (pass.length >= 8) score++;
  if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) score++;
  if (/\d/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;

  switch (score) {
    case 0:
    case 1: return { label: 'Очень слабый', color: 'bg-red-500', width: '25%', text: 'text-red-500' };
    case 2: return { label: 'Слабый', color: 'bg-orange-400', width: '50%', text: 'text-orange-500' };
    case 3: return { label: 'Хороший', color: 'bg-blue-500', width: '75%', text: 'text-blue-500' };
    case 4: return { label: 'Надежный', color: 'bg-green-500', width: '100%', text: 'text-green-600' };
    default: return { label: 'Слабый', color: 'bg-red-500', width: '25%', text: 'text-red-500' };
  }
};

export function SecurityCenterScreen() {
  const navigate = useNavigate();
  // 2. ПОДКЛЮЧАЕМ ГЛОБАЛЬНЫЕ ДАННЫЕ И ФУНКЦИЮ ОБНОВЛЕНИЯ
  const { user, setUser } = useApp(); 

  const [activeTab, setActiveTab] = useState<'main' | 'password' | '2fa_config'>('main');
  
  // Состояния безопасности
  const [is2FA, setIs2FA] = useState(true);
  const [method2FA, setMethod2FA] = useState<'sms' | 'app' | 'codes'>('sms');
  const [country, setCountry] = useState(COUNTRIES[0]);
  
  // 3. ПРИВЯЗЫВАЕМ ТЕКУЩИЙ НОМЕР К КОНТЕКСТУ
  const [phoneNumber, setPhoneNumber] = useState(user.phone);
  const [newPass, setNewPass] = useState('');
  const [showPass, setShowPass] = useState(false);

  // Состояния модалок и поиска
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isPhoneEditOpen, setIsPhoneEditOpen] = useState(false);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tempPhone, setTempPhone] = useState('');

  // Фильтрация стран
  const filteredCountries = useMemo(() => {
    return COUNTRIES.filter(c => 
      c.label.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.includes(searchQuery)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto font-sans pb-10 flex flex-col">
      {/* HEADER */}
      <div className="bg-blue-600 p-6 pt-12 flex items-center gap-4 sticky top-0 z-40 shadow-lg shrink-0">
        <button onClick={() => activeTab === 'main' ? navigate(-1) : setActiveTab('main')} className="p-2 bg-white/20 rounded-full text-white active:scale-90 transition-all">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-black text-white uppercase tracking-wider">
          {activeTab === 'main' ? 'Безопасность' : activeTab === 'password' ? 'Пароль' : 'Настройка 2FA'}
        </h1>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        {/* --- ГЛАВНЫЙ ЭКРАН --- */}
        {activeTab === 'main' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className={`rounded-[32px] p-6 shadow-sm border transition-all duration-700 flex items-center gap-4 ${is2FA ? 'bg-white border-gray-100' : 'bg-red-50 border-red-200 animate-pulse'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${is2FA ? 'bg-green-50 text-green-500' : 'bg-white text-red-500 shadow-md'}`}>
                {is2FA ? <ShieldCheck className="w-8 h-8" /> : <ShieldAlert className="w-8 h-8" />}
              </div>
              <div className="text-left">
                <h2 className="text-lg font-bold text-gray-900 leading-tight">{is2FA ? 'Аккаунт защищен' : 'Аккаунт уязвим'}</h2>
                <p className="text-xs text-gray-500">{is2FA ? 'Все протоколы активны' : 'Включите 2FA защиту'}</p>
              </div>
            </div>

            <div className="space-y-3">
              <button onClick={() => setActiveTab('password')} className="w-full p-5 bg-white border border-gray-100 rounded-[28px] flex items-center justify-between active:scale-[0.98] transition-all shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Lock className="w-5 h-5" /></div>
                  <div className="text-left">
                    <span className="font-bold text-sm text-gray-800 block">Пароль</span>
                    <span className={`text-[10px] font-bold ${getPasswordStrength(newPass).text}`}>Сложность: {getPasswordStrength(newPass).label}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </button>

              <button onClick={() => setActiveTab('2fa_config')} className="w-full p-5 bg-white border border-gray-100 rounded-[28px] flex items-center justify-between active:scale-[0.98] transition-all shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Smartphone className="w-5 h-5" /></div>
                  <div className="text-left">
                    <span className="font-bold text-sm text-gray-800 block">2FA Защита</span>
                    <span className={`text-[9px] font-black uppercase tracking-widest ${is2FA ? 'text-green-600' : 'text-red-500'}`}>{is2FA ? 'Включена' : 'Отключена'}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300" />
              </button>

              {/* КНОПКА С НОМЕРОМ - ОТОБРАЖАЕТ ДАННЫЕ ИЗ КОНТЕКСТА */}
              <button onClick={() => { setTempPhone(''); setIsPhoneEditOpen(true); }} className="w-full p-5 bg-white border border-gray-100 rounded-[28px] flex items-center justify-between active:scale-[0.98] transition-all shadow-sm">
                <div className="flex items-center gap-4 text-left">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Phone className="w-5 h-5" /></div>
                  <div>
                    <span className="font-bold text-sm text-gray-800 block">Номер телефона</span>
                    <span className="text-[10px] text-gray-400 font-medium italic">{user.phone}</span>
                  </div>
                </div>
                <span className="text-[10px] text-blue-600 font-black px-3 py-1 bg-blue-50 rounded-full uppercase">Edit</span>
              </button>
            </div>
          </div>
        )}

        {/* --- ЭКРАН 2FA --- */}
        {activeTab === '2fa_config' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <p className="text-[11px] text-center text-gray-400 font-bold uppercase tracking-widest mb-2">Выберите метод входа</p>
            {[
              { id: 'sms', title: 'SMS-код', desc: user.phone, icon: Mail },
              { id: 'app', title: 'Authenticator App', desc: 'Google / Authy', icon: AppWindow, tag: 'NEW' },
              { id: 'codes', title: 'Резервные коды', desc: '8 одноразовых ключей', icon: Key },
            ].map((m) => (
              <button 
                key={m.id}
                onClick={() => { setMethod2FA(m.id as any); setIs2FA(true); }}
                className={`w-full p-5 rounded-[28px] border transition-all flex items-center justify-between ${
                  is2FA && method2FA === m.id ? 'bg-white border-blue-500 shadow-md scale-[1.02]' : 'bg-white border-gray-100 opacity-60'
                }`}
              >
                <div className="flex items-center gap-4 text-left">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${is2FA && method2FA === m.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <m.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                      {m.title} {m.tag && <span className="text-[8px] bg-blue-600 text-white px-1.5 rounded-md">{m.tag}</span>}
                    </h4>
                    <p className="text-[10px] text-gray-400">{m.desc}</p>
                  </div>
                </div>
                {is2FA && method2FA === m.id && <CheckCircle className="w-6 h-6 text-blue-600" />}
              </button>
            ))}
            {is2FA && (
              <button onClick={() => setIsConfirmModalOpen(true)} className="w-full py-4 text-red-500 font-bold text-[10px] uppercase tracking-widest hover:bg-red-50 rounded-2xl transition-colors mt-2">
                Отключить защиту
              </button>
            )}
            <button onClick={() => setActiveTab('main')} className="w-full py-4 bg-gray-900 text-white rounded-[20px] font-bold active:scale-95 transition-all mt-4">Готово</button>
          </div>
        )}

        {/* --- ЭКРАН ПАРОЛЯ --- */}
        {activeTab === 'password' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 space-y-6">
              <div className="relative text-left">
                <label className="text-[10px] font-black uppercase text-gray-400 ml-2 mb-2 block">Новый пароль</label>
                <div className="relative">
                  <input 
                    type={showPass ? "text" : "password"} 
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="Минимум 8 символов" 
                    className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 ring-blue-500/20 transition-all font-medium text-gray-900 pr-12" 
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors">
                    {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="mt-4 px-1">
                  <span className={`text-[9px] font-black uppercase ${getPasswordStrength(newPass).text}`}>Надежность: {getPasswordStrength(newPass).label}</span>
                  <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden mt-1.5">
                    <div className={`h-full transition-all duration-700 ${getPasswordStrength(newPass).color}`} style={{ width: getPasswordStrength(newPass).width }} />
                  </div>
                </div>
              </div>
              <button onClick={() => setActiveTab('main')} className="w-full py-4 bg-blue-600 text-white rounded-[20px] font-bold shadow-lg shadow-blue-100 active:scale-95 transition-all">Обновить пароль</button>
            </div>
          </div>
        )}
      </div>

      {/* МОДАЛКА: СМЕНА ТЕЛЕФОНА */}
      {isPhoneEditOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-t-[40px] p-8 animate-in slide-in-from-bottom-10 max-h-[85vh] flex flex-col shadow-2xl">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 shrink-0" />
            <h3 className="text-xl font-black text-center text-gray-900 uppercase tracking-tighter mb-6">Новый номер</h3>
            
            <div className="space-y-4 overflow-y-auto flex-1 pr-1 custom-scrollbar">
              <div className="relative">
                <button onClick={() => setShowCountryPicker(!showCountryPicker)} className="w-full flex items-center justify-between bg-gray-50 p-5 rounded-[24px] border border-gray-100 active:bg-white transition-all">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl leading-none">{country.flag}</span>
                    <span className="font-bold text-gray-900 text-sm">{country.label} ({country.code})</span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${showCountryPicker ? 'rotate-180' : ''}`} />
                </button>

                {showCountryPicker && (
                  <div className="absolute top-[85px] left-0 right-0 bg-white border border-gray-100 rounded-[24px] shadow-2xl z-50 flex flex-col max-h-[250px] overflow-hidden animate-in zoom-in-95">
                    <div className="p-3 border-b border-gray-50 sticky top-0 bg-white z-10">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                        <input placeholder="Поиск страны..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 pr-4 py-2 bg-gray-50 rounded-xl text-sm outline-none" />
                      </div>
                    </div>
                    <div className="overflow-y-auto text-left">
                      {filteredCountries.map((c) => (
                        <button key={c.label + c.code} onClick={() => { setCountry(c); setShowCountryPicker(false); setSearchQuery(''); }} className="w-full flex items-center justify-between px-5 py-4 hover:bg-blue-50 transition-colors">
                          <div className="flex items-center gap-4"><span>{c.flag}</span><span className="font-bold text-gray-700 text-sm">{c.label}</span></div>
                          <span className="text-xs font-black text-gray-300">{c.code}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 p-5 rounded-[24px] border border-gray-100 flex items-center focus-within:ring-2 ring-blue-500/10 transition-all">
                <span className="text-gray-400 font-bold mr-3 border-r border-gray-200 pr-3">{country.code}</span>
                <input type="tel" value={tempPhone} onChange={(e) => setTempPhone(e.target.value.replace(/\D/g, ''))} placeholder="000 000 00 00" className="w-full bg-transparent outline-none font-bold text-lg text-gray-900 tracking-widest" />
              </div>
            </div>

            <div className="pt-6 space-y-3 shrink-0">
              {/* 4. ОБНОВЛЕННАЯ КНОПКА: ТЕПЕРЬ ОНА МЕНЯЕТ НОМЕР У БЕКЗАТА */}
              <button 
                disabled={tempPhone.length < 5} 
                onClick={() => { 
                  const finalPhone = `${country.code} ${tempPhone}`;
                  setPhoneNumber(finalPhone);
                  setUser({ ...user, phone: finalPhone }); // СИНХРОНИЗАЦИЯ С КОНТЕКСТОМ
                  setIsPhoneEditOpen(false); 
                }} 
                className={`w-full py-5 rounded-[24px] font-black uppercase tracking-widest text-xs transition-all shadow-lg ${tempPhone.length >= 5 ? 'bg-blue-600 text-white shadow-blue-100 active:scale-95' : 'bg-gray-100 text-gray-300'}`}
              >
                Подтвердить смену
              </button>
              <button onClick={() => setIsPhoneEditOpen(false)} className="w-full py-4 text-gray-400 font-bold text-xs uppercase tracking-widest">Отмена</button>
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛКА: ОТКЛЮЧЕНИЕ 2FA */}
      {isConfirmModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full rounded-[32px] p-8 text-center animate-in zoom-in-95 shadow-2xl">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4"><AlertTriangle className="w-8 h-8" /></div>
            <h3 className="text-xl font-bold mb-2">Отключить защиту?</h3>
            <p className="text-sm text-gray-500 mb-8">Это сделает ваш аккаунт уязвимым для взлома.</p>
            <div className="space-y-3">
              <button onClick={() => { setIs2FA(false); setIsConfirmModalOpen(false); }} className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold active:scale-95 transition-all">Да, отключить</button>
              <button onClick={() => setIsConfirmModalOpen(false)} className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold">Отмена</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}