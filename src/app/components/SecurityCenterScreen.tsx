import { useNavigate } from 'react-router';
import { ArrowLeft, Shield, CheckCircle2, AlertTriangle, Smartphone, Key, Eye, Clock } from 'lucide-react';

export function SecurityCenterScreen() {
  const navigate = useNavigate();

  const securityChecks = [
    { id: '1', title: '2FA включена', icon: Smartphone, status: 'active', color: 'text-green-600' },
    { id: '2', title: 'Нет подозрительных входов', icon: Eye, status: 'safe', color: 'text-green-600' },
    { id: '3', title: 'Последняя проверка безопасности', icon: Shield, status: 'verified', color: 'text-green-600' },
  ];

  const recentLogins = [
    { id: '1', device: 'iPhone 13', location: 'Алматы, Казахстан', time: '2 часа назад', ip: '192.168.1.1', current: true },
    { id: '2', device: 'MacBook Pro', location: 'Алматы, Казахстан', time: '1 день назад', ip: '192.168.1.2', current: false },
    { id: '3', device: 'iPad Air', location: 'Алматы, Казахстан', time: '3 дня назад', ip: '192.168.1.3', current: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 px-6 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="text-white">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold text-white">Центр безопасности</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Security Status Card */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Ваш аккаунт защищен</h2>
              <p className="text-sm text-gray-600">Все проверки пройдены</p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-200">
            {securityChecks.map((check) => {
              const Icon = check.icon;
              return (
                <div key={check.id} className="flex items-center gap-3">
                  <CheckCircle2 className={`w-5 h-5 ${check.color}`} />
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-700">{check.title}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2FA Settings */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Key className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Двухфакторная аутентификация</h3>
                <p className="text-sm text-gray-500">SMS код при входе</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-green-500 rounded-full flex items-center justify-end px-1">
              <div className="w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
          <div className="bg-blue-50 rounded-xl p-3">
            <p className="text-sm text-blue-700">
              ✓ Включена защита с помощью SMS кода
            </p>
          </div>
        </div>

        {/* Recent Logins */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">История входов</h3>
          </div>

          <div className="space-y-4">
            {recentLogins.map((login) => (
              <div key={login.id} className="flex items-start gap-3 pb-4 border-b last:border-b-0">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-900">{login.device}</h4>
                    {login.current && (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                        Текущий
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{login.location}</p>
                  <p className="text-sm text-gray-400">{login.time} • {login.ip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Tips */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Советы по безопасности</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Никогда не сообщайте код 2FA посторонним</li>
                <li>• Используйте сложные пароли</li>
                <li>• Проверяйте историю входов регулярно</li>
                <li>• Сообщайте о подозрительной активности</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full py-3 bg-blue-700 text-white rounded-xl font-medium hover:bg-blue-800 transition-colors">
            Изменить пароль
          </button>
          <button className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
            Настроить 2FA
          </button>
        </div>
      </div>
    </div>
  );
}
