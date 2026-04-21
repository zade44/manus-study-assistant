import React, { useState, useEffect } from 'react';
import { Heart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SoundGenerator } from '@/lib/soundGenerator';

interface Alert {
  id: string;
  message: string;
  type: 'spiritual' | 'encouraging' | 'reminder';
  timestamp: Date;
}

const spiritualMessages = [
  'قال تعالى: "يرفع الله الذين آمنوا منكم والذين أوتوا العلم درجات" - العلم رفعة وشرف',
  'تذكر: العلم فريضة على كل مسلم ومسلمة. أنت تؤدي واجباً دينياً بدراستك',
  'قال النبي ﷺ: "من يرد الله به خيراً يفقهه في الدين" - الفهم والعلم من خير الله',
  'أنت تستثمر في نفسك لخدمة أمتك. هذا عمل عظيم وشريف',
  'قال تعالى: "وقل رب زدني علماً" - ادعُ الله أن يزيدك علماً ويوفقك',
  'تذكر مسؤوليتك أمام الله في استثمار وقتك وعقلك الذي وهبك إياه',
  'قال تعالى: "إن الله مع الصابرين" - استمر بصبر وثقة بالله',
  'الشباب المسلم الذي يسعى للعلم يبني مستقبلاً مشرقاً لأمته',
];

const encouragingMessages = [
  '✨ أنت تقوم بعمل عظيم. استمر بهذا الجد والاجتهاد',
  '🌟 كل ساعة تدرسها اليوم هي استثمار في غدك',
  '💡 أنت على الطريق الصحيح. لا تستسلم',
  '🎯 تركيزك الآن سيحمل ثماره غداً',
  '🌱 كل خطوة صغيرة تقربك من أحلامك',
  '💪 أنت أقوى مما تتخيل. استمر',
];

const reminderMessages = [
  'تذكر: وقتك ثمين. استثمره فيما ينفعك',
  'هل تشعر بالتركيز؟ رائع! استمر في هذه الحالة',
  'خذ نفساً عميقاً وركز. أنت تستطيع',
  'تذكر هدفك. لماذا بدأت؟ استمر لتحقيقه',
  'الآن هو الوقت المناسب. لا تؤجل',
];

interface MotivationalAlertsProps {
  isSessionActive?: boolean;
  sessionType?: 'study' | 'break';
}

export default function MotivationalAlerts({ isSessionActive = false, sessionType = 'study' }: MotivationalAlertsProps) {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    if (!isSessionActive) return;

    const interval = setInterval(() => {
      if (sessionType === 'study') {
        const allMessages = [
          ...spiritualMessages.map(msg => ({ message: msg, type: 'spiritual' as const })),
          ...reminderMessages.map(msg => ({ message: msg, type: 'reminder' as const })),
        ];
        
        const randomItem = allMessages[Math.floor(Math.random() * allMessages.length)];
        const newAlert: Alert = {
          id: Date.now().toString(),
          message: randomItem.message,
          type: randomItem.type,
          timestamp: new Date(),
        };
        setAlerts((prev) => [...prev, newAlert]);

        // Play gentle notification sound
        playGentleSound();

        setTimeout(() => {
          setAlerts((prev) => prev.filter((a) => a.id !== newAlert.id));
        }, 10000);
      }
    }, 180000); // Every 3 minutes during study session

    return () => clearInterval(interval);
  }, [isSessionActive, sessionType]);

  const removeAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const triggerSpiritualAlert = () => {
      const randomMessage = spiritualMessages[Math.floor(Math.random() * spiritualMessages.length)];
    const newAlert: Alert = {
      id: Date.now().toString(),
      message: randomMessage,
      type: 'spiritual',
      timestamp: new Date(),
    };
    setAlerts((prev) => [...prev, newAlert]);
    SoundGenerator.playMeditationBell();

    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== newAlert.id));
    }, 10000);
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
    SoundGenerator.playSoftChime();

    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== newAlert.id));
    }, 8000);
  };

  const playGentleSound = () => {
    // Play subtle alert sound for motivational reminders
    SoundGenerator.playSubtleAlert();
  };

  return (
    <div className="space-y-4">
      {/* Alert Display */}
      <div className="fixed top-4 right-4 left-4 md:left-auto md:w-96 z-50 space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border-l-4 shadow-lg animate-in slide-in-from-top-2 fade-in ${
              alert.type === 'spiritual'
                ? 'bg-blue-50 border-blue-600 text-blue-800'
                : alert.type === 'encouraging'
                ? 'bg-green-50 border-green-600 text-green-800'
                : 'bg-amber-50 border-amber-600 text-amber-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <Heart size={20} className="flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-sm">
                  {alert.type === 'spiritual' ? '📖 تذكير روحي' : alert.type === 'encouraging' ? '✨ تشجيع' : '💭 تذكير'}
                </p>
                <p className="text-sm mt-1 leading-relaxed">{alert.message}</p>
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
      <div className="bg-white rounded-2xl border-2 border-blue-200 p-6 md:p-8 shadow-lg">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">💭 التنبيهات التربوية</h2>
        <p className="text-slate-600 mb-6 text-sm md:text-base">تنبيهات روحية وتشجيعية لتبقى مركزاً على أهدافك وتذكرك بمسؤوليتك أمام الله</p>

        <div className="space-y-3">
          <Button
            onClick={triggerSpiritualAlert}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all text-sm md:text-base"
          >
            📖 تذكير روحي
          </Button>

          <Button
            onClick={triggerEncouragingAlert}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-all text-sm md:text-base"
          >
            ✨ رسالة تشجيع
          </Button>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mt-6 border-l-4 border-blue-600">
          <p className="text-blue-700 font-semibold text-xs md:text-sm leading-relaxed">
            💡 التنبيهات الروحية تُرسل تلقائياً كل 3 دقائق أثناء جلسة الدراسة. يمكنك أيضاً إرسالها يدوياً متى شئت!
          </p>
        </div>
      </div>
    </div>
  );
}
