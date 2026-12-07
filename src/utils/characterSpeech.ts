import { sound } from './sound';

export type CharacterKey =
  | 'shinchan'
  | 'doraemon'
  | 'ironman'
  | 'spiderman'
  | 'batman'
  | 'captainamerica'
  | 'wonderwoman';

interface VoiceConfig {
  pitch: number;
  rate: number;
  gender: 'male' | 'female';
  preferredVoiceNames: string[];
}

const VOICE_SPEECH_SETTINGS: Record<CharacterKey, VoiceConfig> = {
  shinchan: {
    pitch: 1.4,
    rate: 0.92,
    gender: 'female',
    preferredVoiceNames: ['Junior', 'Sandy', 'Flo', 'Samantha', 'Google US English'],
  },
  doraemon: {
    pitch: 1.35,
    rate: 0.92,
    gender: 'female',
    preferredVoiceNames: ['Samantha', 'Victoria', 'Karen', 'Tessa', 'Google US English'],
  },
  ironman: {
    pitch: 0.92,
    rate: 0.94,
    gender: 'male',
    preferredVoiceNames: ['Daniel', 'Alex', 'Reed', 'Fred', 'Google UK English Male', 'Google US English'],
  },
  spiderman: {
    pitch: 1.1,
    rate: 0.95,
    gender: 'male',
    preferredVoiceNames: ['Eddy', 'Flo', 'Aaron', 'Alex', 'Google US English'],
  },
  batman: {
    pitch: 0.5,
    rate: 0.8,
    gender: 'male',
    preferredVoiceNames: ['Fred', 'Ralph', 'Bad News', 'Daniel', 'Alex', 'Google US English'],
  },
  captainamerica: {
    pitch: 0.88,
    rate: 0.9,
    gender: 'male',
    preferredVoiceNames: ['Daniel', 'Alex', 'Reed', 'Google UK English Male', 'Google US English'],
  },
  wonderwoman: {
    pitch: 1.05,
    rate: 0.9,
    gender: 'female',
    preferredVoiceNames: ['Samantha', 'Victoria', 'Moira', 'Fiona', 'Karen', 'Google US English'],
  },
};

class CharacterSpeechManager {
  private currentAudio: HTMLAudioElement | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private _isSpeaking: boolean = false;
  private listeners: Set<(speaking: boolean) => void> = new Set();
  private voicesLoaded: boolean = false;
  private cachedVoices: SpeechSynthesisVoice[] = [];
  private speakSeq: number = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      this.initVoices();
    }
  }

  private initVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const load = () => {
      this.cachedVoices = window.speechSynthesis.getVoices();
      if (this.cachedVoices.length > 0) {
        this.voicesLoaded = true;
      }
    };

    load();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  public subscribeSpeakingState(listener: (speaking: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this._isSpeaking);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setSpeaking(speaking: boolean) {
    this._isSpeaking = speaking;
    this.listeners.forEach((fn) => fn(speaking));
  }

  public isSpeaking(): boolean {
    return this._isSpeaking;
  }

  public stopSpeaking() {
    this.speakSeq += 1;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }

    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        if (this.currentUtterance || window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
      this.currentUtterance = null;
    }

    this.setSpeaking(false);
  }

  /**
   * Main entrypoint to speak a dialogue for a character.
   * Prioritizes high-fidelity generated character audio files (.mp3 with authentic voice EQ & filter chains).
   * Dynamically falls back to tuned Web Speech API if offline or custom text.
   */
  public async speak(
    charId: CharacterKey,
    text: string,
    options?: {
      onStart?: () => void;
      onEnd?: () => void;
      forceSpeech?: boolean;
    }
  ) {
    // If sound is disabled globally in the site, don't auto-play unless forced
    if (!sound.enabled && !options?.forceSpeech) {
      return;
    }

    this.stopSpeaking();
    const currentSeq = this.speakSeq;

    // Check if we have pre-rendered authentic character audio file
    let audioUrl: string | null = null;
    try {
      // Lazy load manifest
      const { getCharacterVoiceAudio } = await import('../data/characterVoicesManifest');
      audioUrl = getCharacterVoiceAudio(charId, text);
    } catch {
      // Manifest not yet available
    }

    if (currentSeq !== this.speakSeq) {
      return;
    }

    if (audioUrl) {
      try {
        const audio = new Audio(audioUrl);
        this.currentAudio = audio;
        audio.volume = 1.0;

        audio.onplay = () => {
          if (currentSeq !== this.speakSeq) {
            audio.pause();
            return;
          }
          this.setSpeaking(true);
          options?.onStart?.();
        };

        audio.onended = () => {
          if (currentSeq !== this.speakSeq) return;
          this.setSpeaking(false);
          this.currentAudio = null;
          options?.onEnd?.();
        };

        audio.onerror = () => {
          if (currentSeq !== this.speakSeq) return;
          // Fall back to Web Speech synthesis on audio error
          this.currentAudio = null;
          this.speakWithSpeechSynthesis(charId, text, options);
        };

        await audio.play();
        return;
      } catch {
        // Autoplay policy or fetch error, fallback to Web Speech
        this.currentAudio = null;
        if (currentSeq !== this.speakSeq) return;
      }
    }

    // Fallback: Web Speech API with tuned character parameters
    this.speakWithSpeechSynthesis(charId, text, options);
  }

  private speakWithSpeechSynthesis(
    charId: CharacterKey,
    text: string,
    options?: {
      onStart?: () => void;
      onEnd?: () => void;
    }
  ) {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      this.setSpeaking(false);
      options?.onEnd?.();
      return;
    }

    // Clean text of markdown or emojis for clear TTS reading
    const cleanText = text
      .replace(/[*_~`]/g, '')
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
      .trim();

    if (!cleanText) {
      options?.onEnd?.();
      return;
    }

    const cfg = VOICE_SPEECH_SETTINGS[charId] || VOICE_SPEECH_SETTINGS.doraemon;
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.pitch = cfg.pitch;
    utterance.rate = cfg.rate;
    utterance.volume = 1.0;

    // Pick best matching system voice
    if (!this.voicesLoaded && window.speechSynthesis.getVoices().length > 0) {
      this.cachedVoices = window.speechSynthesis.getVoices();
      this.voicesLoaded = true;
    }

    const matchingVoice = this.pickVoice(cfg);
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => {
      this.setSpeaking(true);
      options?.onStart?.();
    };

    utterance.onend = () => {
      this.setSpeaking(false);
      this.currentUtterance = null;
      options?.onEnd?.();
    };

    utterance.onerror = () => {
      this.setSpeaking(false);
      this.currentUtterance = null;
      options?.onEnd?.();
    };

    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  private pickVoice(cfg: VoiceConfig): SpeechSynthesisVoice | null {
    if (this.cachedVoices.length === 0) return null;

    // 1. Look for preferred voice by name
    for (const name of cfg.preferredVoiceNames) {
      const match = this.cachedVoices.find(
        (v) => v.name.toLowerCase().includes(name.toLowerCase()) && v.lang.startsWith('en')
      );
      if (match) return match;
    }

    // 2. Fall back to English voice
    const anyEn = this.cachedVoices.find((v) => v.lang.startsWith('en'));
    return anyEn || this.cachedVoices[0] || null;
  }
}

export const characterSpeech = new CharacterSpeechManager();
