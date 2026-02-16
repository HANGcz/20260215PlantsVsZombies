class Zombie {
    constructor(scene, type, data, x, y, row) {
        this.scene = scene;
        this.type = type;
        this.data = data;
        this.x = x;
        this.y = y;
        this.gridRow = row;
        this.health = data.health;
        this.maxHealth = data.health;
        this.armor = data.armor || 0;
        this.maxArmor = this.armor;
        this.speed = data.speed;
        this.baseSpeed = data.speed;
        this.active = true;
        this.eating = false;
        this.slowed = false;
        this.slowTimer = null;
        this.hasJumped = false;
        
        this.createVisual();
    }
    
    createVisual() {
        this.container = this.scene.add.container(this.x, this.y);
        this.container.setDepth(30);
        
        // 使用图形纹理或emoji
        const textureKey = `zombie_${this.type}`;
        if (this.scene.textures.exists(textureKey)) {
            // 使用生成的纹理
            this.sprite = this.scene.add.image(0, 0, textureKey).setOrigin(0.5);
        } else {
            // 使用emoji作为后备
            this.sprite = this.scene.add.text(0, 0, this.data.emoji || '🐕', {
                fontSize: this.data.size === 2 ? '72px' : '48px'
            }).setOrigin(0.5);
        }
        this.container.add(this.sprite);
        
        // 血条
        this.createHealthBar();
        
        // 护甲显示
        if (this.armor > 0) {
            this.createArmorIndicator();
        }
        
        // 入场动画
        this.container.setAlpha(0);
        this.scene.tweens.add({
            targets: this.container,
            alpha: 1,
            duration: 300
        });
    }
    
    createHealthBar() {
        const barWidth = 40;
        const barHeight = 5;
        
        this.healthBarBg = this.scene.add.rectangle(0, -35, barWidth, barHeight, 0x000000);
        this.healthBar = this.scene.add.rectangle(-barWidth/2, -35, barWidth, barHeight, 0xFF0000);
        this.healthBar.setOrigin(0, 0.5);
        
        this.container.add(this.healthBarBg);
        this.container.add(this.healthBar);
    }
    
    createArmorIndicator() {
        this.armorText = this.scene.add.text(0, -50, '🛡️', {
            fontSize: '16px'
        }).setOrigin(0.5);
        this.container.add(this.armorText);
    }
    
    updateHealthBar() {
        if (!this.healthBar) return;
        
        const totalHealth = this.maxHealth + this.maxArmor;
        const currentHealth = this.health + this.armor;
        const percent = currentHealth / totalHealth;
        
        this.healthBar.scaleX = percent;
    }
    
    update(time, delta) {
        if (!this.active) return;
        
        // 检查是否到达最左边
        if (this.x <= this.scene.gridManager.offsetX - 50) {
            this.reachEnd();
            return;
        }
        
        // 检查前方是否有植物
        const plant = this.checkForPlant();
        
        if (plant) {
            this.eatPlant(plant, delta);
        } else {
            this.move(delta);
        }
        
        // 更新位置
        this.container.setPosition(this.x, this.y);
    }
    
    checkForPlant() {
        const grid = this.scene.gridManager;
        const col = Math.floor((this.x - grid.offsetX) / grid.cellWidth);
        
        if (col >= 0 && col < grid.cols) {
            const plant = grid.getPlant(this.gridRow, col);
            if (plant && plant.active) {
                // 检查距离
                const plantX = grid.offsetX + col * grid.cellWidth + grid.cellWidth / 2;
                if (Math.abs(this.x - plantX) < grid.cellWidth / 2 + 20) {
                    return plant;
                }
            }
        }
        return null;
    }
    
    move(delta) {
        this.eating = false;
        
        // 处理跳跃（撑杆僵尸等）
        if (this.data.canJump && !this.hasJumped) {
            const plant = this.checkForPlant();
            if (plant) {
                this.jumpOver(plant);
                return;
            }
        }
        
        // 计算移动速度
        let moveSpeed = this.speed;
        if (this.slowed) {
            moveSpeed *= 0.5;
        }
        
        this.x -= moveSpeed * (delta / 1000) * 60;
        
        // 行走动画
        this.container.y = this.y + Math.sin(Date.now() / 200) * 3;
    }
    
    jumpOver(plant) {
        this.hasJumped = true;
        
        // 跳跃动画
        this.scene.tweens.add({
            targets: this.container,
            y: this.y - 50,
            x: this.x - GameConfig.grid.cellWidth,
            duration: 500,
            ease: 'Quad.easeOut',
            onComplete: () => {
                this.x -= GameConfig.grid.cellWidth;
                this.scene.tweens.add({
                    targets: this.container,
                    y: this.y,
                    duration: 200,
                    ease: 'Quad.easeIn'
                });
            }
        });
    }
    
    eatPlant(plant, delta) {
        if (!this.eating) {
            this.eating = true;
        }
        
        // 吃植物
        const damage = this.data.damage * (delta / 1000);
        plant.takeDamage(damage);
        
        // 吃食动画
        this.sprite.setScale(1.2, 0.8);
        this.scene.time.delayedCall(100, () => {
            if (this.active) {
                this.sprite.setScale(1, 1);
            }
        });
    }
    
    takeDamage(damage) {
        // 先减少护甲
        if (this.armor > 0) {
            this.armor -= damage;
            if (this.armor < 0) {
                this.health += this.armor;
                this.armor = 0;
            }
        } else {
            this.health -= damage;
        }
        
        this.updateHealthBar();
        
        // 受伤闪烁
        this.scene.tweens.add({
            targets: this.sprite,
            alpha: 0.5,
            duration: 100,
            yoyo: true
        });
        
        // 更新护甲显示
        if (this.armorText && this.armor <= 0) {
            this.armorText.destroy();
            this.armorText = null;
        }
    }
    
    applySlow(factor, duration) {
        if (this.slowed) return;
        
        this.slowed = true;
        this.sprite.setTint(0x87CEEB);
        
        if (this.slowTimer) {
            this.slowTimer.remove();
        }
        
        this.slowTimer = this.scene.time.delayedCall(duration, () => {
            this.slowed = false;
            this.sprite.clearTint();
        });
    }
    
    reachEnd() {
        // 检查割草机
        if (this.scene.uiManager.hasActiveLawnmower(this.gridRow)) {
            this.scene.uiManager.activateLawnmower(this.gridRow);
            return;
        }
        
        // 游戏结束
        this.scene.gameManager.gameOver();
    }
    
    die() {
        this.active = false;
        
        // 死亡动画
        this.scene.tweens.add({
            targets: this.container,
            alpha: 0,
            angle: 90,
            y: this.y + 20,
            duration: 500,
            onComplete: () => {
                this.destroy();
            }
        });
        
        // 掉落硬币（随机）
        if (Math.random() < 0.3) {
            this.scene.gameManager.addCoins(10);
        }
    }
    
    destroy() {
        this.active = false;
        if (this.container) {
            this.container.destroy();
        }
        if (this.slowTimer) {
            this.slowTimer.remove();
        }
    }
}
