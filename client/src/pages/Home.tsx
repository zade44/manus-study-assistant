import React, { useState } from 'react';
import PomodoroTimer from '@/components/PomodoroTimer';
import TaskTracker from '@/components/TaskTracker';
import AmbientSounds from '@/components/AmbientSounds';
import MotivationalAlerts from '@/components/MotivationalAlerts';
import { toast } from 'sonner';

export default function Home() {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-blue-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">🎯 Manus</h1>
          <p className="text-lg md:text-xl opacity-90">مساعدك الدراسي الصارم - لا مكان للتأخير</p>
          <p className="text-sm mt-2 opacity-75">
            جلسات مكتملة: <span className="font-bold text-xl">{sessionsCompleted}</span>
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Left Column - Timer */}
          <div className="lg:col-span-1">
            <PomodoroTimer
              onSessionComplete={handleSessionComplete}
              onBreakComplete={handleBreakComplete}
            />
          </div>

          {/* Right Column - Tasks and Alerts */}
          <div className="lg:col-span-2 space-y-8">
            <TaskTracker onTasksChange={(tasks) => setTasksCompleted(tasks.filter((t) => t.completed).length)} />
            <MotivationalAlerts isSessionActive={isSessionActive} sessionType={sessionType} />
          </div>
        </div>

        {/* Ambient Sounds Section */}
        <div className="mb-12">
          <AmbientSounds onSoundPlay={() => setIsSessionActive(true)} />
        </div>

        {/* Footer Stats */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">📊 ملخص الجلسة</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 border-l-4 border-red-600">
              <p className="text-slate-600 text-sm font-semibold mb-2">جلسات الدراسة</p>
              <p className="text-4xl font-bold text-red-600">{sessionsCompleted}</p>
              <p className="text-xs text-slate-500 mt-2">جلسات مكتملة اليوم</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border-l-4 border-blue-600">
              <p className="text-slate-600 text-sm font-semibold mb-2">وقت الدراسة</p>
              <p className="text-4xl font-bold text-blue-600">{sessionsCompleted * 25}m</p>
              <p className="text-xs text-slate-500 mt-2">إجمالي وقت الدراسة</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 border-l-4 border-green-600">
              <p className="text-slate-600 text-sm font-semibold mb-2">المهام المكتملة</p>
              <p className="text-4xl font-bold text-green-600">{tasksCompleted}</p>
              <p className="text-xs text-slate-500 mt-2">مهام أنجزتها</p>
            </div>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="mt-12 bg-gradient-to-r from-red-600 to-blue-700 rounded-2xl p-8 text-white text-center shadow-lg">
          <p className="text-2xl font-bold mb-2">
            "الفرق بين من ينجح ومن يفشل ليس الموهبة، بل الانضباط والمثابرة"
          </p>
          <p className="text-lg opacity-90">- كل يوم تختاره الآن يشكل مستقبلك</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="opacity-75">
            تم تطويره بواسطة Manus - مساعدك الدراسي الصارم
          </p>
          <p className="text-sm opacity-50 mt-2">
            تذكر: لا توجد طريقة سهلة للنجاح. فقط العمل الجاد والتفاني.
          </p>
        </div>
      </footer>
    </div>
  );
}
