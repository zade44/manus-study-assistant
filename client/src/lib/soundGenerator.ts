/**
 * Sound Generator - Creates gentle, realistic notification sounds
 * Using Web Audio API to generate calming, natural-sounding tones
 */

export const SoundGenerator = {
  /**
   * Play a gentle bell-like notification sound (528 Hz - healing frequency)
   * Used for session completion and general notifications
   */
  playGentleBell: () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Gentle bell-like sound
      oscillator.frequency.value = 528; // Healing frequency
      oscillator.type = 'sine';
      filter.type = 'lowpass';
      filter.frequency.value = 1000;

      // Smooth fade in and out
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 1);

      // Gentle vibration
      if (navigator.vibrate) {
        navigator.vibrate(100);
      }
    } catch (e) {
      console.log('Bell sound notification');
    }
  },

  /**
   * Play a soft chime sound for break reminders
   * Two-tone chime that's pleasant and non-intrusive
   */
  playSoftChime: () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // First tone
      const osc1 = audioContext.createOscillator();
      const gain1 = audioContext.createGain();
      osc1.connect(gain1);
      gain1.connect(audioContext.destination);
      
      osc1.frequency.value = 440; // A4 note
      osc1.type = 'sine';
      gain1.gain.setValueAtTime(0.1, audioContext.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      osc1.start(audioContext.currentTime);
      osc1.stop(audioContext.currentTime + 0.5);
      
      // Second tone (slightly higher)
      const osc2 = audioContext.createOscillator();
      const gain2 = audioContext.createGain();
      osc2.connect(gain2);
      gain2.connect(audioContext.destination);
      
      osc2.frequency.value = 554; // C#5 note
      osc2.type = 'sine';
      gain2.gain.setValueAtTime(0, audioContext.currentTime + 0.3);
      gain2.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.4);
      gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.9);
      
      osc2.start(audioContext.currentTime + 0.3);
      osc2.stop(audioContext.currentTime + 0.9);

      // Gentle vibration pattern
      if (navigator.vibrate) {
        navigator.vibrate([50, 100, 50]);
      }
    } catch (e) {
      console.log('Chime sound notification');
    }
  },

  /**
   * Play a subtle alert sound for motivational reminders
   * Soft ascending tone that's encouraging
   */
  playSubtleAlert: () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Ascending frequency sweep
      oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
      oscillator.frequency.linearRampToValueAtTime(500, audioContext.currentTime + 0.4);
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.12, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.4);

      // Light vibration
      if (navigator.vibrate) {
        navigator.vibrate(75);
      }
    } catch (e) {
      console.log('Alert sound notification');
    }
  },

  /**
   * Play a calming meditation bell sound
   * Deep, resonant tone for focus sessions
   */
  playMeditationBell: () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Deep meditation frequency
      oscillator.frequency.value = 174; // Root chakra frequency
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 2);

      // Gentle long vibration
      if (navigator.vibrate) {
        navigator.vibrate(200);
      }
    } catch (e) {
      console.log('Meditation bell notification');
    }
  },
};
