class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }
    
    init(data) {
        this.levelId = data.levelId || '1-1';
    }
    
    create() {
        console.log('GameScene create started, levelId:', this.levelId);
        
        try {
            // 初始化管理器 - 按正确顺序
            this.gameManager = new GameManager(this);
            console.log('GameManager initialized');
            
            this.gridManager = new GridManager(this);
            console.log('GridManager initialized');
            
            this.plantManager = new PlantManager(this);
            console.log('PlantManager initialized');
            
            this.zombieManager = new ZombieManager(this);
            console.log('ZombieManager initialized');
            
            this.sunManager = new SunManager(this);
            console.log('SunManager initialized');
            
            this.uiManager = new UIManager(this);
            console.log('UIManager initialized');
            
            // CardManager需要gameManager先初始化
            this.cardManager = new CardManager(this);
            console.log('CardManager initialized');
            
            this.inputManager = new InputManager(this);
            console.log('InputManager initialized');
            
            this.audioManager = new AudioManager(this);
            console.log('AudioManager initialized');
            
            // 创建背景
            this.createBackground();
            
            // 开始关卡
            this.startLevel();
            
            // 监听游戏状态变化
            this.gameManager.events.on('stateChanged', this.onStateChanged, this);
            
            console.log('GameScene create completed');
        } catch (error) {
            console.error('Error in GameScene create:', error);
            this.showError('游戏初始化失败: ' + error.message);
        }
    }
    
    showError(message) {
        const errorDiv = document.getElementById('error-message');
        if (errorDiv) {
            errorDiv.style.display = 'block';
            errorDiv.textContent = message;
        }
    }
    
    createBackground() {
        // 天空背景
        this.add.image(this.cameras.main.width / 2, this.cameras.main.height / 2, 'sky')
            .setDisplaySize(this.cameras.main.width, this.cameras.main.height);
        
        // 草地背景
        const graphics = this.add.graphics();
        graphics.fillStyle(0x7CFC00);
        graphics.fillRect(
            this.gridManager.offsetX,
            this.gridManager.offsetY + GameConfig.grid.cellHeight,
            GameConfig.grid.cols * GameConfig.grid.cellWidth,
            GameConfig.grid.battleRows * GameConfig.grid.cellHeight
        );
        
        // 草地纹理
        for (let row = 1; row < GameConfig.grid.rows; row++) {
            for (let col = 0; col < GameConfig.grid.cols; col++) {
                const x = this.gridManager.offsetX + col * GameConfig.grid.cellWidth;
                const y = this.gridManager.offsetY + row * GameConfig.grid.cellHeight;
                
                // 交替颜色创建格子效果
                if ((row + col) % 2 === 0) {
                    graphics.fillStyle(0x32CD32, 0.3);
                    graphics.fillRect(x, y, GameConfig.grid.cellWidth, GameConfig.grid.cellHeight);
                }
            }
        }
    }
    
    startLevel() {
        console.log('Starting level:', this.levelId);
        
        const level = this.gameManager.findLevel(this.levelId);
        if (!level) {
            console.error('Level not found:', this.levelId);
            this.showError('关卡未找到: ' + this.levelId);
            return;
        }
        
        console.log('Level found:', level);
        
        // 设置初始阳光
        this.sunManager.sun = level.startingSun;
        this.sunManager.updateSunDisplay();
        
        // 开始关卡
        this.gameManager.startLevel(this.levelId);
        
        // 开始生成僵尸
        this.zombieManager.startLevel(level);
        
        // 显示关卡信息
        this.uiManager.showMessage(`关卡 ${level.id}: ${level.name}`, 3000);
    }
    
    update(time, delta) {
        // 只在游戏进行中更新
        if (this.gameManager.state !== GameConfig.states.PLAYING) return;
        
        // 更新各个管理器
        this.plantManager.update(time, delta);
        this.zombieManager.update(time, delta);
        this.sunManager.update();
    }
    
    onStateChanged(newState) {
        switch (newState) {
            case GameConfig.states.PAUSED:
                this.scene.pause();
                this.scene.launch('PauseScene', { gameScene: this });
                break;
                
            case GameConfig.states.GAME_OVER:
                this.handleGameOver();
                break;
                
            case GameConfig.states.VICTORY:
                this.handleVictory();
                break;
        }
    }
    
    handleGameOver() {
        this.uiManager.showGameOver();
        this.audioManager.play('defeat');
    }
    
    handleVictory() {
        this.uiManager.showVictory();
        this.audioManager.play('victory');
    }
    
    togglePause() {
        if (this.gameManager.state === GameConfig.states.PLAYING) {
            this.gameManager.pause();
        } else if (this.gameManager.state === GameConfig.states.PAUSED) {
            this.resumeGame();
        }
    }
    
    resumeGame() {
        this.gameManager.resume();
        this.scene.stop('PauseScene');
        this.scene.resume();
    }
    
    restartLevel() {
        this.cleanup();
        this.scene.restart({ levelId: this.levelId });
    }
    
    returnToMenu() {
        this.cleanup();
        this.scene.start('MenuScene');
    }
    
    cleanup() {
        // 清理所有管理器
        this.plantManager?.clearAll();
        this.zombieManager?.clearAll();
        this.sunManager?.clearAll();
        this.uiManager?.clearAll();
        this.inputManager?.clear();
    }
}
