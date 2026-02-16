class GameManager {
    constructor(scene) {
        this.scene = scene;
        this.state = GameConfig.states.MENU;
        this.currentLevel = null;
        this.unlockedPlants = ['shooter'];
        this.completedLevels = [];
        this.playerData = {
            coins: 0,
            totalStars: 0,
            achievements: []
        };
        
        this.loadData();
    }
    
    loadData() {
        const saved = localStorage.getItem('pvz_maltese_save');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.unlockedPlants = data.unlockedPlants || ['shooter'];
                this.completedLevels = data.completedLevels || [];
                this.playerData = data.playerData || { coins: 0, totalStars: 0, achievements: [] };
            } catch (e) {
                console.warn('Failed to load save data');
            }
        }
    }
    
    saveData() {
        const data = {
            unlockedPlants: this.unlockedPlants,
            completedLevels: this.completedLevels,
            playerData: this.playerData
        };
        localStorage.setItem('pvz_maltese_save', JSON.stringify(data));
    }
    
    setState(newState) {
        this.state = newState;
        this.scene.events.emit('stateChanged', newState);
    }
    
    startLevel(levelId) {
        const level = this.findLevel(levelId);
        if (!level) return false;
        
        this.currentLevel = level;
        this.setState(GameConfig.states.PLAYING);
        return true;
    }
    
    findLevel(levelId) {
        for (const world of Object.values(GameConfig.levels)) {
            const level = world.levels.find(l => l.id === levelId);
            if (level) return { ...level, world: world.name, theme: world.theme };
        }
        return null;
    }
    
    completeLevel(levelId, stars) {
        if (!this.completedLevels.includes(levelId)) {
            this.completedLevels.push(levelId);
        }
        
        const level = this.findLevel(levelId);
        if (level && level.unlocks && !this.unlockedPlants.includes(level.unlocks)) {
            this.unlockedPlants.push(level.unlocks);
        }
        
        this.playerData.totalStars += stars;
        this.saveData();
    }
    
    unlockPlant(plantId) {
        if (!this.unlockedPlants.includes(plantId)) {
            this.unlockedPlants.push(plantId);
            this.saveData();
        }
    }
    
    isPlantUnlocked(plantId) {
        return this.unlockedPlants.includes(plantId);
    }
    
    isLevelCompleted(levelId) {
        return this.completedLevels.includes(levelId);
    }
    
    getUnlockedPlants() {
        return this.unlockedPlants.map(id => GameConfig.plants[id]).filter(Boolean);
    }
    
    pause() {
        if (this.state === GameConfig.states.PLAYING) {
            this.setState(GameConfig.states.PAUSED);
            this.scene.physics.world.pause();
            this.scene.anims.pauseAll();
        }
    }
    
    resume() {
        if (this.state === GameConfig.states.PAUSED) {
            this.setState(GameConfig.states.PLAYING);
            this.scene.physics.world.resume();
            this.scene.anims.resumeAll();
        }
    }
    
    gameOver() {
        this.setState(GameConfig.states.GAME_OVER);
    }
    
    victory() {
        this.setState(GameConfig.states.VICTORY);
        if (this.currentLevel) {
            this.completeLevel(this.currentLevel.id, 1);
        }
    }
    
    addCoins(amount) {
        this.playerData.coins += amount;
        this.saveData();
    }
    
    getCoins() {
        return this.playerData.coins;
    }
    
    spendCoins(amount) {
        if (this.playerData.coins >= amount) {
            this.playerData.coins -= amount;
            this.saveData();
            return true;
        }
        return false;
    }
}
