import { Howl } from 'howler';

// Audio manager for game-like sounds
class AudioManager {
  private sounds: Map<string, Howl> = new Map();
  private isMuted: boolean = false;
  private volume: number = 0.5;

  constructor() {
    // Initialize sounds when class is instantiated
    if (typeof window !== 'undefined') {
      this.initializeSounds();
    }
  }

  private initializeSounds() {
    // Define all game sounds
    // In production, replace with actual audio file paths
    const soundDefinitions = {
      click: {
        src: ['/audio/click.mp3', '/audio/click.ogg'],
        volume: 0.3,
      },
      hover: {
        src: ['/audio/hover.mp3', '/audio/hover.ogg'],
        volume: 0.2,
      },
      success: {
        src: ['/audio/success.mp3', '/audio/success.ogg'],
        volume: 0.4,
      },
      levelUp: {
        src: ['/audio/level-up.mp3', '/audio/level-up.ogg'],
        volume: 0.5,
      },
      notification: {
        src: ['/audio/notification.mp3', '/audio/notification.ogg'],
        volume: 0.3,
      },
      questComplete: {
        src: ['/audio/quest-complete.mp3', '/audio/quest-complete.ogg'],
        volume: 0.5,
      },
      ambience: {
        src: ['/audio/ambience.mp3', '/audio/ambience.ogg'],
        volume: 0.1,
        loop: true,
      },
    };

    // Create Howl instances for each sound
    Object.entries(soundDefinitions).forEach(([name, config]) => {
      try {
        const sound = new Howl({
          ...config,
          preload: true,
          onloaderror: () => {
            console.log(`Audio file not found: ${name}`);
          },
        });
        this.sounds.set(name, sound);
      } catch {
        // Silently fail if audio files don't exist
        console.log(`Could not load sound: ${name}`);
      }
    });
  }

  play(soundName: string) {
    if (this.isMuted) return;

    const sound = this.sounds.get(soundName);
    if (sound) {
      sound.play();
    }
  }

  stop(soundName: string) {
    const sound = this.sounds.get(soundName);
    if (sound) {
      sound.stop();
    }
  }

  stopAll() {
    this.sounds.forEach((sound) => sound.stop());
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopAll();
    }
  }

  toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  getMuted() {
    return this.isMuted;
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    this.sounds.forEach((sound) => {
      sound.volume(this.volume);
    });
  }

  getVolume() {
    return this.volume;
  }
}

// Singleton instance
let audioManager: AudioManager | null = null;

export function getAudioManager(): AudioManager {
  if (!audioManager) {
    audioManager = new AudioManager();
  }
  return audioManager;
}

// Convenience functions
export function playSound(name: string) {
  getAudioManager().play(name);
}

export function stopSound(name: string) {
  getAudioManager().stop(name);
}

export function toggleMute() {
  return getAudioManager().toggleMute();
}

export function setVolume(volume: number) {
  getAudioManager().setVolume(volume);
}

export default AudioManager;
