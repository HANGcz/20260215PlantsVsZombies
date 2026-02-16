class GridManager {
    constructor(scene) {
        this.scene = scene;
        this.grid = [];
        this.cellWidth = GameConfig.grid.cellWidth;
        this.cellHeight = GameConfig.grid.cellHeight;
        this.rows = GameConfig.grid.rows;
        this.cols = GameConfig.grid.cols;
        this.offsetX = GameConfig.grid.offsetX;
        this.offsetY = GameConfig.grid.offsetY;
        
        this.initGrid();
        this.createGridGraphics();
    }
    
    initGrid() {
        for (let row = 0; row < this.rows; row++) {
            this.grid[row] = [];
            for (let col = 0; col < this.cols; col++) {
                this.grid[row][col] = {
                    plant: null,
                    row: row,
                    col: col,
                    x: this.offsetX + col * this.cellWidth + this.cellWidth / 2,
                    y: this.offsetY + row * this.cellHeight + this.cellHeight / 2,
                    isCardBar: row === 0,
                    isBattleArea: row >= 1
                };
            }
        }
    }
    
    createGridGraphics() {
        const graphics = this.scene.add.graphics();
        graphics.lineStyle(1, 0x000000, 0.2);
        
        // 绘制战斗区域网格（第2-6行）
        for (let row = 1; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const cell = this.grid[row][col];
                graphics.strokeRect(
                    cell.x - this.cellWidth / 2,
                    cell.y - this.cellHeight / 2,
                    this.cellWidth,
                    this.cellHeight
                );
            }
        }
        
        graphics.setDepth(0);
    }
    
    getCell(row, col) {
        if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) {
            return this.grid[row][col];
        }
        return null;
    }
    
    getCellAtPosition(x, y) {
        const col = Math.floor((x - this.offsetX) / this.cellWidth);
        const row = Math.floor((y - this.offsetY) / this.cellHeight);
        return this.getCell(row, col);
    }
    
    canPlacePlant(row, col, plantType) {
        const cell = this.getCell(row, col);
        if (!cell) return false;
        
        // 第1行是卡牌栏，不能种植
        if (row === 0) return false;
        
        // 检查是否已有植物
        if (cell.plant !== null) return false;
        
        return true;
    }
    
    placePlant(row, col, plant) {
        const cell = this.getCell(row, col);
        if (cell && this.canPlacePlant(row, col, plant.type)) {
            cell.plant = plant;
            plant.gridRow = row;
            plant.gridCol = col;
            plant.x = cell.x;
            plant.y = cell.y;
            return true;
        }
        return false;
    }
    
    removePlant(row, col) {
        const cell = this.getCell(row, col);
        if (cell && cell.plant) {
            const plant = cell.plant;
            cell.plant = null;
            return plant;
        }
        return null;
    }
    
    getPlant(row, col) {
        const cell = this.getCell(row, col);
        return cell ? cell.plant : null;
    }
    
    getPlantsInRow(row) {
        const plants = [];
        for (let col = 0; col < this.cols; col++) {
            const plant = this.getPlant(row, col);
            if (plant) plants.push(plant);
        }
        return plants;
    }
    
    getAllPlants() {
        const plants = [];
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const plant = this.getPlant(row, col);
                if (plant) plants.push(plant);
            }
        }
        return plants;
    }
    
    getCellsInArea(centerRow, centerCol, size) {
        const cells = [];
        const radius = Math.floor(size / 2);
        
        for (let r = centerRow - radius; r <= centerRow + radius; r++) {
            for (let c = centerCol - radius; c <= centerCol + radius; c++) {
                const cell = this.getCell(r, c);
                if (cell) cells.push(cell);
            }
        }
        return cells;
    }
    
    getZombiesInRow(row) {
        return this.scene.zombieManager.getZombiesInRow(row);
    }
    
    worldToGrid(x, y) {
        const col = Math.floor((x - this.offsetX) / this.cellWidth);
        const row = Math.floor((y - this.offsetY) / this.cellHeight);
        return { row, col };
    }
    
    gridToWorld(row, col) {
        const cell = this.getCell(row, col);
        return cell ? { x: cell.x, y: cell.y } : null;
    }
}
