import { Shield, CheckCircle2, Phone, Mail, FileCheck } from 'lucide-react';
import { Provider } from '../data/mockData';
import { Progress } from './ui/progress';
import { useApp } from '../../context/AppContext';

interface TrustScoreBadgeProps {
  provider: Provider;
  detailed?: boolean;
}

export function TrustScoreBadge({ provider, detailed = false }: TrustScoreBadgeProps) {
  const { t } = useApp();

  const getTrustLevelColor = (level: string) => {
    switch (level) {
      case 'Verified Pro':
        return 'bg-purple-100 text-purple-700';
      case 'Gold':
        return 'bg-yellow-100 text-yellow-700';
      case 'Silver':
        return 'bg-gray-100 text-gray-700';
      case 'Bronze':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTrustLevelIcon = (level: string) => {
    switch (level) {
      case 'Verified Pro':
        return '👑';
      case 'Gold':
        return '🥇';
      case 'Silver':
        return '🥈';
      case 'Bronze':
        return '🥉';
      default:
        return '🎖️';
    }
  };

  if (!detailed) {
    return (
      <div className="flex items-center gap-2">
        <div className={`px-2 py-1 rounded-lg text-xs font-medium ${getTrustLevelColor(provider.trustLevel)}`}>
          <span className="mr-1">{getTrustLevelIcon(provider.trustLevel)}</span>
          {t(provider.trustLevel)}
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Shield className="w-4 h-4 text-blue-600" />
          <span className="font-semibold">{provider.trustScore}%</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{t('Trust Score')}</h3>
        <div className={`px-3 py-1.5 rounded-lg text-sm font-medium ${getTrustLevelColor(provider.trustLevel)}`}>
          <span className="mr-1">{getTrustLevelIcon(provider.trustLevel)}</span>
          {t(provider.trustLevel)}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">{provider.trustScore}%</span>
          </div>
          <span className="text-sm text-gray-500">{t('Уровень доверия')}</span>
        </div>
        <Progress value={provider.trustScore} className="h-2" />
      </div>

      <div className="space-y-3 pt-3 border-t">
        <div className="flex items-center gap-3">
          {provider.phoneVerified ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
          )}
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-gray-400" />
            <span className={provider.phoneVerified ? 'text-gray-700' : 'text-gray-400'}>
              {t('Подтвержден телефон')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {provider.emailVerified ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
          )}
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-gray-400" />
            <span className={provider.emailVerified ? 'text-gray-700' : 'text-gray-400'}>
              {t('Подтвержден email')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {provider.documentsVerified ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
          )}
          <div className="flex items-center gap-2 text-sm">
            <FileCheck className="w-4 h-4 text-gray-400" />
            <span className={provider.documentsVerified ? 'text-gray-700' : 'text-gray-400'}>
              {t('Подтверждены документы')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {provider.ordersCompleted >= 50 ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
          )}
          <div className="flex items-center gap-2 text-sm">
            <span className={provider.ordersCompleted >= 50 ? 'text-gray-700' : 'text-gray-400'}>
              {t('Более 50 выполненных заказов')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}