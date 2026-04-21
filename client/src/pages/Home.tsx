import React, { useState } from 'react';
import PomodoroTimer from '@/components/PomodoroTimer';
import TaskTracker from '@/components/TaskTracker';
import AmbientSounds from '@/components/AmbientSounds';
import MotivationalAlerts from '@/components/MotivationalAlerts';
import { toast } from 'sonner';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { getLoginUrl } from '@/const';

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionType, setSessionType] = useState<'study' | 'break'>('study');
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [tasksCompleted, setTasksCompleted] = useState(0);

  const handleSessionComplete = () => {
    setSessionsCompleted((prev) => prev + 1);
    toast.success('🎉 جلسة دراسة مكتملة! خذ فترة راحة الآن.');
    setSessionType('break');
  };

  const handleBreakComplete = () => {
    toast.info('⏰ انتهت فترة الراحة! هل أنت مستعد لجلسة جديدة؟');
    setSessionType('study');
  };

  // Show login button if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-4">🎯 Manus</h1>
          <p className="text-lg md:text-xl text-slate-600 mb-8">مساعدك الدراسي - استثمر في علمك</p>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="bg-red-600 hover:bg-red-700 text-white px-6 md:px-8 py-2 md:py-3 rounded-lg font-semibold text-sm md:text-base"
          >
            تسجيل الدخول
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 md:py-8 flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-5xl font-bold mb-1 md:mb-2">🎯 Manus</h1>
            <p className="text-sm md:text-xl opacity-90">استثمر في علمك لنفع أمتك</p>
            <p className="text-xs md:text-sm mt-2 opacity-75">
              جلسات مكتملة: <span className="font-bold text-lg md:text-xl">{sessionsCompleted}</span>
            </p>
          </div>
          <div className="flex flex-col gap-2 text-right">
            <p className="text-xs md:text-sm opacity-90">مرحباً، {user?.name}</p>
            <Button
              onClick={() => logout()}
              className="bg-white/20 hover:bg-white/30 text-white px-3 md:px-4 py-1 md:py-2 rounded-lg text-xs md:text-sm"
            >
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-12">
          {/* Left Column - Timer */}
          <div className="lg:col-span-1">
            <PomodoroTimer
              onSessionComplete={handleSessionComplete}
              onBreakComplete={handleBreakComplete}
            />
          </div>

          {/* Right Column - Tasks and Alerts */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">
            <TaskTracker onTasksChange={(tasks) => setTasksCompleted(tasks.filter((t) => t.completed).length)} />
            <MotivationalAlerts isSessionActive={isSessionActive} sessionType={sessionType} />
          </div>
        </div>

        {/* Ambient Sounds Section */}
        <div className="mb-6 md:mb-12">
          <AmbientSounds onSoundPlay={() => setIsSessionActive(true)} />
        </div>

        {/* Footer Stats */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 md:p-8 shadow-lg mb-6 md:mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 md:mb-6">📊 ملخص الجلسة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 md:p-6 border-l-4 border-red-600">
              <p className="text-slate-600 text-xs md:text-sm font-semibold mb-2">جلسات الدراسة</p>
              <p className="text-3xl md:text-4xl font-bold text-red-600">{sessionsCompleted}</p>
              <p className="text-xs text-slate-500 mt-2">جلسات مكتملة اليوم</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 md:p-6 border-l-4 border-blue-600">
              <p className="text-slate-600 text-xs md:text-sm font-semibold mb-2">وقت الدراسة</p>
              <p className="text-3xl md:text-4xl font-bold text-blue-600">{sessionsCompleted * 25}m</p>
              <p className="text-xs text-slate-500 mt-2">إجمالي وقت الدراسة</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 md:p-6 border-l-4 border-green-600">
              <p className="text-slate-600 text-xs md:text-sm font-semibold mb-2">المهام المكتملة</p>
              <p className="text-3xl md:text-4xl font-bold text-green-600">{tasksCompleted}</p>
              <p className="text-xs text-slate-500 mt-2">مهام أنجزتها</p>
            </div>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="bg-gradient-to-r from-red-600 to-blue-700 rounded-2xl p-4 md:p-8 text-white text-center shadow-lg mb-6 md:mb-12">
          <p className="text-lg md:text-2xl font-bold mb-2">
            "العلم فريضة على كل مسلم ومسلمة"
          </p>
          <p className="text-sm md:text-lg opacity-90">استثمر وقتك اليوم لبناء مستقبل مشرق لأمتك</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-6 md:py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="opacity-75 text-sm md:text-base">
            تم تطويره بواسطة Manus - مساعدك الدراسي
          </p>
          <p className="text-xs md:text-sm opacity-50 mt-2">
            تذكر: كل ساعة تستثمرها في العلم هي استثمار في مستقبل أمتك
          </p>
        </div>
      </footer>
    </div>
  );
}
