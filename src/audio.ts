// Therapeutic, safe Web Audio API Synthesizer with speech and retro children's playlists for "Piculinho"
// Designed for autistic and sensory-sensitive toddlers with soft low-pass filters to prevent distress.

export type BGMTrack = 'alegre' | 'comer_comer' | 'agradecimento' | 'relaxante';

class PiculinhoSynth {
  private ctx: AudioContext | null = null;
  private bgmInterval: any = null;
  private isBgmPlaying: boolean = false;
  private currentTrack: BGMTrack = 'alegre';
  private mainVolumeNode: GainNode | null = null;
  private globalVolume = 0.15; // default low to be sensory friendly

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.mainVolumeNode = this.ctx.createGain();
        this.mainVolumeNode.gain.setValueAtTime(this.globalVolume, this.ctx.currentTime);
        this.mainVolumeNode.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setVolume(vol: number) {
    this.globalVolume = Math.max(0, Math.min(0.5, vol));
    const ctx = this.getContext();
    if (ctx && this.mainVolumeNode) {
      this.mainVolumeNode.gain.setValueAtTime(this.globalVolume, ctx.currentTime);
    }
  }

  unlock() {
    if (typeof window === 'undefined') return;
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => {
        console.log('AudioContext successfully unlocked and resumed!');
      }).catch(err => {
        console.warn('AudioContext resume failed:', err);
      });
    }
  }

  // Speak text using native Portuguese SpeechSynthesis or procedurally synthesise as a safe backup
  speakText(text: string) {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel(); // Stop current speech to avoid overlapping
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'pt-BR';
        
        // Sensory-friendly speech: calmer, slightly higher cute child response
        utterance.pitch = 1.35; 
        utterance.rate = 0.88; // slightly slower for better phonetics comprehension
        utterance.volume = this.globalVolume * 4; // compensate relative scale

        // Find available Portuguese voices
        const voices = window.speechSynthesis.getVoices();
        const ptVoice = voices.find(v => v.lang.startsWith('pt-BR') || v.lang.startsWith('pt'));
        if (ptVoice) {
          utterance.voice = ptVoice;
        }

        window.speechSynthesis.speak(utterance);
        return;
      } catch (err) {
        console.warn('Native speech error, calling cartoon synth', err);
      }
    }
    this.playSoftChirp(text);
  }

  playCoin() {
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle'; // triangle is softer and less harsh than square or sawtooth for toddlers
    osc.connect(gain);
    gain.connect(this.mainVolumeNode);

    osc.frequency.setValueAtTime(988, now);
    osc.frequency.setValueAtTime(1318, now + 0.08);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.02);
    gain.gain.linearRampToValueAtTime(0.4, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.start(now);
    osc.stop(now + 0.4);
  }

  playJump() {
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine'; // very pure and soft
    osc.connect(gain);
    gain.connect(this.mainVolumeNode);

    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.16);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.start(now);
    osc.stop(now + 0.2);
  }

  playPowerup() {
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;
    const now = ctx.currentTime;

    // Fast arpeggio G4 -> C5 -> E5 -> G5 -> C6
    const freqs = [392, 523, 659, 784, 1046];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.connect(gain);
      gain.connect(this.mainVolumeNode!);

      const t = now + idx * 0.07;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  playSparkle() {
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;
    const now = ctx.currentTime;

    const notes = [1200, 1000, 1100, 900, 1000, 800];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.connect(gain);
      gain.connect(this.mainVolumeNode!);

      const t = now + idx * 0.06;
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.2, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);

      osc.start(t);
      osc.stop(t + 0.11);
    });
  }

  playRoar() {
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.linearRampToValueAtTime(50, now + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.mainVolumeNode);

    osc.frequency.setValueAtTime(80, now);
    osc.frequency.linearRampToValueAtTime(40, now + 0.5);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    osc.start(now);
    osc.stop(now + 0.6);
  }

  // Play cartoon synthesised human speech to make the voice feel adorable and charming
  playSoftChirp(text: string) {
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;
    const now = ctx.currentTime;

    const words = text.split(' ');
    let delay = 0;

    words.forEach((word) => {
      const syllables = Math.max(1, Math.floor(word.length / 2.5));
      for (let s = 0; s < syllables; s++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const biquad = ctx.createBiquadFilter();

        osc.type = 'sine'; 
        biquad.type = 'bandpass';
        const baseFreq = 280 + (word.charCodeAt(0) % 60) + (s * 15);
        biquad.frequency.setValueAtTime(baseFreq * 2, now + delay);

        osc.connect(biquad);
        biquad.connect(gain);
        gain.connect(this.mainVolumeNode!);

        osc.frequency.setValueAtTime(baseFreq, now + delay);
        osc.frequency.exponentialRampToValueAtTime(baseFreq + (s % 2 === 0 ? 30 : -20), now + delay + 0.08);

        gain.gain.setValueAtTime(0, now + delay);
        gain.gain.linearRampToValueAtTime(0.25, now + delay + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.09);

        osc.start(now + delay);
        osc.stop(now + delay + 0.1);

        delay += 0.11;
      }
      delay += 0.05;
    });
  }

  private playMusicBoxChimes(freq: number, duration: number, volFactor: number = 1.0) {
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;
    const now = ctx.currentTime;

    try {
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Clear, round, bell-like sine wave
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      // Warm lowpass filter to completely smooth out sharp digital artifacts
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq > 300 ? 1500 : 800, now);

      osc1.connect(filter);
      filter.connect(gain1);
      gain1.connect(this.mainVolumeNode);

      // Extremely cozy physics-based chime envelope: instant strike + organic exponential release
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.08 * volFactor, now + 0.005);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.start(now);
      osc1.stop(now + duration + 0.1);

      // High glass/metal tines chime resonance overtone
      if (freq > 200) {
        const oscOvertone = ctx.createOscillator();
        const gainOvertone = ctx.createGain();
        oscOvertone.type = 'sine';
        oscOvertone.frequency.setValueAtTime(freq * 2.01, now); // Sweet minor detune

        oscOvertone.connect(gainOvertone);
        gainOvertone.connect(this.mainVolumeNode);

        gainOvertone.gain.setValueAtTime(0, now);
        gainOvertone.gain.linearRampToValueAtTime(0.015 * volFactor, now + 0.004);
        gainOvertone.gain.exponentialRampToValueAtTime(0.0001, now + (duration * 0.45));

        oscOvertone.start(now);
        oscOvertone.stop(now + (duration * 0.45) + 0.05);
      }
    } catch (err) {
      console.warn('Synth sound output warning', err);
    }
  }

  // Beautiful therapeutic polyphonic music-box loops
  startBgm(track: BGMTrack = 'alegre') {
    this.currentTrack = track;
    if (this.isBgmPlaying) {
      this.stopBgm();
    }
    const ctx = this.getContext();
    if (!ctx || !this.mainVolumeNode) return;

    this.isBgmPlaying = true;
    let step = 0;

    // Playlists notes definitions:
    let melody: number[] = [];
    let bassMelody: number[] = [];
    let noteDurations = 0.18;

    if (track === 'alegre') {
      // General alegre melody in bright chimes
      melody = [
        392, 523, 659, 784, 0, 659, 784, 0, 
        440, 554, 659, 880, 0, 659, 880, 0,
        349, 440, 523, 698, 0, 523, 698, 0,
        293, 392, 494, 587, 0, 494, 587, 0
      ];
      bassMelody = [
        130.81, 0, 0, 0, 196.00, 0, 0, 0, // C3, G3
        110.00, 0, 0, 0, 164.81, 0, 0, 0, // A2, E3
        87.31,  0, 0, 0, 130.81, 0, 0, 0, // F2, C3
        98.00,  0, 0, 0, 146.83, 0, 0, 0  // G2, D3
      ];
      noteDurations = 0.18;
    } else if (track === 'comer_comer') {
      melody = [
        261, 261, 329, 329, 392, 392, 329, 0,
        293, 293, 349, 349, 392, 349, 293, 261,
        261, 261, 329, 329, 392, 392, 329, 392,
        440, 440, 392, 349, 329, 293, 261, 0
      ];
      bassMelody = [
        130.81, 0, 0, 0, 130.81, 0, 0, 0, // C3
        98.00,  0, 0, 0, 98.00,  0, 0, 0, // G2
        130.81, 0, 0, 0, 130.81, 0, 0, 0, // C3
        87.31,  0, 98.0, 0, 130.81, 0, 0, 0  // F2, G2, C3
      ];
      noteDurations = 0.18;
    } else if (track === 'agradecimento') {
      melody = [
        392, 392, 440, 392, 329, 0, 392, 392, 0,
        392, 392, 440, 392, 329, 0, 329, 392, 0,
        440, 440, 523, 440, 392, 329, 293, 261,
        293, 329, 293, 0, 261, 261, 0, 0
      ];
      bassMelody = [
        130.81, 0, 0, 0, 130.81, 0, 0, 0, // C3
        130.81, 0, 0, 0, 130.81, 0, 0, 0, // C3
        87.31,  0, 0, 0, 130.81, 0, 0, 0, // F2, C3
        98.00,  0, 130.81, 0, 130.81, 0, 0, 0 // G2, C3
      ];
      noteDurations = 0.20;
    } else if (track === 'relaxante') {
      melody = [
        329, 392, 440, 0, 392, 0, 329, 0,
        294, 349, 392, 0, 349, 0, 294, 0,
        261, 329, 392, 440, 392, 329, 261, 0,
        392, 0, 294, 0, 261, 0, 0, 0
      ];
      bassMelody = [
        164.81, 0, 196.00, 0, 164.81, 0, 196.00, 0, // Em, G
        146.83, 0, 174.61, 0, 146.83, 0, 174.61, 0, // Dm, F
        130.81, 0, 164.81, 0, 130.81, 0, 164.81, 0, // C, Em
        196.00, 0, 146.83, 0, 130.81, 0, 0, 0       // G, Dm, C
      ];
      noteDurations = 0.25;
    }

    this.bgmInterval = setInterval(() => {
      if (!this.isBgmPlaying) return;

      const idx = step % melody.length;
      const note = melody[idx];
      const bassNote = bassMelody[idx];

      // Play soft primary melody note in music-box style
      if (note > 20) {
        this.playMusicBoxChimes(note, noteDurations * 1.6, 1.0);
      }

      // Play warm, supportive, long-decay bass accompaniment chord notes
      if (bassNote > 20) {
        this.playMusicBoxChimes(bassNote, noteDurations * 3.6, 0.4);
      }

      step++;
    }, noteDurations * 1000);
  }

  stopBgm() {
    this.isBgmPlaying = false;
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  toggleBgm() {
    if (this.isBgmPlaying) {
      this.stopBgm();
      return false;
    } else {
      this.startBgm(this.currentTrack);
      return true;
    }
  }

  getPlayingTrack() {
    return this.currentTrack;
  }

  isPlaying() {
    return this.isBgmPlaying;
  }
}

export const audioSynth = new PiculinhoSynth();

