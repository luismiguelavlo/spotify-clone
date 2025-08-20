import { Injectable, signal, computed, inject } from '@angular/core';
import { Song } from '../../features/songs/models/song.model';

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isShuffled: boolean;
  isLooped: boolean;
  isPlayerVisible: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  private audioElement: HTMLAudioElement | null = null;

  private playerState = signal<PlayerState>({
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    isShuffled: false,
    isLooped: false,
    isPlayerVisible: false,
  });

  constructor() {
    this.initializeAudio();
  }

  // Signals públicos
  readonly currentSong = computed(() => this.playerState().currentSong);
  readonly isPlaying = computed(() => this.playerState().isPlaying);
  readonly currentTime = computed(() => this.playerState().currentTime);
  readonly duration = computed(() => this.playerState().duration);
  readonly volume = computed(() => this.playerState().volume);
  readonly isShuffled = computed(() => this.playerState().isShuffled);
  readonly isLooped = computed(() => this.playerState().isLooped);
  readonly isPlayerVisible = computed(() => this.playerState().isPlayerVisible);

  // Computed signals
  readonly progressPercentage = computed(() => {
    const state = this.playerState();
    return state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0;
  });

  private initializeAudio(): void {
    this.audioElement = new Audio();
    this.audioElement.src =
      'https://buckettest123123123dsd33.s3.us-east-1.amazonaws.com/future-blast-remastered-229740.mp3';
    this.audioElement.preload = 'metadata';

    this.audioElement.addEventListener('loadedmetadata', () => {
      this.playerState.update((state) => ({
        ...state,
        duration: this.audioElement?.duration || 0,
      }));
    });

    this.audioElement.addEventListener('timeupdate', () => {
      this.playerState.update((state) => ({
        ...state,
        currentTime: this.audioElement?.currentTime || 0,
      }));
    });

    this.audioElement.addEventListener('ended', () => {
      this.playerState.update((state) => ({
        ...state,
        isPlaying: false,
      }));
    });
  }

  playSong(song: Song): void {
    this.playerState.update((state) => ({
      ...state,
      currentSong: song,
      isPlaying: true,
      currentTime: 0,
      isPlayerVisible: true,
    }));

    if (this.audioElement) {
      this.audioElement.currentTime = 0;
      this.audioElement.play().catch((error) => {
        console.error('Error playing audio:', error);
      });
    }
  }

  togglePlayPause(): void {
    const currentState = this.playerState();
    const newPlayingState = !currentState.isPlaying;

    this.playerState.update((state) => ({
      ...state,
      isPlaying: newPlayingState,
    }));

    if (this.audioElement) {
      if (newPlayingState) {
        this.audioElement.play().catch((error) => {
          console.error('Error playing audio:', error);
        });
      } else {
        this.audioElement.pause();
      }
    }
  }

  pause(): void {
    this.playerState.update((state) => ({
      ...state,
      isPlaying: false,
    }));

    if (this.audioElement) {
      this.audioElement.pause();
    }
  }

  play(): void {
    this.playerState.update((state) => ({
      ...state,
      isPlaying: true,
    }));

    if (this.audioElement) {
      this.audioElement.play().catch((error) => {
        console.error('Error playing audio:', error);
      });
    }
  }

  updateCurrentTime(time: number): void {
    this.playerState.update((state) => ({
      ...state,
      currentTime: time,
    }));
  }

  updateDuration(duration: number): void {
    this.playerState.update((state) => ({
      ...state,
      duration,
    }));
  }

  updateVolume(volume: number): void {
    const newVolume = Math.max(0, Math.min(1, volume));
    this.playerState.update((state) => ({
      ...state,
      volume: newVolume,
    }));

    if (this.audioElement) {
      this.audioElement.volume = newVolume;
    }
  }

  toggleMute(): void {
    const currentVolume = this.playerState().volume;
    const newVolume = currentVolume > 0 ? 0 : 1;

    this.playerState.update((state) => ({
      ...state,
      volume: newVolume,
    }));

    if (this.audioElement) {
      this.audioElement.volume = newVolume;
    }
  }

  increaseVolume(): void {
    this.updateVolume(this.volume() + 0.1);
  }

  decreaseVolume(): void {
    this.updateVolume(this.volume() - 0.1);
  }

  toggleShuffle(): void {
    this.playerState.update((state) => ({
      ...state,
      isShuffled: !state.isShuffled,
    }));
  }

  toggleLoop(): void {
    this.playerState.update((state) => ({
      ...state,
      isLooped: !state.isLooped,
    }));
  }

  hidePlayer(): void {
    this.playerState.update((state) => ({
      ...state,
      isPlayerVisible: false,
    }));
  }

  showPlayer(): void {
    this.playerState.update((state) => ({
      ...state,
      isPlayerVisible: true,
    }));
  }

  seekTo(percentage: number): void {
    if (this.audioElement) {
      const newTime = (percentage / 100) * this.playerState().duration;
      this.audioElement.currentTime = newTime;
    }
  }

  resetPlayer(): void {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
    }

    this.playerState.set({
      currentSong: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 1,
      isShuffled: false,
      isLooped: false,
      isPlayerVisible: false,
    });
  }
}
