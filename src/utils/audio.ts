/**
 * Web Audio Synthesizer and Speech Engine for Preschool App
 */

class AudioEngine {
  private ctx: AudioContext | null = null;
  private musicInterval: any = null;
  private isMusicPlaying = false;
  private currentNotes: number[] = [261.63, 329.63, 392.00, 523.25, 440.00, 349.23, 392.00, 261.63]; // C4, E4, G4, C5, A4, F4, G4, C4
  private noteIdx = 0;
  private volumeNode: GainNode | null = null;
  private bkgVolume = 0.15;

  private initCtx() {
    if (!this.ctx) {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.volumeNode = this.ctx.createGain();
      this.volumeNode.gain.setValueAtTime(this.bkgVolume, this.ctx.currentTime);
      this.volumeNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  // Play a cheerful background loop using custom oscillators
  startMusic() {
    try {
      this.initCtx();
      if (this.isMusicPlaying) return;
      this.isMusicPlaying = true;
      this.noteIdx = 0;

      const playNextNote = () => {
        if (!this.ctx || !this.isMusicPlaying || !this.volumeNode) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        // Triangle wave for a soft, woodwind/marimba kids sound
        osc.type = "triangle";
        const freq = this.currentNotes[this.noteIdx];
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);

        osc.connect(gain);
        gain.connect(this.volumeNode);

        osc.start();
        osc.stop(this.ctx.currentTime + 0.4);

        this.noteIdx = (this.noteIdx + 1) % this.currentNotes.length;
      };

      // Play melody on a 400ms beat
      this.musicInterval = setInterval(playNextNote, 400);
    } catch (e) {
      console.warn("Could not play synthesized background music", e);
    }
  }

  stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  setVolume(vol: number) {
    this.bkgVolume = vol;
    if (this.volumeNode && this.ctx) {
      this.volumeNode.gain.setValueAtTime(vol, this.ctx.currentTime);
    }
  }

  // Sound effects synthesized in realtime
  playBounce() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      // Ascending sweep (boing!)
      osc.frequency.setValueAtTime(150, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(450, this.ctx.currentTime + 0.2);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.22);

      osc.connect(gain);
      osc.connect(this.ctx.destination); // Connect directly for sound effects
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.25);
    } catch (e) {
      console.log(e);
    }
  }

  playFall() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      // Slide whistle down
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(150, this.ctx.currentTime + 0.8);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.95);
    } catch (e) {
      console.log(e);
    }
  }

  playCrack() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(120, this.ctx.currentTime);
      osc.frequency.setValueAtTime(50, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.2);
    } catch (e) {
      console.log(e);
    }
  }

  playSuccess() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      // Happy major chord arpeggio
      const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.1);

        gain.gain.setValueAtTime(0.08, this.ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.1 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(this.ctx.currentTime + idx * 0.1);
        osc.stop(this.ctx.currentTime + idx * 0.1 + 0.4);
      });
    } catch (e) {
      console.log(e);
    }
  }

  playPop() {
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {
      console.log(e);
    }
  }

  // Web Speech Synthesis (Read Aloud engine with dynamic highlights)
  speak(text: string, onStart?: () => void, onEnd?: () => void, onBoundary?: (charIndex: number) => void) {
    try {
      if (typeof window === "undefined" || !window.speechSynthesis) {
        console.warn("Speech Synthesis not supported in this browser.");
        return;
      }

      window.speechSynthesis.cancel(); // Stop any current speech

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Let's try to find a cute high-pitched voice if available
      const voices = window.speechSynthesis.getVoices();
      // Look for Google US English or high pitched female/childlike voice
      const preferredVoice = voices.find(v => v.lang.includes("en") && (v.name.includes("Google") || v.name.includes("Zira") || v.name.includes("Samantha")));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.pitch = 1.35; // Cute, preschool pitch
      utterance.rate = 0.85;  // Slow, easily understood pace

      if (onStart) utterance.onstart = onStart;
      if (onEnd) utterance.onend = onEnd;
      
      if (onBoundary) {
        utterance.onboundary = (event) => {
          if (event.name === "word") {
            onBoundary(event.charIndex);
          }
        };
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech synthesis failed", e);
    }
  }

  stopSpeech() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }
}

export const audio = new AudioEngine();
export default audio;
