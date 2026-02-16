class AlmanacScene extends Phaser.Scene {
    constructor() {
        super({ key: 'AlmanacScene' });
    }
    
    init(data) {
        this.returnScene = data.returnScene || 'MenuScene';
        this.levelId = data.levelId || null;
    }
    
    create() {
        this.createBackground();
        this.createTabs();
        this.createContent();
        this.createBackButton();
    }
    
    createBackground() {
        // 天空背景
        this.add.image(this.cameras.main.width / 2, this.cameras.main.height / 2, 'sky')
            .setDisplaySize(this.cameras.main.width, this.cameras.main.height);
        
        // 标题
        const title = this.add.text(this.cameras.main.width / 2, 50, '📚 图鉴', {
            fontSize: '48px',
            color: '#FFFFFF',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
    }
    
    createTabs() {
        const centerX = this.cameras.main.width / 2;
        const tabY = 120;
        
        this.tabs = this.add.container(centerX, tabY);
        
        const tabData = [
            { key: 'plants', text: '🌱 植物图鉴' },
            { key: 'zombies', text: '🧟 僵尸图鉴' },
            { key: 'help', text: '❓ 游戏帮助' }
        ];
        
        this.currentTab = 'plants';
        
        tabData.forEach((tab, index) => {
            const x = (index - 1) * 200;
            const bg = this.add.rectangle(x, 0, 180, 50, tab.key === this.currentTab ? 0x4CAF50 : 0x757575);
            bg.setStrokeStyle(2, 0xFFFFFF);
            bg.setInteractive({ useHandCursor: true });
            
            const text = this.add.text(x, 0, tab.text, {
                fontSize: '18px',
                color: '#FFFFFF'
            }).setOrigin(0.5);
            
            bg.on('pointerdown', () => this.switchTab(tab.key));
            
            this.tabs.add(bg);
            this.tabs.add(text);
        });
    }
    
    switchTab(tabKey) {
        this.currentTab = tabKey;
        this.refreshContent();
        
        // 更新标签样式
        this.tabs.list.forEach((child, index) => {
            if (child instanceof Phaser.GameObjects.Rectangle) {
                const tabIndex = Math.floor(index / 2);
                const tabs = ['plants', 'zombies', 'help'];
                child.setFillStyle(tabs[tabIndex] === tabKey ? 0x4CAF50 : 0x757575);
            }
        });
    }
    
    createContent() {
        this.contentContainer = this.add.container(
            this.cameras.main.width / 2,
            this.cameras.main.height / 2 + 50
        );
        
        this.refreshContent();
    }
    
    refreshContent() {
        // 清除旧内容
        this.contentContainer.removeAll(true);
        
        switch (this.currentTab) {
            case 'plants':
                this.showPlantsContent();
                break;
            case 'zombies':
                this.showZombiesContent();
                break;
            case 'help':
                this.showHelpContent();
                break;
        }
    }
    
    showPlantsContent() {
        const plants = Object.values(GameConfig.plants);
        const cols = 4;
        const spacingX = 180;
        const spacingY = 120;
        
        plants.forEach((plant, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = (col - (cols - 1) / 2) * spacingX;
            const y = (row - 1) * spacingY;
            
            this.createPlantCard(x, y, plant);
        });
    }
    
    createPlantCard(x, y, plant) {
        const container = this.add.container(x, y);
        
        // 背景
        const bg = this.add.rectangle(0, 0, 160, 100, 0xFFFFFF);
        bg.setStrokeStyle(2, 0x4CAF50);
        container.add(bg);
        
        // 图标
        const icon = this.add.text(0, -20, plant.emoji, { fontSize: '36px' }).setOrigin(0.5);
        container.add(icon);
        
        // 名称
        const name = this.add.text(0, 15, plant.name, {
            fontSize: '14px',
            color: '#000000'
        }).setOrigin(0.5);
        container.add(name);
        
        // 消耗
        const cost = this.add.text(0, 35, `❤️${plant.cost}`, {
            fontSize: '12px',
            color: '#FF0000'
        }).setOrigin(0.5);
        container.add(cost);
        
        // 交互
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerover', () => {
            bg.setFillStyle(0xE8F5E9);
            container.setScale(1.05);
        });
        bg.on('pointerout', () => {
            bg.setFillStyle(0xFFFFFF);
            container.setScale(1);
        });
        bg.on('pointerdown', () => this.showPlantDetail(plant));
        
        this.contentContainer.add(container);
    }
    
    showPlantDetail(plant) {
        // 显示详细信息弹窗
        this.showDetailModal(plant.name, plant.emoji, [
            `消耗: ❤️${plant.cost}`,
            `生命值: ${plant.health}`,
            plant.damage ? `伤害: ${plant.damage}` : '',
            plant.attackSpeed ? `攻击速度: ${(plant.attackSpeed / 1000).toFixed(1)}秒` : '',
            plant.produceAmount ? `生产: ❤️${plant.produceAmount}` : '',
            `冷却时间: ${plant.recharge}秒`,
            '',
            plant.description
        ].filter(Boolean));
    }
    
    showZombiesContent() {
        const zombies = Object.values(GameConfig.zombies);
        const cols = 4;
        const spacingX = 180;
        const spacingY = 120;
        
        zombies.forEach((zombie, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const x = (col - (cols - 1) / 2) * spacingX;
            const y = (row - 1) * spacingY;
            
            this.createZombieCard(x, y, zombie);
        });
    }
    
    createZombieCard(x, y, zombie) {
        const container = this.add.container(x, y);
        
        // 背景
        const bg = this.add.rectangle(0, 0, 160, 100, 0xFFFFFF);
        bg.setStrokeStyle(2, 0xFF0000);
        container.add(bg);
        
        // 图标
        const icon = this.add.text(0, -20, zombie.emoji, { fontSize: '36px' }).setOrigin(0.5);
        container.add(icon);
        
        // 名称
        const name = this.add.text(0, 15, zombie.name, {
            fontSize: '14px',
            color: '#000000'
        }).setOrigin(0.5);
        container.add(name);
        
        // 生命值
        const health = this.add.text(0, 35, `❤️${zombie.health}`, {
            fontSize: '12px',
            color: '#FF0000'
        }).setOrigin(0.5);
        container.add(health);
        
        // 交互
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerover', () => {
            bg.setFillStyle(0xFFEBEE);
            container.setScale(1.05);
        });
        bg.on('pointerout', () => {
            bg.setFillStyle(0xFFFFFF);
            container.setScale(1);
        });
        bg.on('pointerdown', () => this.showZombieDetail(zombie));
        
        this.contentContainer.add(container);
    }
    
    showZombieDetail(zombie) {
        this.showDetailModal(zombie.name, zombie.emoji, [
            `生命值: ${zombie.health}`,
            zombie.armor ? `护甲: ${zombie.armor}` : '',
            `伤害: ${zombie.damage}/秒`,
            `速度: ${zombie.speed}`,
            '',
            zombie.description
        ].filter(Boolean));
    }
    
    showHelpContent() {
        const helpText = [
            '🎮 游戏操作:',
            '',
            '1. 点击卡牌选择植物',
            '2. 点击草地种植植物',
            '3. 收集爱心阳光',
            '4. 阻止小金毛到达左边',
            '',
            '⌨️ 快捷键:',
            '1-9: 快速选择卡牌',
            '0: 选择铲子',
            '空格: 暂停/继续',
            'ESC: 打开菜单',
            '',
            '💡 提示:',
            '• 向日葵可以产生爱心',
            '• 坚果可以阻挡僵尸',
            '• 割草机是最后的防线'
        ];
        
        const text = this.add.text(0, 0, helpText.join('\n'), {
            fontSize: '18px',
            color: '#000000',
            align: 'left',
            lineSpacing: 10
        }).setOrigin(0.5);
        
        this.contentContainer.add(text);
    }
    
    showDetailModal(title, emoji, details) {
        const overlay = this.add.rectangle(
            this.cameras.main.width / 2,
            this.cameras.main.height / 2,
            this.cameras.main.width,
            this.cameras.main.height,
            0x000000,
            0.7
        );
        overlay.setDepth(300);
        
        const container = this.add.container(
            this.cameras.main.width / 2,
            this.cameras.main.height / 2
        );
        container.setDepth(301);
        
        // 背景
        const bg = this.add.rectangle(0, 0, 400, 350, 0xFFFFFF);
        bg.setStrokeStyle(3, 0x4CAF50);
        container.add(bg);
        
        // 图标
        const icon = this.add.text(0, -120, emoji, { fontSize: '64px' }).setOrigin(0.5);
        container.add(icon);
        
        // 标题
        const titleText = this.add.text(0, -50, title, {
            fontSize: '28px',
            color: '#000000',
            fontStyle: 'bold'
        }).setOrigin(0.5);
        container.add(titleText);
        
        // 详情
        const detailsText = this.add.text(0, 50, details.join('\n'), {
            fontSize: '16px',
            color: '#333333',
            align: 'center',
            lineSpacing: 8
        }).setOrigin(0.5);
        container.add(detailsText);
        
        // 关闭按钮
        const closeBtn = this.add.text(170, -150, '❌', {
            fontSize: '24px'
        }).setOrigin(0.5);
        closeBtn.setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => {
            overlay.destroy();
            container.destroy();
        });
        container.add(closeBtn);
        
        // 动画
        container.setScale(0);
        this.tweens.add({
            targets: container,
            scale: 1,
            duration: 300,
            ease: 'Back.out'
        });
    }
    
    createBackButton() {
        const backBtn = this.add.text(50, 50, '⬅️ 返回', {
            fontSize: '24px',
            color: '#FFFFFF',
            stroke: '#000000',
            strokeThickness: 3
        }).setOrigin(0.5);
        
        backBtn.setInteractive({ useHandCursor: true });
        backBtn.on('pointerdown', () => this.goBack());
    }
    
    goBack() {
        if (this.returnScene === 'GameScene' && this.levelId) {
            this.scene.start('GameScene', { levelId: this.levelId });
        } else {
            this.scene.start(this.returnScene);
        }
    }
}
