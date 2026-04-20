import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    // Simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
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
    <div className={`flex flex-col items-center justify-center p-8 rounded-2xl border-2 ${borderColor} ${bgColor} transition-all duration-300`}>
      {/* Status */}
      <h2 className="text-2xl font-bold text-slate-700 mb-4">{statusText}</h2>

      {/* Large Timer Display */}
      <div className={`text-9xl font-bold font-mono ${timerColor} mb-8 transition-colors duration-300 drop-shadow-lg`}>
        {formatTime(minutes, seconds)}
      </div>

      {/* Sessions Counter */}
      <p className="text-lg text-slate-600 mb-6">
        الجلسات المكتملة: <span className="font-bold text-red-600">{sessionsCompleted}</span>
      </p>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <Button
          onClick={toggleTimer}
          className={`${isRunning ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all`}
        >
          {isRunning ? (
            <>
              <Pause size={20} /> إيقاف مؤقت
            </>
          ) : (
            <>
              <Play size={20} /> ابدأ
            </>
          )}
        </Button>

        <Button
          onClick={resetTimer}
          className="bg-slate-400 hover:bg-slate-500 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all"
        >
          <RotateCcw size={20} /> إعادة تعيين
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
      <p className="text-sm text-slate-500 italic text-center">
        {isRunning ? '⚡ ركز الآن، مستقبلك يشكرك' : '🎯 جاهز للبدء؟'}
      </p>
    </div>
  );
}
