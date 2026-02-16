class Projectile {
    constructor(scene, x, y, plantData, target) {
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.plantData = plantData;
        this.target = target;
        this.speed = 400;
        this.active = true;
        this.damage = plantData.damage;
        this.slowEffect = plantData.slowEffect;
        
        this.createVisual();
    }
    
    createVisual() {
        this.container = this.scene.add.container(this.x, this.y);
        this.container.setDepth(25);
        
        // 子弹图标
        let emoji = '❤️';
        if (this.plantData.id === 'snowpea') {
            emoji = '💙';
        } else if (this.plantData.id === 'melonpult') {
            emoji = '🍉';
        }
        
        this.sprite = this.scene.add.text(0, 0, emoji, {
            fontSize: '24px'
        }).setOrigin(0.5);
        this.container.add(this.sprite);
    }
    
    update(time, delta) {
        if (!this.active) return;
        
        // 移动子弹
        this.x += this.speed * (delta / 1000);
        this.container.setPosition(this.x, this.y);
        
        // 检查是否超出屏幕
        if (this.x > this.scene.cameras.main.width + 50) {
            this.destroy();
            return;
        }
        
        // 检查碰撞
        this.checkCollision();
    }
    
    checkCollision() {
        // 获取同一行的僵尸
        const zombies = this.scene.zombieManager.getZombiesInRow(
            Math.floor((this.y - this.scene.gridManager.offsetY) / GameConfig.grid.cellHeight)
        );
        
        for (const zombie of zombies) {
            if (!zombie.active) continue;
            
            // 检查距离
            const distance = Math.abs(this.x - zombie.x);
            if (distance < 30) {
                this.hit(zombie);
                return;
            }
        }
    }
    
    hit(zombie) {
        this.active = false;
        
        // 造成伤害
        zombie.takeDamage(this.damage);
        
        // 减速效果
        if (this.slowEffect) {
            zombie.applySlow(this.slowEffect, 3000);
        }
        
        // 范围伤害（西瓜）
        if (this.plantData.splashDamage && this.plantData.areaSize) {
            this.applySplashDamage(zombie);
        }
        
        // 击中特效
        this.createHitEffect();
        
        // 销毁子弹
        this.destroy();
    }
    
    applySplashDamage(mainZombie) {
        const zombies = this.scene.zombieManager.getAllZombies();
        
        zombies.forEach(zombie => {
            if (zombie === mainZombie || !zombie.active) return;
            
            const distance = Phaser.Math.Distance.Between(this.x, this.y, zombie.x, zombie.y);
            if (distance < 80) {
                zombie.takeDamage(this.plantData.splashDamage);
            }
        });
    }
    
    createHitEffect() {
        const effect = this.scene.add.text(this.x, this.y, '💥', {
            fontSize: '20px'
        }).setOrigin(0.5);
        effect.setDepth(26);
        
        this.scene.tweens.add({
            targets: effect,
            alpha: 0,
            scale: 2,
            duration: 300,
            onComplete: () => effect.destroy()
        });
    }
    
    destroy() {
        this.active = false;
        if (this.container) {
            this.container.destroy();
        }
    }
}
