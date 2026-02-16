class AudioManager {
    constructor(scene) {
        this.scene = scene;
        this.sounds = {};
        this.music = null;
        this.enabled = true;
        this.musicEnabled = true;
        this.volume = 0.5;
        
        this.init();
    }
    
    init() {
        // 加载音效（使用占位符，实际项目中需要真实音频文件）
        this.loadSounds();
    }
    
    loadSounds() {
        // 这里定义音效，实际项目中需要加载真实音频文件
        const soundEffects = [
            'button', 'plant', 'shovel', 'shoot', 'hit', 'zombie_groan',
            'zombie_eat', 'zombie_die', 'sun_collect', 'explosion',
            'freeze', 'lawnmower', 'victory', 'defeat', 'pause'
        ];
        
        soundEffects.forEach(key => {
            // 在实际项目中，这里应该加载真实音频
            // this.sounds[key] = this.scene.sound.add(key);
        });
    }
    
    play(key, config = {}) {
        if (!this.enabled) return;
        
        const sound = this.sounds[key];
        if (sound) {
            sound.play({
                volume: this.volume,
                ...config
            });
        } else {
            // 如果没有加载音效，使用Web Audio API生成简单音效
            this.generateSound(key);
        }
    }
    
    generateSound(type) {
        // 使用Web Audio API生成简单音效
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch (type) {
            case 'button':
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
                
            case 'shoot':
                oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(300, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
                
            case 'hit':
                oscillator.type = 'square';
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
                
            case 'sun_collect':
                oscillator.frequency.setValueAtTime(1000, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(2000, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'explosion':
                oscillator.type = 'sawtooth';
                oscillator.frequency.setValueAtTime(100, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.3);
                gainNode.gain.setValueAtTime(0.5, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
                
            case 'victory':
                this.playMelody([523, 659, 784, 1047], [0, 0.2, 0.4, 0.6]);
                break;
                
            case 'defeat':
                this.playMelody([523, 494, 466, 440], [0, 0.3, 0.6, 0.9]);
                break;
        }
    }
    
    playMelody(frequencies, delays) {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        frequencies.forEach((freq, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = freq;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + delays[index]);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + delays[index] + 0.3);
            
            oscillator.start(audioContext.currentTime + delays[index]);
            oscillator.stop(audioContext.currentTime + delays[index] + 0.3);
        });
    }
    
    playMusic(key) {
        if (!this.musicEnabled) return;
        
        // 停止当前音乐
        this.stopMusic();
        
        // 在实际项目中播放背景音乐
        // this.music = this.scene.sound.add(key, { loop: true });
        // this.music.play({ volume: this.volume * 0.5 });
    }
    
    stopMusic() {
        if (this.music) {
            this.music.stop();
            this.music = null;
        }
    }
    
    pauseMusic() {
        if (this.music) {
            this.music.pause();
        }
    }
    
    resumeMusic() {
        if (this.music) {
            this.music.resume();
        }
    }
    
    setEnabled(enabled) {
        this.enabled = enabled;
    }
    
    setMusicEnabled(enabled) {
        this.musicEnabled = enabled;
        if (!enabled) {
            this.stopMusic();
        }
    }
    
    setVolume(volume) {
        this.volume = Phaser.Math.Clamp(volume, 0, 1);
        if (this.music) {
            this.music.setVolume(this.volume * 0.5);
        }
    }
    
    toggleSound() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
    
    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        if (this.musicEnabled) {
            this.resumeMusic();
        } else {
            this.pauseMusic();
        }
        return this.musicEnabled;
    }
}
