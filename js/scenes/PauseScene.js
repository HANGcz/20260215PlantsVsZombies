class PauseScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PauseScene' });
    }
    
    create(data) {
        this.gameScene = data.gameScene;
        
        this.createOverlay();
        this.createPauseMenu();
    }
    
    createOverlay() {
        // 半透明遮罩
        this.overlay = this.add.rectangle(
            this.cameras.main.width / 2,
            this.cameras.main.height / 2,
            this.cameras.main.width,
            this.cameras.main.height,
            0x000000,
            0.6
        );
        this.overlay.setDepth(200);
    }
    
    createPauseMenu() {
        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;
        
        this.container = this.add.container(centerX, centerY);
        this.container.setDepth(201);
        
        // 背景
        const bg = this.add.rectangle(0, 0, 400, 450, 0xFFFFFF);
        bg.setStrokeStyle(4, 0x4CAF50);
        this.container.add(bg);
        
        // 标题
        const title = this.add.text(0, -180, '⏸️ 游戏暂停', {
            fontSize: '40px',
            color: '#000000',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        this.container.add(title);
        
        // 按钮
        const buttons = [
            { text: '▶️ 继续游戏', callback: () => this.resumeGame() },
            { text: '🔄 重新开始', callback: () => this.restartGame() },
            { text: '📚 图鉴', callback: () => this.openAlmanac() },
            { text: '🏠 返回主菜单', callback: () => this.returnToMenu() }
        ];
        
        buttons.forEach((btn, index) => {
            const y = -80 + index * 80;
            this.createButton(0, y, btn.text, btn.callback);
        });
        
        // 快捷键提示
        const hint = this.add.text(0, 200, '快捷键: 空格 - 继续 | ESC - 返回', {
            fontSize: '14px',
            color: '#666666'
        }).setOrigin(0.5);
        this.container.add(hint);
        
        // 入场动画
        this.container.setScale(0);
        this.tweens.add({
            targets: this.container,
            scale: 1,
            duration: 300,
            ease: 'Back.out'
        });
        
        // 键盘事件
        this.input.keyboard.on('keydown-SPACE', () => this.resumeGame());
        this.input.keyboard.on('keydown-ESC', () => this.resumeGame());
    }
    
    createButton(x, y, text, callback) {
        const container = this.add.container(x, y);
        
        const bg = this.add.rectangle(0, 0, 300, 60, 0x4CAF50);
        bg.setStrokeStyle(2, 0x2E7D32);
        bg.setInteractive({ useHandCursor: true });
        container.add(bg);
        
        const textObj = this.add.text(0, 0, text, {
            fontSize: '24px',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        container.add(textObj);
        
        bg.on('pointerover', () => {
            bg.setFillStyle(0x66BB6A);
            container.setScale(1.05);
        });
        
        bg.on('pointerout', () => {
            bg.setFillStyle(0x4CAF50);
            container.setScale(1);
        });
        
        bg.on('pointerdown', callback);
        
        this.container.add(container);
    }
    
    resumeGame() {
        if (this.gameScene) {
            this.gameScene.resumeGame();
        }
    }
    
    restartGame() {
        if (this.gameScene) {
            this.gameScene.restartLevel();
        }
    }
    
    openAlmanac() {
        this.scene.stop('GameScene');
        this.scene.stop('PauseScene');
        this.scene.start('AlmanacScene', { returnScene: 'GameScene', levelId: this.gameScene?.levelId });
    }
    
    returnToMenu() {
        if (this.gameScene) {
            this.gameScene.returnToMenu();
        }
    }
}
