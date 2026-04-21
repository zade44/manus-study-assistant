import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SoundGenerator } from '@/lib/soundGenerator';

/* Design: Stark Modernity - Large crimson timer display with smooth transitions */

interface PomodoroTimerProps {
  onSessionComplete?: () => void;
  onBreakComplete?: () => void;
}

export default function PomodoroTimer({ onSessionComplete, onBreakComplete }: PomodoroTimerProps) {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          // Timer finished
          setIsRunning(false);
          playNotificationSound();

          if (!isBreak) {
            // Study session completed
            setSessionsCompleted(sessionsCompleted + 1);
            onSessionComplete?.();
            // Auto-start break
            setIsBreak(true);
            setMinutes(5);
            setSeconds(0);
          } else {
            // Break completed
            onBreakComplete?.();
            // Reset to study session
            setIsBreak(false);
            setMinutes(25);
            setSeconds(0);
          }
        }
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, minutes, seconds, isBreak, sessionsCompleted, onSessionComplete, onBreakComplete]);

  const playNotificationSound = () => {
    // Play gentle bell sound for session completion
    SoundGenerator.playGentleBell();
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsBreak(false);
    setMinutes(25);
    setSeconds(0);
  };

  const formatTime = (min: number, sec: number) => {
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const timerColor = isBreak ? 'text-green-500' : 'text-red-600';
  const bgColor = isBreak ? 'bg-green-50' : 'bg-red-50';
  const borderColor = isBreak ? 'border-green-200' : 'border-red-200';
  const statusText = isBreak ? 'وقت الراحة' : 'وقت الدراسة';

  return (
    <div className={`flex flex-col items-center justify-center p-4 md:p-8 rounded-2xl border-2 ${borderColor} ${bgColor} transition-all duration-300`}>
      {/* Status */}
      <h2 className="text-lg md:text-2xl font-bold text-slate-700 mb-4">{statusText}</h2>

      {/* Large Timer Display - Responsive */}
      <div className={`text-6xl md:text-9xl font-bold font-mono ${timerColor} mb-6 md:mb-8 transition-colors duration-300 drop-shadow-lg`}>
        {formatTime(minutes, seconds)}
      </div>

      {/* Sessions Counter */}
      <p className="text-base md:text-lg text-slate-600 mb-4 md:mb-6">
        الجلسات المكتملة: <span className="font-bold text-red-600">{sessionsCompleted}</span>
      </p>

      {/* Controls */}
      <div className="flex gap-2 md:gap-4 mb-4 md:mb-6 w-full">
        <Button
          onClick={toggleTimer}
          className={`flex-1 ${isRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white py-2 md:py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all text-sm md:text-base`}
        >
          {isRunning ? (
            <>
              <Pause size={18} className="md:w-5 md:h-5" /> إيقاف
            </>
          ) : (
            <>
              <Play size={18} className="md:w-5 md:h-5" /> ابدأ
            </>
          )}
        </Button>

        <Button
          onClick={resetTimer}
          className="flex-1 bg-slate-400 hover:bg-slate-500 text-white py-2 md:py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all text-sm md:text-base"
        >
          <RotateCcw size={18} className="md:w-5 md:h-5" /> إعادة
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
        <div
          className={`h-full rounded-full transition-all duration-300 ${isBreak ? 'bg-green-500' : 'bg-red-600'}`}
          style={{
            width: `${isBreak ? ((5 * 60 - (minutes * 60 + seconds)) / (5 * 60)) * 100 : ((25 * 60 - (minutes * 60 + seconds)) / (25 * 60)) * 100}%`,
          }}
        ></div>
      </div>

      {/* Motivational Message */}
      <p className="text-xs md:text-sm text-slate-500 italic text-center">
        {isRunning ? '⚡ ركز الآن، أنت تستثمر في مستقبلك' : '🎯 جاهز للبدء؟'}
      </p>
    </div>
  );
}
