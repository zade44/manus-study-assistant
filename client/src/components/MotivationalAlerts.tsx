import React, { useState, useEffect } from 'react';
import { AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Alert {
  id: string;
  message: string;
  type: 'harsh' | 'encouraging' | 'warning';
  timestamp: Date;
}

const harshMessages = [
  'تخيل نفسك بعد 20 سنة كفاشل تام. هل ستندم على إهدار هذا اليوم بالذات؟',
  'كل ثانية تضيعها الآن هي ثانية من مستقبلك تختفي. هل تريد حقاً أن تضيعها؟',
  'بينما أنت تتأخر، هناك آخرون يدرسون ويتقدمون. أين ستكون أنت بعد سنة؟',
  'الفشل ليس خياراً. الآن هو وقت العمل الجاد، وليس وقت الراحة.',
  'تذكر: لا أحد سيعطيك ما تستحقه. عليك أن تأخذه بنفسك من خلال العمل الجاد.',
  'هل تريد أن تكون من أفضل الطلاب؟ إذاً لا تتصرف مثل الأسوأ.',
  'الألم الآن أم الندم لاحقاً؟ اختر الآن.',
  'كل دقيقة تقضيها في الدراسة الآن هي استثمار في مستقبلك. لا تضيع فرصتك.',
];

const encouragingMessages = [
  '💪 أنت تقوم بعمل رائع! استمر بهذه الطاقة!',
  '🔥 هذا هو الروح! أنت على الطريق الصحيح!',
  '⭐ كل جلسة دراسة تقربك من أحلامك!',
  '🚀 أنت تحرز تقدماً حقيقياً! لا تستسلم!',
];

interface MotivationalAlertsProps {
  isSessionActive?: boolean;
  sessionType?: 'study' | 'break';
}

export default function MotivationalAlerts({ isSessionActive = false, sessionType = 'study' }: MotivationalAlertsProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showManualAlert, setShowManualAlert] = useState(false);

  useEffect(() => {
    if (!isSessionActive) return;

    const interval = setInterval(() => {
      if (sessionType === 'study') {
        const randomMessage = harshMessages[Math.floor(Math.random() * harshMessages.length)];
        const newAlert: Alert = {
          id: Date.now().toString(),
          message: randomMessage,
          type: 'harsh',
          timestamp: new Date(),
        };
        setAlerts((prev) => [...prev, newAlert]);

        setTimeout(() => {
          setAlerts((prev) => prev.filter((a) => a.id !== newAlert.id));
        }, 8000);
      }
    }, 180000); // Every 3 minutes during study session

    return () => clearInterval(interval);
  }, [isSessionActive, sessionType]);

  const removeAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const triggerHarshAlert = () => {
    const randomMessage = harshMessages[Math.floor(Math.random() * harshMessages.length)];
    const newAlert: Alert = {
      id: Date.now().toString(),
      message: randomMessage,
      type: 'harsh',
      timestamp: new Date(),
    };
    setAlerts((prev) => [...prev, newAlert]);

    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== newAlert.id));
    }, 8000);
  };

  const triggerEncouragingAlert = () => {
    const randomMessage = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
    const newAlert: Alert = {
      id: Date.now().toString(),
      message: randomMessage,
      type: 'encouraging',
      timestamp: new Date(),
    };
    setAlerts((prev) => [...prev, newAlert]);

    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== newAlert.id));
    }, 6000);
  };

  return (
    <div className="space-y-4">
      {/* Alert Display */}
      <div className="fixed top-4 right-4 left-4 md:left-auto md:w-96 z-50 space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border-l-4 shadow-lg animate-in slide-in-from-top-2 fade-in ${
              alert.type === 'harsh'
                ? 'bg-red-50 border-red-600 text-red-800'
                : 'bg-green-50 border-green-600 text-green-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-sm">{alert.type === 'harsh' ? '⚠️ تحذير صارم' : '✨ تشجيع'}</p>
                <p className="text-sm mt-1">{alert.message}</p>
              </div>
              <button
                onClick={() => removeAlert(alert.id)}
                className="flex-shrink-0 text-current opacity-50 hover:opacity-100"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Control Panel */}
      <div className="bg-white rounded-2xl border-2 border-red-200 p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">⚡ التنبيهات التحفيزية</h2>
        <p className="text-slate-600 mb-6">احصل على تنبيهات صارمة لتبقى مركزاً على أهدافك</p>

        <div className="space-y-3">
          <Button
            onClick={triggerHarshAlert}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-all"
          >
            🔥 إرسال تحذير صارم
          </Button>

          <Button
            onClick={triggerEncouragingAlert}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-all"
          >
            💪 إرسال رسالة تشجيع
          </Button>
        </div>

        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 mt-6 border-l-4 border-red-600">
          <p className="text-red-700 font-semibold text-sm">
            💡 نصيحة: التنبيهات الصارمة تُرسل تلقائياً كل 3 دقائق أثناء جلسة الدراسة. يمكنك أيضاً إرسالها يدوياً!
          </p>
        </div>
      </div>
    </div>
  );
}
