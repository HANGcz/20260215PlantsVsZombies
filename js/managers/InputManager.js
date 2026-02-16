class InputManager {
    constructor(scene) {
        this.scene = scene;
        this.previewPlant = null;
        this.hoverCell = null;
        
        this.setupInput();
    }
    
    setupInput() {
        // 鼠标/触摸移动
        this.scene.input.on('pointermove', (pointer) => {
            this.handlePointerMove(pointer);
        });
        
        // 鼠标/触摸点击
        this.scene.input.on('pointerdown', (pointer) => {
            this.handlePointerDown(pointer);
        });
        
        // 键盘输入
        this.scene.input.keyboard.on('keydown', (event) => {
            this.handleKeyDown(event);
        });
    }
    
    handlePointerMove(pointer) {
        const cell = this.scene.gridManager.getCellAtPosition(pointer.x, pointer.y);
        
        // 更新预览
        if (this.scene.cardManager.getSelectedPlantType()) {
            this.updatePlantPreview(pointer.x, pointer.y, cell);
        }
        
        // 更新悬停效果
        this.updateHoverEffect(cell);
    }
    
    handlePointerDown(pointer) {
        const cell = this.scene.gridManager.getCellAtPosition(pointer.x, pointer.y);
        
        if (!cell) return;
        
        // 处理铲子
        if (this.scene.cardManager.isShovelSelected()) {
            this.handleShovelClick(cell);
            return;
        }
        
        // 处理种植
        const plantType = this.scene.cardManager.getSelectedPlantType();
        if (plantType) {
            this.handlePlantPlacement(cell, plantType);
        }
    }
    
    handleShovelClick(cell) {
        if (cell.row >= 1 && cell.plant) {
            // 移除植物
            this.scene.plantManager.removePlant(cell.plant);
            this.scene.cardManager.deselectAll();
            
            // 播放音效
            // this.scene.audioManager.play('shovel');
        }
    }
    
    handlePlantPlacement(cell, plantType) {
        const plantData = this.scene.cardManager.getSelectedPlantData();
        
        // 检查是否可以种植
        if (!this.scene.gridManager.canPlacePlant(cell.row, cell.col, plantType)) {
            this.scene.uiManager.showMessage('无法种植在这里！');
            return;
        }
        
        // 检查阳光
        if (!this.scene.sunManager.spendSun(plantData.cost)) {
            this.scene.uiManager.showMessage('爱心不足！');
            return;
        }
        
        // 创建植物
        const plant = this.scene.plantManager.createPlant(plantType, cell.row, cell.col);
        
        if (plant) {
            // 放置到网格
            this.scene.gridManager.placePlant(cell.row, cell.col, plant);
            
            // 开始卡牌冷却
            this.scene.cardManager.startCooldown(this.scene.cardManager.selectedCard);
            
            // 取消选择
            this.scene.cardManager.deselectAll();
            this.clearPlantPreview();
            
            // 播放音效
            // this.scene.audioManager.play('plant');
        }
    }
    
    updatePlantPreview(x, y, cell) {
        const plantType = this.scene.cardManager.getSelectedPlantType();
        const plantData = this.scene.cardManager.getSelectedPlantData();
        
        if (!plantType) {
            this.clearPlantPreview();
            return;
        }
        
        // 创建或更新预览
        if (!this.previewPlant) {
            this.previewPlant = this.scene.add.text(x, y, plantData.emoji, {
                fontSize: '48px'
            }).setOrigin(0.5);
            this.previewPlant.setAlpha(0.6);
            this.previewPlant.setDepth(50);
        } else {
            this.previewPlant.setPosition(x, y);
            this.previewPlant.setText(plantData.emoji);
        }
        
        // 根据是否可以种植改变颜色
        if (cell && this.scene.gridManager.canPlacePlant(cell.row, cell.col, plantType)) {
            this.previewPlant.setTint(0x90EE90);
        } else {
            this.previewPlant.setTint(0xFF0000);
        }
    }
    
    clearPlantPreview() {
        if (this.previewPlant) {
            this.previewPlant.destroy();
            this.previewPlant = null;
        }
    }
    
    updateHoverEffect(cell) {
        // 清除之前的悬停效果
        if (this.hoverCell && (!cell || cell !== this.hoverCell)) {
            this.hoverCell.hoverGraphics?.destroy();
            this.hoverCell.hoverGraphics = null;
        }
        
        if (cell && cell !== this.hoverCell) {
            // 创建新的悬停效果
            const graphics = this.scene.add.graphics();
            graphics.lineStyle(2, 0xFFFF00, 0.8);
            graphics.strokeRect(
                cell.x - GameConfig.grid.cellWidth / 2,
                cell.y - GameConfig.grid.cellHeight / 2,
                GameConfig.grid.cellWidth,
                GameConfig.grid.cellHeight
            );
            graphics.setDepth(5);
            cell.hoverGraphics = graphics;
        }
        
        this.hoverCell = cell;
    }
    
    handleKeyDown(event) {
        const key = event.key;
        
        // 数字键 1-9 选择卡牌
        if (key >= '1' && key <= '9') {
            const index = parseInt(key) - 1;
            this.scene.cardManager.selectCardByIndex(index);
        }
        
        // 数字键 0 选择铲子
        if (key === '0') {
            this.scene.cardManager.selectShovel();
        }
        
        // 空格键暂停
        if (key === ' ') {
            event.preventDefault();
            this.scene.togglePause();
        }
        
        // ESC 打开暂停菜单
        if (key === 'Escape') {
            this.scene.togglePause();
        }
        
        // 作弊键 2 - 添加1000阳光
        if (key === '2') {
            this.scene.sunManager.cheatAddSun();
        }
        
        // 作弊键 3 - 跳过所有冷却
        if (key === '3') {
            this.scene.cardManager.skipAllCooldowns();
            this.scene.uiManager.showMessage('作弊：所有卡牌冷却已重置！', 2000);
        }
    }
    
    clear() {
        this.clearPlantPreview();
        if (this.hoverCell) {
            this.hoverCell.hoverGraphics?.destroy();
            this.hoverCell = null;
        }
    }
}
