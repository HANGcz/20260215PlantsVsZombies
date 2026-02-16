class PlantManager {
    constructor(scene) {
        this.scene = scene;
        this.plants = [];
        this.projectiles = [];
    }
    
    createPlant(type, row, col) {
        const plantData = GameConfig.plants[type];
        if (!plantData) return null;
        
        const plant = new Plant(this.scene, type, plantData, row, col);
        this.plants.push(plant);
        
        // 如果是即时生效的植物（如樱桃炸弹）
        if (plantData.instant) {
            this.activateInstantPlant(plant);
        }
        
        return plant;
    }
    
    activateInstantPlant(plant) {
        const data = plant.data;
        
        if (data.range === 'area') {
            // 3x3范围伤害
            const cells = this.scene.gridManager.getCellsInArea(
                plant.gridRow, plant.gridCol, data.areaSize
            );
            
            cells.forEach(cell => {
                if (cell.row >= 1) {
                    this.scene.zombieManager.damageZombiesInArea(
                        cell.row, cell.col, data.damage
                    );
                }
            });
            
            // 爆炸特效
            this.createExplosionEffect(plant.x, plant.y, 0xFF0000);
            
        } else if (data.range === 'row') {
            // 整行伤害
            this.scene.zombieManager.damageZombiesInRow(
                plant.gridRow, data.damage
            );
            
            // 火焰特效
            this.createRowFireEffect(plant.gridRow);
        }
        
        // 即时植物使用后消失
        this.removePlant(plant);
    }
    
    createExplosionEffect(x, y, color) {
        const graphics = this.scene.add.graphics();
        graphics.fillStyle(color, 0.8);
        graphics.fillCircle(x, y, 20);
        
        this.scene.tweens.add({
            targets: graphics,
            alpha: 0,
            scale: 3,
            duration: 500,
            onComplete: () => graphics.destroy()
        });
    }
    
    createRowFireEffect(row) {
        const y = this.scene.gridManager.offsetY + row * GameConfig.grid.cellHeight + GameConfig.grid.cellHeight / 2;
        
        for (let col = 0; col < GameConfig.grid.cols; col++) {
            const x = this.scene.gridManager.offsetX + col * GameConfig.grid.cellWidth + GameConfig.grid.cellWidth / 2;
            
            const fire = this.scene.add.text(x, y, '🔥', { fontSize: '40px' }).setOrigin(0.5);
            
            this.scene.tweens.add({
                targets: fire,
                alpha: 0,
                scale: 2,
                duration: 800,
                delay: col * 50,
                onComplete: () => fire.destroy()
            });
        }
    }
    
    removePlant(plant) {
        const index = this.plants.indexOf(plant);
        if (index > -1) {
            this.plants.splice(index, 1);
            plant.destroy();
        }
        
        // 从网格中移除
        this.scene.gridManager.removePlant(plant.gridRow, plant.gridCol);
    }
    
    update(time, delta) {
        // 更新所有植物
        this.plants.forEach(plant => {
            if (plant.active) {
                plant.update(time, delta);
            }
        });
        
        // 更新所有子弹
        this.projectiles.forEach(projectile => {
            if (projectile.active) {
                projectile.update(time, delta);
            }
        });
        
        // 清理无效的子弹
        this.projectiles = this.projectiles.filter(p => p.active);
    }
    
    createProjectile(plant, targetZombie) {
        const projectile = new Projectile(
            this.scene,
            plant.x,
            plant.y,
            plant.data,
            targetZombie
        );
        this.projectiles.push(projectile);
        return projectile;
    }
    
    getPlantsInRow(row) {
        return this.plants.filter(plant => plant.gridRow === row && plant.active);
    }
    
    getAllPlants() {
        return this.plants.filter(plant => plant.active);
    }
    
    damagePlant(row, col, damage) {
        const plant = this.scene.gridManager.getPlant(row, col);
        if (plant) {
            plant.takeDamage(damage);
            if (plant.health <= 0) {
                this.removePlant(plant);
            }
        }
    }
    
    clearAll() {
        this.plants.forEach(plant => plant.destroy());
        this.plants = [];
        this.projectiles.forEach(p => p.destroy());
        this.projectiles = [];
    }
}
