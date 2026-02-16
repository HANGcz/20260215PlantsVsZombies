class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }
    
    create() {
        this.createBackground();
        this.createTitle();
        this.createButtons();
        this.createDecorations();
    }
    
    createBackground() {
        // 天空背景
        this.add.image(this.cameras.main.width / 2, this.cameras.main.height / 2, 'sky')
            .setDisplaySize(this.cameras.main.width, this.cameras.main.height);
        
        // 草地
        const grassY = this.cameras.main.height - 100;
        const grassGraphics = this.add.graphics();
        grassGraphics.fillStyle(0x228B22);
        grassGraphics.fillRect(0, grassY, this.cameras.main.width, 100);
        
        // 云朵
        this.createClouds();
    }
    
    createClouds() {
        for (let i = 0; i < 5; i++) {
            const x = Phaser.Math.Between(50, this.cameras.main.width - 50);
            const y = Phaser.Math.Between(50, 200);
            const cloud = this.add.text(x, y, '☁️', { fontSize: '48px' }).setAlpha(0.7);
            
            // 云朵飘动动画
            this.tweens.add({
                targets: cloud,
                x: x + 100,
                duration: Phaser.Math.Between(10000, 20000),
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        }
    }
    
    createTitle() {
        const centerX = this.cameras.main.width / 2;
        const titleY = 120;
        
        // 主标题
        const title = this.add.text(centerX, titleY, '🐕 小白守卫战 🐕', {
            fontSize: '56px',
            color: '#FFFFFF',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // 副标题
        const subtitle = this.add.text(centerX, titleY + 60, '小金毛来袭！', {
            fontSize: '32px',
            color: '#FFD700',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        // 标题动画
        this.tweens.add({
            targets: title,
            scale: 1.05,
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    createButtons() {
        const centerX = this.cameras.main.width / 2;
        const startY = 250;
        const buttonSpacing = 70;
        
        const buttons = [
            { text: '🎮 冒险模式', color: 0x4CAF50, callback: () => this.startAdventure() },
            { text: '📚 图鉴', color: 0x2196F3, callback: () => this.openAlmanac() },
            { text: '⚙️ 设置', color: 0x757575, callback: () => this.openSettings() }
        ];
        
        buttons.forEach((btn, index) => {
            this.createButton(centerX, startY + index * buttonSpacing, btn.text, btn.color, btn.callback);
        });
    }
    
    createButton(x, y, text, color, callback) {
        const container = this.add.container(x, y);
        
        // 按钮背景
        const bg = this.add.rectangle(0, 0, 280, 60, color);
        bg.setStrokeStyle(3, 0xFFFFFF);
        container.add(bg);
        
        // 按钮文字
        const textObj = this.add.text(0, 0, text, {
            fontSize: '24px',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        container.add(textObj);
        
        // 交互
        bg.setInteractive({ useHandCursor: true });
        
        bg.on('pointerover', () => {
            bg.setFillStyle(color + 0x202020);
            container.setScale(1.05);
        });
        
        bg.on('pointerout', () => {
            bg.setFillStyle(color);
            container.setScale(1);
        });
        
        bg.on('pointerdown', callback);
        
        return container;
    }
    
    createDecorations() {
        // 添加一些装饰性的小动物
        const animals = ['🐕', '🦮', '🐩'];
        
        for (let i = 0; i < 3; i++) {
            const x = Phaser.Math.Between(100, this.cameras.main.width - 100);
            const y = this.cameras.main.height - 50;
            const animal = this.add.text(x, y, animals[i], { fontSize: '36px' }).setOrigin(0.5);
            
            // 简单的跳跃动画
            this.tweens.add({
                targets: animal,
                y: y - 20,
                duration: 500,
                yoyo: true,
                repeat: -1,
                delay: i * 200,
                ease: 'Quad.easeOut'
            });
        }
    }
    
    startAdventure() {
        this.scene.start('LevelSelectScene');
    }
    
    openAlmanac() {
        this.scene.start('AlmanacScene');
    }
    
    openSettings() {
        // 显示设置弹窗
        this.showSettingsModal();
    }
    
    showSettingsModal() {
        const overlay = this.add.rectangle(
            this.cameras.main.width / 2,
            this.cameras.main.height / 2,
            this.cameras.main.width,
            this.cameras.main.height,
            0x000000,
            0.7
        );
        overlay.setDepth(100);
        
        const container = this.add.container(
            this.cameras.main.width / 2,
            this.cameras.main.height / 2
        );
        container.setDepth(101);
        
        // 背景
        const bg = this.add.rectangle(0, 0, 400, 300, 0xFFFFFF);
        bg.setStrokeStyle(3, 0x4CAF50);
        container.add(bg);
        
        // 标题
        const title = this.add.text(0, -100, '⚙️ 设置', {
            fontSize: '36px',
            color: '#000000'
        }).setOrigin(0.5);
        container.add(title);
        
        // 关闭按钮
        const closeBtn = this.add.text(170, -120, '❌', {
            fontSize: '24px'
        }).setOrigin(0.5);
        closeBtn.setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => {
            overlay.destroy();
            container.destroy();
        });
        container.add(closeBtn);
        
        // 音效开关
        const soundText = this.add.text(-100, -30, '🔊 音效', {
            fontSize: '20px',
            color: '#000000'
        }).setOrigin(0, 0.5);
        container.add(soundText);
        
        const soundToggle = this.createToggle(100, -30, true);
        container.add(soundToggle);
        
        // 音乐开关
        const musicText = this.add.text(-100, 30, '🎵 音乐', {
            fontSize: '20px',
            color: '#000000'
        }).setOrigin(0, 0.5);
        container.add(musicText);
        
        const musicToggle = this.createToggle(100, 30, true);
        container.add(musicToggle);
        
        // 动画
        container.setScale(0);
        this.tweens.add({
            targets: container,
            scale: 1,
            duration: 300,
            ease: 'Back.out'
        });
    }
    
    createToggle(x, y, initialState) {
        const container = this.add.container(x, y);
        
        const bg = this.add.rectangle(0, 0, 80, 36, initialState ? 0x4CAF50 : 0x757575);
        bg.setInteractive({ useHandCursor: true });
        container.add(bg);
        
        const circle = this.add.circle(initialState ? 20 : -20, 0, 14, 0xFFFFFF);
        container.add(circle);
        
        let state = initialState;
        
        bg.on('pointerdown', () => {
            state = !state;
            bg.setFillStyle(state ? 0x4CAF50 : 0x757575);
            
            this.tweens.add({
                targets: circle,
                x: state ? 20 : -20,
                duration: 200
            });
        });
        
        return container;
    }
}
