(function (app) {
    class AudioManager {
        constructor(musicElement, onError) {
            this.music = musicElement;
            this.onError = onError;
            this.audioContext = null;
            this.sfxEnabled = true;
            this.music.volume = app.CONFIG.musicVolume;
            this.music.addEventListener('error', () => {
                this.reportError('Background music could not be loaded.', this.music.error);
            });
        }

        reportError(message, error) {
            console.error(message, error);
            this.onError(`AUDIO ERROR: ${message}`);
        }

        wake() {
            if (!this.audioContext) {
                const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
                if (AudioContextConstructor) this.audioContext = new AudioContextConstructor();
            }
            if (this.audioContext && this.audioContext.state === 'suspended') {
                this.audioContext.resume().catch((error) => {
                    console.warn('Could not resume sound effects.', error);
                });
            }
        }

        setSfxEnabled(enabled) {
            this.sfxEnabled = enabled;
        }

        playBackgroundMusic(restart = false) {
            if (restart) this.music.currentTime = 0;
            const playback = this.music.play();
            if (playback) {
                playback.catch((error) => {
                    this.reportError('Background music could not be played.', error);
                });
            }
        }

        pauseBackgroundMusic() {
            this.music.pause();
        }

        playTone(kind, combo) {
            if (!this.sfxEnabled) return;
            this.wake();
            if (!this.audioContext) return;

            try {
                const now = this.audioContext.currentTime;
                const oscillator = this.audioContext.createOscillator();
                const gain = this.audioContext.createGain();
                oscillator.connect(gain);
                gain.connect(this.audioContext.destination);

                if (kind === 'zap') {
                    oscillator.type = 'sawtooth';
                    oscillator.frequency.setValueAtTime(640 + combo * 80, now);
                    oscillator.frequency.exponentialRampToValueAtTime(150, now + 0.11);
                    gain.gain.setValueAtTime(0.2, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
                    oscillator.start(now);
                    oscillator.stop(now + 0.13);
                } else if (kind === 'alarm') {
                    oscillator.type = 'square';
                    oscillator.frequency.setValueAtTime(160, now);
                    oscillator.frequency.linearRampToValueAtTime(95, now + 0.24);
                    gain.gain.setValueAtTime(0.22, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
                    oscillator.start(now);
                    oscillator.stop(now + 0.26);
                } else if (kind === 'end') {
                    oscillator.type = 'triangle';
                    oscillator.frequency.setValueAtTime(420, now);
                    oscillator.frequency.setValueAtTime(320, now + 0.15);
                    oscillator.frequency.setValueAtTime(220, now + 0.3);
                    gain.gain.setValueAtTime(0.22, now);
                    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.48);
                    oscillator.start(now);
                    oscillator.stop(now + 0.5);
                }
            } catch (error) {
                console.error('Could not play a sound effect.', error);
            }
        }
    }

    app.AudioManager = AudioManager;
})(window.BugBuster = window.BugBuster || {});
