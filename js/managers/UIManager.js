class UIManager {
    constructor(scene) {
        this.scene = scene;
        this.messageContainer = null;
        this.waveProgressBar = null;
        this.pauseButton = null;
        this.messageQueue = [];
        this.isShowingMessage = false;
        
        this.createUI();
    }
    
    createUI() {
        this.createWaveProgress();
        this.createPauseButton();
        this.createLawnmowers();
    }
    
    createWaveProgress() {
        const x = this.scene.cameras.main.width / 2;
        const y = 30;
        
        // 波次进度条背景
        const bg = this.scene.add.rectangle(x, y, 200, 20, 0x333333);
        bg.setStrokeStyle(2, 0x666666);
        bg.setDepth(100);
        
        // 进度条
        this.waveProgressBar = this.scene.add.rectangle(x - 95, y, 0, 16, 0xFF0000);
        this.waveProgressBar.setOrigin(0, 0.5);
        this.waveProgressBar.setDepth(101);
        
        // 波次文本
        this.waveText = this.scene.add.text(x, y + 25, '波次: 0/5', {
            fontSize: '14px',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        this.waveText.setDepth(100);
    }
    
    updateWaveProgress(current, total) {
        const percent = current / total;
        const maxWidth = 190;
        
        this.scene.tweens.add({
            targets: this.waveProgressBar,
            width: maxWidth * percent,
            duration: 500
        });
        
        this.waveText.setText(`波次: ${current}/${total}`);
    }
    
    createPauseButton() {
        const x = this.scene.cameras.main.width - 50;
        const y = 30;
        
        this.pauseButton = this.scene.add.container(x, y);
        this.pauseButton.setDepth(100);
        
        // 按钮背景
        const bg = this.scene.add.rectangle(0, 0, 60, 40, 0x4CAF50);
        bg.setStrokeStyle(2, 0x2E7D32);
        this.pauseButton.add(bg);
        
        // 暂停图标
        const icon = this.scene.add.text(0, 0, '⏸️', {
            fontSize: '24px'
        }).setOrigin(0.5);
        this.pauseButton.add(icon);
        
        // 交互
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerdown', () => this.scene.togglePause());
        
        // 悬停效果
        bg.on('pointerover', () => bg.setFillStyle(0x66BB6A));
        bg.on('pointerout', () => bg.setFillStyle(0x4CAF50));
    }
    
    createLawnmowers() {
        this.lawnmowers = [];
        const grid = this.scene.gridManager;
        
        for (let row = 1; row < GameConfig.grid.rows; row++) {
            const x = grid.offsetX - 40;
            const y = grid.offsetY + row * grid.cellHeight + grid.cellHeight / 2;
            
            const lawnmower = this.scene.add.text(x, y, '🚗', {
                fontSize: '36px'
            }).setOrigin(0.5);
            lawnmower.setDepth(10);
            lawnmower.setData('active', true);
            lawnmower.setData('row', row);
            
            this.lawnmowers.push(lawnmower);
        }
    }
    
    activateLawnmower(row) {
        const lawnmower = this.lawnmowers.find(lm => lm.getData('row') === row);
        if (!lawnmower || !lawnmower.getData('active')) return false;
        
        lawnmower.setData('active', false);
        
        // 割草机动画
        this.scene.tweens.add({
            targets: lawnmower,
            x: this.scene.cameras.main.width + 50,
            duration: 2000,
            ease: 'Linear',
            onComplete: () => {
                lawnmower.setVisible(false);
            }
        });
        
        // 消灭该行所有僵尸
        this.scene.zombieManager.damageZombiesInRow(row, GameConfig.balance.lawnmowerDamage);
        
        return true;
    }
    
    hasActiveLawnmower(row) {
        const lawnmower = this.lawnmowers.find(lm => lm.getData('row') === row);
        return lawnmower && lawnmower.getData('active');
    }
    
    showMessage(text, duration = 2000) {
        this.messageQueue.push({ text, duration });
        if (!this.isShowingMessage) {
            this.processMessageQueue();
        }
    }
    
    processMessageQueue() {
        if (this.messageQueue.length === 0) {
            this.isShowingMessage = false;
            return;
        }
        
        this.isShowingMessage = true;
        const { text, duration } = this.messageQueue.shift();
        
        // 创建消息
        const x = this.scene.cameras.main.width / 2;
        const y = this.scene.cameras.main.height / 2 - 100;
        
        const message = this.scene.add.container(x, y);
        message.setDepth(200);
        
        // 背景
        const bg = this.scene.add.rectangle(0, 0, text.length * 30 + 40, 60, 0x000000, 0.8);
        bg.setStrokeStyle(2, 0xFFFFFF);
        message.add(bg);
        
        // 文本
        const textObj = this.scene.add.text(0, 0, text, {
            fontSize: '28px',
            color: '#FFFFFF',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        message.add(textObj);
        
        // 动画
        message.setScale(0);
        message.setAlpha(0);
        
        this.scene.tweens.add({
            targets: message,
            scale: 1,
            alpha: 1,
            duration: 300,
            ease: 'Back.out',
            onComplete: () => {
                this.scene.time.delayedCall(duration, () => {
                    this.scene.tweens.add({
                        targets: message,
                        alpha: 0,
                        y: y - 50,
                        duration: 300,
                        onComplete: () => {
                            message.destroy();
                            this.processMessageQueue();
                        }
                    });
                });
            }
        });
    }
    
    showGameOver() {
        this.showEndScreen('游戏结束', '💀 小金毛吃掉了你的脑子！', 0xFF0000);
    }
    
    showVictory() {
        this.showEndScreen('胜利！', '🎉 成功守住小白的领地！', 0x00FF00);
    }
    
    showEndScreen(title, subtitle, color) {
        const overlay = this.scene.add.rectangle(
            this.scene.cameras.main.width / 2,
            this.scene.cameras.main.height / 2,
            this.scene.cameras.main.width,
            this.scene.cameras.main.height,
            0x000000,
            0.7
        );
        overlay.setDepth(300);
        
        const container = this.scene.add.container(
            this.scene.cameras.main.width / 2,
            this.scene.cameras.main.height / 2
        );
        container.setDepth(301);
        
        // 标题
        const titleText = this.scene.add.text(0, -80, title, {
            fontSize: '64px',
            color: '#' + color.toString(16).padStart(6, '0'),
            fontStyle: 'bold'
        }).setOrigin(0.5);
        container.add(titleText);
        
        // 副标题
        const subtitleText = this.scene.add.text(0, 0, subtitle, {
            fontSize: '24px',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        container.add(subtitleText);
        
        // 按钮
        const buttonY = 100;
        
        // 重新开始按钮
        const restartBtn = this.createButton(0, buttonY, '🔄 重新开始', () => {
            this.scene.restartLevel();
        });
        container.add(restartBtn);
        
        // 主菜单按钮
        const menuBtn = this.createButton(0, buttonY + 60, '🏠 主菜单', () => {
            this.scene.returnToMenu();
        });
        container.add(menuBtn);
        
        // 动画
        container.setScale(0);
        this.scene.tweens.add({
            targets: container,
            scale: 1,
            duration: 500,
            ease: 'Back.out'
        });
    }
    
    createButton(x, y, text, callback) {
        const container = this.scene.add.container(x, y);
        
        const bg = this.scene.add.rectangle(0, 0, 200, 50, 0x4CAF50);
        bg.setStrokeStyle(2, 0x2E7D32);
        bg.setInteractive({ useHandCursor: true });
        container.add(bg);
        
        const textObj = this.scene.add.text(0, 0, text, {
            fontSize: '20px',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        container.add(textObj);
        
        bg.on('pointerdown', callback);
        bg.on('pointerover', () => bg.setFillStyle(0x66BB6A));
        bg.on('pointerout', () => bg.setFillStyle(0x4CAF50));
        
        return container;
    }
    
    clearAll() {
        if (this.messageContainer) {
            this.messageContainer.destroy();
        }
        this.lawnmowers.forEach(lm => lm.destroy());
        this.lawnmowers = [];
    }
}
