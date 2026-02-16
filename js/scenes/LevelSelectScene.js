class LevelSelectScene extends Phaser.Scene {
    constructor() {
        super({ key: 'LevelSelectScene' });
    }
    
    create() {
        this.gameManager = new GameManager(this);
        
        this.createBackground();
        this.createTitle();
        this.createLevelGrid();
        this.createBackButton();
    }
    
    createBackground() {
        // 天空背景
        this.add.image(this.cameras.main.width / 2, this.cameras.main.height / 2, 'sky')
            .setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    }
    
    createTitle() {
        const title = this.add.text(this.cameras.main.width / 2, 60, '🗺️ 选择关卡', {
            fontSize: '48px',
            color: '#FFFFFF',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
    }
    
    createLevelGrid() {
        const centerX = this.cameras.main.width / 2;
        const startY = 150;
        
        // 获取世界1的关卡
        const world = GameConfig.levels.world1;
        const levels = world.levels;
        
        // 创建世界标签
        const worldLabel = this.add.text(centerX, startY, `🌍 ${world.name}`, {
            fontSize: '28px',
            color: '#4CAF50',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        
        // 创建关卡按钮网格
        const cols = 5;
        const spacingX = 100;
        const spacingY = 100;
        
        levels.forEach((level, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = centerX + (col - 2) * spacingX;
            const y = startY + 80 + row * spacingY;
            
            this.createLevelButton(x, y, level);
        });
    }
    
    createLevelButton(x, y, level) {
        const isCompleted = this.gameManager.isLevelCompleted(level.id);
        const isUnlocked = this.isLevelUnlocked(level);
        
        const container = this.add.container(x, y);
        
        // 按钮背景
        let bgColor = 0xCCCCCC;
        if (isCompleted) bgColor = 0xFFD700;
        else if (isUnlocked) bgColor = 0x4CAF50;
        
        const bg = this.add.rectangle(0, 0, 80, 80, bgColor);
        bg.setStrokeStyle(3, isUnlocked ? 0x2E7D32 : 0x666666);
        container.add(bg);
        
        // 关卡编号
        const levelNum = level.id.split('-')[1];
        const numText = this.add.text(0, -10, levelNum, {
            fontSize: '28px',
            color: isUnlocked ? '#FFFFFF' : '#666666',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        container.add(numText);
        
        // 状态图标
        let statusIcon = '🔒';
        if (isCompleted) statusIcon = '⭐';
        else if (isUnlocked) statusIcon = '▶️';
        
        const icon = this.add.text(0, 20, statusIcon, {
            fontSize: '20px'
        }).setOrigin(0.5);
        container.add(icon);
        
        // 交互
        if (isUnlocked) {
            bg.setInteractive({ useHandCursor: true });
            
            bg.on('pointerover', () => {
                container.setScale(1.1);
                this.showLevelInfo(level, x, y + 60);
            });
            
            bg.on('pointerout', () => {
                container.setScale(1);
                this.hideLevelInfo();
            });
            
            bg.on('pointerdown', () => {
                this.startLevel(level.id);
            });
        }
        
        // 入场动画
        container.setScale(0);
        this.tweens.add({
            targets: container,
            scale: 1,
            duration: 300,
            delay: parseInt(level.id.split('-')[1]) * 50,
            ease: 'Back.out'
        });
    }
    
    isLevelUnlocked(level) {
        // 第一关始终解锁
        if (level.id === '1-1') return true;
        
        // 检查前一关是否完成
        const prevLevelNum = parseInt(level.id.split('-')[1]) - 1;
        const prevLevelId = `1-${prevLevelNum}`;
        return this.gameManager.isLevelCompleted(prevLevelId);
    }
    
    showLevelInfo(level, x, y) {
        this.hideLevelInfo();
        
        this.levelInfo = this.add.container(x, y);
        
        const bg = this.add.rectangle(0, 0, 180, 80, 0x000000, 0.8);
        this.levelInfo.add(bg);
        
        const name = this.add.text(0, -20, level.name, {
            fontSize: '16px',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        this.levelInfo.add(name);
        
        const zombies = this.add.text(0, 5, `敌人: ${level.zombies.length}种`, {
            fontSize: '12px',
            color: '#CCCCCC'
        }).setOrigin(0.5);
        this.levelInfo.add(zombies);
        
        const reward = this.add.text(0, 25, level.unlocks ? `奖励: ${GameConfig.plants[level.unlocks]?.name || '?'}` : '', {
            fontSize: '12px',
            color: '#FFD700'
        }).setOrigin(0.5);
        this.levelInfo.add(reward);
        
        this.levelInfo.setDepth(100);
    }
    
    hideLevelInfo() {
        if (this.levelInfo) {
            this.levelInfo.destroy();
            this.levelInfo = null;
        }
    }
    
    startLevel(levelId) {
        this.scene.start('GameScene', { levelId: levelId });
    }
    
    createBackButton() {
        const backBtn = this.add.text(50, 50, '⬅️ 返回', {
            fontSize: '24px',
            color: '#FFFFFF',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        backBtn.setInteractive({ useHandCursor: true });
        backBtn.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }
}
