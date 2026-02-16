class ZombieManager {
    constructor(scene) {
        this.scene = scene;
        this.zombies = [];
        this.waveActive = false;
        this.currentWave = 0;
        this.totalWaves = GameConfig.balance.maxWaves;
        this.zombiesInWave = [];
        this.spawnTimer = null;
    }
    
    startLevel(levelData) {
        this.currentWave = 0;
        this.totalWaves = levelData.waves || GameConfig.balance.maxWaves;
        this.zombiesInWave = [...levelData.zombies];
        this.waveActive = true;
        
        this.startWave();
    }
    
    startWave() {
        if (this.currentWave >= this.totalWaves) {
            this.waveActive = false;
            return;
        }
        
        this.currentWave++;
        
        // 显示波次警告
        if (this.currentWave === this.totalWaves) {
            this.scene.uiManager.showMessage('⚠️ 最后一波！', 3000);
        } else {
            this.scene.uiManager.showMessage(`第 ${this.currentWave}/${this.totalWaves} 波`, 2000);
        }
        
        // 生成僵尸
        this.scheduleZombieSpawns();
        
        // 更新UI
        this.scene.uiManager.updateWaveProgress(this.currentWave, this.totalWaves);
    }
    
    scheduleZombieSpawns() {
        const zombiesToSpawn = this.getZombiesForWave();
        let spawnIndex = 0;
        
        const spawnNext = () => {
            if (spawnIndex >= zombiesToSpawn.length) {
                // 本波结束，准备下一波
                this.scene.time.delayedCall(GameConfig.balance.waveInterval, () => {
                    this.startWave();
                });
                return;
            }
            
            const zombieType = zombiesToSpawn[spawnIndex];
            this.spawnZombie(zombieType);
            spawnIndex++;
            
            // 随机间隔生成下一个
            const delay = Phaser.Math.Between(2000, 5000);
            this.spawnTimer = this.scene.time.delayedCall(delay, spawnNext);
        };
        
        spawnNext();
    }
    
    getZombiesForWave() {
        // 根据波次增加难度
        const baseZombies = [...this.zombiesInWave];
        const extraZombies = Math.floor(this.currentWave / 2);
        
        for (let i = 0; i < extraZombies; i++) {
            baseZombies.push('basic');
        }
        
        return baseZombies;
    }
    
    spawnZombie(type, row = null) {
        const zombieData = GameConfig.zombies[type];
        if (!zombieData) return null;
        
        // 随机选择行（第1-5行，对应grid的1-5）
        if (row === null) {
            row = Phaser.Math.Between(1, GameConfig.grid.battleRows);
        }
        
        const startX = this.scene.cameras.main.width + 50;
        const startY = this.scene.gridManager.offsetY + row * GameConfig.grid.cellHeight + GameConfig.grid.cellHeight / 2;
        
        const zombie = new Zombie(this.scene, type, zombieData, startX, startY, row);
        this.zombies.push(zombie);
        
        return zombie;
    }
    
    update(time, delta) {
        // 更新所有僵尸
        this.zombies.forEach(zombie => {
            if (zombie.active) {
                zombie.update(time, delta);
            }
        });
        
        // 清理死亡的僵尸
        this.zombies = this.zombies.filter(zombie => {
            if (!zombie.active || zombie.health <= 0) {
                zombie.destroy();
                return false;
            }
            return true;
        });
        
        // 检查胜利条件
        if (this.waveActive && this.currentWave >= this.totalWaves && this.zombies.length === 0) {
            this.checkVictory();
        }
    }
    
    checkVictory() {
        // 延迟检查，确保没有僵尸正在生成
        this.scene.time.delayedCall(2000, () => {
            if (this.zombies.length === 0 && this.currentWave >= this.totalWaves) {
                this.scene.gameManager.victory();
            }
        });
    }
    
    getZombiesInRow(row) {
        return this.zombies.filter(zombie => zombie.gridRow === row && zombie.active);
    }
    
    getAllZombies() {
        return this.zombies.filter(zombie => zombie.active);
    }
    
    damageZombie(zombie, damage) {
        if (zombie && zombie.active) {
            zombie.takeDamage(damage);
            if (zombie.health <= 0) {
                zombie.die();
            }
        }
    }
    
    damageZombiesInRow(row, damage) {
        const zombies = this.getZombiesInRow(row);
        zombies.forEach(zombie => this.damageZombie(zombie, damage));
    }
    
    damageZombiesInArea(centerRow, centerCol, damage) {
        this.zombies.forEach(zombie => {
            if (!zombie.active) return;
            
            const col = Math.floor((zombie.x - this.scene.gridManager.offsetX) / GameConfig.grid.cellWidth);
            const row = zombie.gridRow;
            
            if (Math.abs(row - centerRow) <= 1 && Math.abs(col - centerCol) <= 1) {
                this.damageZombie(zombie, damage);
            }
        });
    }
    
    slowZombiesInRow(row, slowFactor, duration) {
        const zombies = this.getZombiesInRow(row);
        zombies.forEach(zombie => zombie.applySlow(slowFactor, duration));
    }
    
    clearAll() {
        if (this.spawnTimer) {
            this.spawnTimer.remove();
        }
        this.zombies.forEach(zombie => zombie.destroy());
        this.zombies = [];
        this.waveActive = false;
    }
    
    getZombieAt(row, x) {
        return this.zombies.find(zombie => {
            return zombie.gridRow === row && 
                   Math.abs(zombie.x - x) < GameConfig.grid.cellWidth / 2 &&
                   zombie.active;
        });
    }
    
    hasZombieInRow(row) {
        return this.zombies.some(zombie => zombie.gridRow === row && zombie.active);
    }
    
    getClosestZombie(row, x) {
        const zombies = this.getZombiesInRow(row);
        if (zombies.length === 0) return null;
        
        return zombies.reduce((closest, zombie) => {
            if (!closest) return zombie;
            return zombie.x < closest.x ? zombie : closest;
        }, null);
    }
}
