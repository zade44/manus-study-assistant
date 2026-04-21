import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AmbientSound {
  id: string;
  name: string;
  description: string;
  color: string;
  emoji: string;
  url: string;
}

const ambientSounds: AmbientSound[] = [
  {
    id: 'rain',
    name: 'صوت المطر',
    description: 'مطر هادئ يساعد على التركيز',
    color: 'bg-blue-100 border-blue-300',
    emoji: '🌧️',
    url: 'https://assets.mixkit.co/active_storage/sfx/2401/2401-preview.mp3',
  },
  {
    id: 'forest',
    name: 'الغابة العميقة',
    description: 'أصوات طبيعية من الغابة',
    color: 'bg-green-100 border-green-300',
    emoji: '🌲',
    url: 'https://assets.mixkit.co/active_storage/sfx/2403/2403-preview.mp3',
  },
  {
    id: 'ocean',
    name: 'أمواج المحيط',
    description: 'أصوات الأمواج المهدئة',
    color: 'bg-cyan-100 border-cyan-300',
    emoji: '🌊',
    url: 'https://assets.mixkit.co/active_storage/sfx/2405/2405-preview.mp3',
  },
  {
    id: 'coffee',
    name: 'مقهى هادئة',
    description: 'ضوضاء خلفية من مقهى',
    color: 'bg-amber-100 border-amber-300',
    emoji: '☕',
    url: 'https://assets.mixkit.co/active_storage/sfx/2407/2407-preview.mp3',
  },
];

interface AmbientSoundsProps {
  onSoundPlay?: (soundId: string) => void;
}

export default function AmbientSounds({ onSoundPlay }: AmbientSoundsProps) {
  const [playingSound, setPlayingSound] = useState<string | null>(null);
  const [volume, setVolume] = useState(50);
  const [enableVibration, setEnableVibration] = useState(true);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const playSound = (sound: AmbientSound) => {
    if (playingSound === sound.id) {
      stopSound();
    } else {
      if (audioRef.current) {
        audioRef.current.src = sound.url;
        audioRef.current.volume = volume / 100;
        audioRef.current.loop = true;
        audioRef.current.play().catch(() => {
          console.log('Could not play sound - browser may require user interaction first');
        });
      }
      setPlayingSound(sound.id);
      onSoundPlay?.(sound.id);
    }
  };

  const stopSound = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlayingSound(null);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  const toggleVibration = () => {
    setEnableVibration(!enableVibration);
    if (!enableVibration && navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-green-200 p-4 md:p-8 shadow-lg">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">🎵 الأصوات المحيطة</h2>
      <p className="text-sm md:text-base text-slate-600 mb-6">اختر صوتاً محيطاً هادئاً يساعدك على التركيز أثناء الدراسة</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-6">
        {ambientSounds.map((sound) => (
          <button
            key={sound.id}
            onClick={() => playSound(sound)}
            className={`p-3 md:p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
              playingSound === sound.id
                ? `${sound.color} ring-2 ring-red-600 shadow-lg`
                : `${sound.color} hover:shadow-md`
            }`}
          >
            <div className="text-3xl md:text-4xl mb-2">{sound.emoji}</div>
            <h3 className="font-bold text-slate-800 mb-1 text-sm md:text-base">{sound.name}</h3>
            <p className="text-xs md:text-sm text-slate-600 mb-3">{sound.description}</p>
            <div className="flex items-center justify-center gap-2">
              {playingSound === sound.id ? (
                <>
                  <VolumeX size={16} className="text-red-600" />
                  <span className="text-xs md:text-sm font-semibold text-red-600">إيقاف</span>
                </>
              ) : (
                <>
                  <Volume2 size={16} className="text-green-600" />
                  <span className="text-xs md:text-sm font-semibold text-green-600">تشغيل</span>
                </>
              )}
            </div>
          </button>
        ))}
      </div>

      {playingSound && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 mb-6 border-l-4 border-green-600">
          <p className="text-green-700 font-semibold text-sm md:text-base">
            ✨ الصوت المحيط يعمل الآن - ركز على دراستك واستثمر وقتك
          </p>
        </div>
      )}

      <div className="space-y-4">
        {/* Volume Control */}
        <div className="bg-slate-100 rounded-lg p-4">
          <label className="block text-xs md:text-sm font-semibold text-slate-700 mb-2">
            مستوى الصوت: {volume}%
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full h-2 bg-slate-300 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #DC2626 0%, #DC2626 ${volume}%, #E2E8F0 ${volume}%, #E2E8F0 100%)`,
            }}
          />
        </div>

        {/* Vibration Toggle */}
        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <label className="text-xs md:text-sm font-semibold text-blue-700">
              تفعيل الاهتزاز البديل
            </label>
            <button
              onClick={toggleVibration}
              className={`px-3 md:px-4 py-1 md:py-2 rounded-lg font-semibold text-xs md:text-sm transition-all ${
                enableVibration
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-300 text-slate-700'
              }`}
            >
              {enableVibration ? '✓ مفعّل' : '✗ معطّل'}
            </button>
          </div>
          <p className="text-xs text-blue-600 mt-2">
            الاهتزاز الخفيف يساعدك على الانتباه دون إزعاج من حولك
          </p>
        </div>

        {/* Spiritual Message */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border-l-4 border-indigo-600">
          <p className="text-indigo-700 font-semibold text-xs md:text-sm leading-relaxed">
            💭 تذكر: كل لحظة تركيز تستثمرها الآن هي استثمار في مستقبلك ومستقبل أمتك. استمع للأصوات الهادئة وركز على هدفك.
          </p>
        </div>
      </div>

      <audio ref={audioRef} crossOrigin="anonymous" />
    </div>
  );
}
