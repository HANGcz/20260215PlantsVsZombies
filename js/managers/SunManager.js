class SunManager {
    constructor(scene) {
        this.scene = scene;
        this.sun = 150;
        this.suns = [];
        this.autoCollect = true;
        this.sunFallTimer = null;
        
        this.createSunCounter();
        this.startSunFalling();
    }
    
    createSunCounter() {
        this.sunContainer = this.scene.add.container(80, 30);
        this.sunContainer.setDepth(100);
        
        // 背景
        const bg = this.scene.add.rectangle(0, 0, 100, 50, 0x8B4513);
        bg.setStrokeStyle(2, 0x654321);
        this.sunContainer.add(bg);
        
        // 爱心图标
        const icon = this.scene.add.text(-30, 0, '❤️', {
            fontSize: '28px'
        }).setOrigin(0.5);
        this.sunContainer.add(icon);
        
        // 数值文本
        this.sunText = this.scene.add.text(15, 0, this.sun.toString(), {
            fontSize: '24px',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        this.sunContainer.add(this.sunText);
    }
    
    startSunFalling() {
        // 定期从天上掉落爱心
        this.sunFallTimer = this.scene.time.addEvent({
            delay: GameConfig.balance.sunFallInterval,
            callback: () => this.spawnFallingSun(),
            callbackScope: this,
            loop: true
        });
    }
    
    spawnFallingSun() {
        const x = Phaser.Math.Between(
            this.scene.gridManager.offsetX,
            this.scene.gridManager.offsetX + GameConfig.grid.cols * GameConfig.grid.cellWidth
        );
        const startY = -30;
        const endY = this.scene.gridManager.offsetY + GameConfig.grid.rows * GameConfig.grid.cellHeight;
        
        this.createSun(x, startY, GameConfig.balance.sunFallAmount, endY);
    }
    
    createSun(x, y, amount, targetY = null, autoCollectDelay = null) {
        const sun = new Sun(this.scene, x, y, amount, targetY, autoCollectDelay);
        this.suns.push(sun);
        return sun;
    }
    
    addSun(amount, x, y) {
        this.sun += amount;
        this.updateSunDisplay();
        
        // 显示获得数值
        if (x && y) {
            this.showSunGain(x, y, amount);
        }
    }
    
    spendSun(amount) {
        if (this.sun >= amount) {
            this.sun -= amount;
            this.updateSunDisplay();
            return true;
        }
        return false;
    }
    
    getSun() {
        return this.sun;
    }
    
    updateSunDisplay() {
        this.sunText.setText(this.sun.toString());
        
        // 缩放动画
        this.scene.tweens.add({
            targets: this.sunText,
            scale: 1.3,
            duration: 100,
            yoyo: true
        });
    }
    
    showSunGain(x, y, amount) {
        const text = this.scene.add.text(x, y, `+${amount}`, {
            fontSize: '20px',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        this.scene.tweens.add({
            targets: text,
            y: y - 50,
            alpha: 0,
            duration: 1000,
            onComplete: () => text.destroy()
        });
    }
    
    collectSun(sun) {
        const index = this.suns.indexOf(sun);
        if (index > -1) {
            this.suns.splice(index, 1);
        }
        
        this.addSun(sun.amount, sun.x, sun.y);
        sun.collect();
    }
    
    update() {
        // 更新所有爱心
        this.suns.forEach(sun => {
            if (sun.active) {
                sun.update();
            }
        });
        
        // 清理已收集的爱心
        this.suns = this.suns.filter(sun => sun.active);
    }
    
    stop() {
        if (this.sunFallTimer) {
            this.sunFallTimer.remove();
        }
    }
    
    clearAll() {
        this.stop();
        this.suns.forEach(sun => sun.destroy());
        this.suns = [];
    }
    
    // 作弊功能：添加1000阳光
    cheatAddSun() {
        this.addSun(1000, this.sunContainer.x, this.sunContainer.y);
        this.scene.uiManager.showMessage('作弊：+1000 爱心！', 2000);
    }
}
