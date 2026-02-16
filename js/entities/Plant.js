class Plant {
    constructor(scene, type, data, row, col) {
        this.scene = scene;
        this.type = type;
        this.data = data;
        this.gridRow = row;
        this.gridCol = col;
        this.health = data.health;
        this.maxHealth = data.health;
        this.active = true;
        this.lastAttackTime = 0;
        this.lastProduceTime = 0;
        
        this.createVisual();
    }
    
    createVisual() {
        const grid = this.scene.gridManager;
        this.x = grid.offsetX + this.gridCol * grid.cellWidth + grid.cellWidth / 2;
        this.y = grid.offsetY + this.gridRow * grid.cellHeight + grid.cellHeight / 2;
        
        // 创建容器
        this.container = this.scene.add.container(this.x, this.y);
        this.container.setDepth(20);
        
        // 使用图形纹理或emoji
        const textureKey = `plant_${this.type}`;
        if (this.scene.textures.exists(textureKey)) {
            // 使用生成的纹理
            this.sprite = this.scene.add.image(0, 0, textureKey).setOrigin(0.5);
        } else {
            // 使用emoji作为后备
            this.sprite = this.scene.add.text(0, 0, this.data.emoji || '🌱', {
                fontSize: '48px'
            }).setOrigin(0.5);
        }
        this.container.add(this.sprite);
        
        // 血条（仅防御植物显示）
        if (this.type === 'wallnut' || this.type === 'tallnut') {
            this.createHealthBar();
        }
        
        // 入场动画
        this.container.setScale(0);
        this.scene.tweens.add({
            targets: this.container,
            scale: 1,
            duration: 300,
            ease: 'Back.out'
        });
    }
    
    createHealthBar() {
        const barWidth = 50;
        const barHeight = 6;
        
        this.healthBarBg = this.scene.add.rectangle(0, -35, barWidth, barHeight, 0x000000);
        this.healthBar = this.scene.add.rectangle(0, -35, barWidth, barHeight, 0x00FF00);
        this.healthBar.setOrigin(0.5, 0.5);
        this.healthBarBg.setOrigin(0.5, 0.5);
        
        this.container.add(this.healthBarBg);
        this.container.add(this.healthBar);
    }
    
    updateHealthBar() {
        if (!this.healthBar) return;
        
        const percent = this.health / this.maxHealth;
        this.healthBar.scaleX = percent;
        
        if (percent > 0.6) {
            this.healthBar.setFillStyle(0x00FF00);
        } else if (percent > 0.3) {
            this.healthBar.setFillStyle(0xFFFF00);
        } else {
            this.healthBar.setFillStyle(0xFF0000);
        }
    }
    
    update(time, delta) {
        if (!this.active) return;
        
        // 攻击型植物
        if (this.data.damage && this.data.attackSpeed) {
            this.updateAttack(time);
        }
        
        // 生产型植物
        if (this.data.produceAmount && this.data.produceInterval) {
            this.updateProduce(time);
        }
    }
    
    updateAttack(time) {
        if (time - this.lastAttackTime < this.data.attackSpeed) return;
        
        // 检查是否有僵尸
        const zombies = this.scene.zombieManager.getZombiesInRow(this.gridRow);
        if (zombies.length === 0) return;
        
        // 找到最近的僵尸
        const target = zombies.reduce((closest, zombie) => {
            if (!closest) return zombie;
            return zombie.x < closest.x ? zombie : closest;
        }, null);
        
        if (target && target.x > this.x) {
            this.attack(target);
            this.lastAttackTime = time;
        }
    }
    
    attack(target) {
        const shots = this.data.shots || 1;
        
        for (let i = 0; i < shots; i++) {
            this.scene.time.delayedCall(i * 100, () => {
                if (this.active) {
                    this.createProjectile(target);
                }
            });
        }
        
        // 攻击动画
        this.scene.tweens.add({
            targets: this.sprite,
            scaleX: 0.8,
            scaleY: 1.2,
            duration: 100,
            yoyo: true
        });
    }
    
    createProjectile(target) {
        this.scene.plantManager.createProjectile(this, target);
    }
    
    updateProduce(time) {
        if (time - this.lastProduceTime < this.data.produceInterval) return;
        
        // 产生阳光
        this.scene.sunManager.createSun(
            this.x + Phaser.Math.Between(-20, 20),
            this.y - 30,
            this.data.produceAmount,
            null,
            1000
        );
        
        this.lastProduceTime = time;
        
        // 生产动画
        this.scene.tweens.add({
            targets: this.sprite,
            angle: 10,
            duration: 100,
            yoyo: true,
            repeat: 3
        });
    }
    
    takeDamage(damage) {
        this.health -= damage;
        this.updateHealthBar();
        
        // 受伤闪烁
        this.scene.tweens.add({
            targets: this.sprite,
            alpha: 0.5,
            duration: 100,
            yoyo: true
        });
        
        if (this.health <= 0) {
            this.die();
        }
    }
    
    die() {
        this.active = false;
        
        // 死亡动画
        this.scene.tweens.add({
            targets: this.container,
            alpha: 0,
            scale: 0,
            duration: 300,
            onComplete: () => {
                this.destroy();
            }
        });
        
        // 从网格中移除
        this.scene.gridManager.removePlant(this.gridRow, this.gridCol);
    }
    
    destroy() {
        this.active = false;
        if (this.container) {
            this.container.destroy();
        }
    }
}
