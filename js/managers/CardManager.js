class CardManager {
    constructor(scene) {
        this.scene = scene;
        this.cards = [];
        this.selectedCard = null;
        this.shovelSelected = false;
        this.cardSlots = 8;
        this.cardWidth = 70;
        this.cardHeight = 90;
        this.cardSpacing = 10;
        this.startX = 120;
        this.startY = 30;
        
        this.cardContainer = this.scene.add.container(0, 0);
        this.cardContainer.setDepth(100);
        
        this.createCardBar();
        this.createShovel();
    }
    
    createCardBar() {
        // 安全获取解锁的植物
        let unlockedPlants = [];
        if (this.scene.gameManager && typeof this.scene.gameManager.getUnlockedPlants === 'function') {
            unlockedPlants = this.scene.gameManager.getUnlockedPlants();
        }
        
        // 如果没有解锁任何植物，默认解锁射手
        if (unlockedPlants.length === 0) {
            unlockedPlants = [GameConfig.plants.shooter];
        }
        
        // 背景
        const bg = this.scene.add.rectangle(
            this.scene.cameras.main.width / 2,
            55,
            this.scene.cameras.main.width,
            110,
            0x8B4513
        );
        bg.setStrokeStyle(3, 0x654321);
        this.cardContainer.add(bg);
        
        // 创建卡牌
        unlockedPlants.forEach((plant, index) => {
            if (plant) {
                this.createCard(plant, index);
            }
        });
    }
    
    createCard(plantData, index) {
        const x = this.startX + index * (this.cardWidth + this.cardSpacing);
        const y = this.startY;
        
        const card = this.scene.add.container(x, y);
        card.setSize(this.cardWidth, this.cardHeight);
        
        // 卡牌背景
        const bg = this.scene.add.rectangle(0, 0, this.cardWidth, this.cardHeight, 0xF5DEB3);
        bg.setStrokeStyle(2, 0x8B4513);
        card.add(bg);
        
        // 植物图标
        const icon = this.scene.add.text(0, -15, plantData.emoji || '🌱', {
            fontSize: '32px'
        }).setOrigin(0.5);
        card.add(icon);
        
        // 消耗阳光
        const cost = this.scene.add.text(0, 25, `❤️${plantData.cost || 0}`, {
            fontSize: '14px',
            color: '#000000'
        }).setOrigin(0.5);
        card.add(cost);
        
        // 冷却遮罩
        const cooldownMask = this.scene.add.rectangle(
            0, 0, this.cardWidth, this.cardHeight, 0x000000, 0.6
        );
        cooldownMask.setVisible(false);
        card.add(cooldownMask);
        
        // 冷却时间文本
        const cooldownText = this.scene.add.text(0, 0, '', {
            fontSize: '20px',
            color: '#FFFFFF'
        }).setOrigin(0.5);
        card.add(cooldownText);
        
        // 交互
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerdown', () => this.selectCard(index));
        
        card.setData('plantType', plantData.id);
        card.setData('plantData', plantData);
        card.setData('index', index);
        card.setData('cooldown', 0);
        card.setData('cooldownMask', cooldownMask);
        card.setData('cooldownText', cooldownText);
        card.setData('bg', bg);
        
        this.cards.push(card);
        this.cardContainer.add(card);
    }
    
    createShovel() {
        const x = this.startX + this.cards.length * (this.cardWidth + this.cardSpacing) + 20;
        const y = this.startY;
        
        this.shovelContainer = this.scene.add.container(x, y);
        this.shovelContainer.setSize(this.cardWidth, this.cardHeight);
        
        // 铲子背景
        const bg = this.scene.add.rectangle(0, 0, this.cardWidth, this.cardHeight, 0xDEB887);
        bg.setStrokeStyle(2, 0x8B4513);
        this.shovelContainer.add(bg);
        
        // 铲子图标
        const icon = this.scene.add.text(0, 0, '🔨', {
            fontSize: '36px'
        }).setOrigin(0.5);
        this.shovelContainer.add(icon);
        
        // 标签
        const label = this.scene.add.text(0, 30, '铲除', {
            fontSize: '12px',
            color: '#000000'
        }).setOrigin(0.5);
        this.shovelContainer.add(label);
        
        // 交互
        bg.setInteractive({ useHandCursor: true });
        bg.on('pointerdown', () => this.selectShovel());
        
        this.shovelContainer.setData('bg', bg);
        this.cardContainer.add(this.shovelContainer);
    }
    
    selectCard(index) {
        if (index >= this.cards.length) return;
        
        const card = this.cards[index];
        const plantData = card.getData('plantData');
        const cooldown = card.getData('cooldown');
        
        // 检查冷却
        if (cooldown > 0) {
            this.scene.uiManager.showMessage('卡牌冷却中');
            return;
        }
        
        // 检查阳光
        if (this.scene.sunManager.getSun() < plantData.cost) {
            this.scene.uiManager.showMessage('爱心不足！');
            return;
        }
        
        // 取消铲子选择
        this.shovelSelected = false;
        this.updateShovelVisual();
        
        // 选择卡牌
        this.selectedCard = index;
        this.updateCardVisuals();
        
        // 改变鼠标样式
        this.scene.input.setDefaultCursor('crosshair');
    }
    
    selectShovel() {
        this.selectedCard = null;
        this.shovelSelected = !this.shovelSelected;
        this.updateCardVisuals();
        this.updateShovelVisual();
        
        if (this.shovelSelected) {
            this.scene.input.setDefaultCursor('not-allowed');
        } else {
            this.scene.input.setDefaultCursor('default');
        }
    }
    
    updateCardVisuals() {
        this.cards.forEach((card, index) => {
            const bg = card.getData('bg');
            if (index === this.selectedCard) {
                bg.setFillStyle(0x90EE90);
                bg.setStrokeStyle(3, 0x228B22);
            } else {
                bg.setFillStyle(0xF5DEB3);
                bg.setStrokeStyle(2, 0x8B4513);
            }
        });
    }
    
    updateShovelVisual() {
        const bg = this.shovelContainer.getData('bg');
        if (this.shovelSelected) {
            bg.setFillStyle(0x90EE90);
            bg.setStrokeStyle(3, 0x228B22);
        } else {
            bg.setFillStyle(0xDEB887);
            bg.setStrokeStyle(2, 0x8B4513);
        }
    }
    
    deselectAll() {
        this.selectedCard = null;
        this.shovelSelected = false;
        this.updateCardVisuals();
        this.updateShovelVisual();
        this.scene.input.setDefaultCursor('default');
    }
    
    startCooldown(index) {
        if (index >= this.cards.length) return;
        
        const card = this.cards[index];
        const plantData = card.getData('plantData');
        const cooldownTime = (plantData.recharge || 5) * 1000;
        
        card.setData('cooldown', cooldownTime);
        
        const mask = card.getData('cooldownMask');
        const text = card.getData('cooldownText');
        mask.setVisible(true);
        
        // 冷却动画
        this.scene.tweens.add({
            targets: { value: cooldownTime },
            value: 0,
            duration: cooldownTime,
            onUpdate: (tween, target) => {
                const remaining = Math.ceil(target.value / 1000);
                text.setText(remaining > 0 ? remaining : '');
                mask.setAlpha(0.3 + (target.value / cooldownTime) * 0.4);
            },
            onComplete: () => {
                mask.setVisible(false);
                text.setText('');
                card.setData('cooldown', 0);
            }
        });
    }
    
    getSelectedPlantType() {
        if (this.selectedCard === null) return null;
        const card = this.cards[this.selectedCard];
        return card ? card.getData('plantType') : null;
    }
    
    getSelectedPlantData() {
        if (this.selectedCard === null) return null;
        const card = this.cards[this.selectedCard];
        return card ? card.getData('plantData') : null;
    }
    
    isShovelSelected() {
        return this.shovelSelected;
    }
    
    selectCardByIndex(index) {
        if (index >= 0 && index < this.cards.length) {
            this.selectCard(index);
        } else if (index === 9 || index === -1) {
            this.selectShovel();
        }
    }
    
    skipAllCooldowns() {
        this.cards.forEach(card => {
            card.setData('cooldown', 0);
            card.getData('cooldownMask').setVisible(false);
            card.getData('cooldownText').setText('');
        });
    }
}
