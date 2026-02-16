class Sun {
    constructor(scene, x, y, amount, targetY = null, autoCollectDelay = null) {
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.amount = amount;
        this.targetY = targetY;
        this.active = true;
        this.collected = false;
        this.fallSpeed = 50;
        this.autoCollectDelay = autoCollectDelay || 8000; // 8秒后自动收集
        
        this.createVisual();
        this.setupAutoCollect();
        
        // 如果指定了目标Y，开始下落
        if (this.targetY !== null) {
            this.startFalling();
        }
    }
    
    createVisual() {
        this.container = this.scene.add.container(this.x, this.y);
        this.container.setDepth(40);
        
        // 爱心图标
        this.sprite = this.scene.add.text(0, 0, '❤️', {
            fontSize: '32px'
        }).setOrigin(0.5);
        this.container.add(this.sprite);
        
        // 数值文本
        this.amountText = this.scene.add.text(0, 5, this.amount.toString(), {
            fontSize: '12px',
            color: '#FFD700',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        this.container.add(this.amountText);
        
        // 发光效果
        this.glow = this.scene.add.graphics();
        this.glow.fillStyle(0xFFD700, 0.3);
        this.glow.fillCircle(0, 0, 25);
        this.container.add(this.glow);
        
        // 脉冲动画
        this.scene.tweens.add({
            targets: [this.sprite, this.glow],
            scale: 1.2,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        
        // 交互
        this.container.setSize(40, 40);
        this.sprite.setInteractive({ useHandCursor: true });
        this.sprite.on('pointerdown', () => {
            this.collect();
        });
    }
    
    setupAutoCollect() {
        // 延迟后自动收集
        this.autoCollectTimer = this.scene.time.delayedCall(this.autoCollectDelay, () => {
            if (this.active && !this.collected) {
                this.autoCollect();
            }
        });
    }
    
    startFalling() {
        this.isFalling = true;
    }
    
    update() {
        if (!this.active || this.collected) return;
        
        // 下落
        if (this.isFalling && this.targetY !== null) {
            this.y += this.fallSpeed * (this.scene.game.loop.delta / 1000);
            
            if (this.y >= this.targetY) {
                this.y = this.targetY;
                this.isFalling = false;
            }
            
            this.container.setPosition(this.x, this.y);
        }
    }
    
    autoCollect() {
        if (this.collected) return;
        
        this.collected = true;
        
        // 飞向阳光计数器
        const targetX = 80;
        const targetY = 30;
        
        this.scene.tweens.add({
            targets: this.container,
            x: targetX,
            y: targetY,
            scale: 0.5,
            duration: 500,
            ease: 'Quad.easeIn',
            onComplete: () => {
                this.scene.sunManager.collectSun(this);
            }
        });
    }
    
    collect() {
        if (this.collected) return;
        
        this.collected = true;
        
        // 取消自动收集定时器
        if (this.autoCollectTimer) {
            this.autoCollectTimer.remove();
        }
        
        // 飞向阳光计数器
        const targetX = 80;
        const targetY = 30;
        
        this.scene.tweens.add({
            targets: this.container,
            x: targetX,
            y: targetY,
            scale: 0.5,
            duration: 400,
            ease: 'Quad.easeIn',
            onComplete: () => {
                this.scene.sunManager.collectSun(this);
            }
        });
    }
    
    destroy() {
        this.active = false;
        if (this.autoCollectTimer) {
            this.autoCollectTimer.remove();
        }
        if (this.container) {
            this.container.destroy();
        }
    }
}
