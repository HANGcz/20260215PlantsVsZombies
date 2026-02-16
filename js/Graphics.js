// 线条小狗风格图形资源
const GameGraphics = {
    // 生成纹理
    generateTextures: function(scene) {
        try {
            console.log('Generating textures...');
            
            // 生成小白纹理
            const malteseGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
            this.drawMaltese(malteseGraphics, 40, 40, 60);
            malteseGraphics.generateTexture('maltese', 80, 80);
            malteseGraphics.destroy();
            console.log('Maltese texture generated');
            
            // 生成小金毛纹理
            const goldenGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
            this.drawGolden(goldenGraphics, 40, 40, 60);
            goldenGraphics.generateTexture('golden', 80, 80);
            goldenGraphics.destroy();
            console.log('Golden texture generated');
            
            // 生成各种植物纹理
            const plantTypes = ['shooter', 'sunflower', 'wallnut', 'snowpea', 'repeater', 'cherrybomb'];
            plantTypes.forEach(type => {
                try {
                    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
                    this.drawPlantMaltese(graphics, 40, 50, type, 60);
                    graphics.generateTexture(`plant_${type}`, 80, 100);
                    graphics.destroy();
                } catch (e) {
                    console.warn(`Failed to generate plant texture for ${type}:`, e);
                }
            });
            console.log('Plant textures generated');
            
            // 生成各种僵尸纹理
            const zombieTypes = ['basic', 'cone', 'bucket', 'football'];
            zombieTypes.forEach(type => {
                try {
                    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
                    this.drawZombieGolden(graphics, 40, 50, type, 60);
                    graphics.generateTexture(`zombie_${type}`, 80, 100);
                    graphics.destroy();
                } catch (e) {
                    console.warn(`Failed to generate zombie texture for ${type}:`, e);
                }
            });
            console.log('Zombie textures generated');
            
            // 生成爱心纹理
            const heartGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
            heartGraphics.fillStyle(0xFF69B4);
            heartGraphics.lineStyle(2, 0x000000);
            this.drawHeart(heartGraphics, 20, 15, 15);
            heartGraphics.generateTexture('heart', 40, 40);
            heartGraphics.destroy();
            console.log('Heart texture generated');
            
        } catch (error) {
            console.error('Error generating textures:', error);
        }
    },
    
    // 绘制小白（白色马尔济斯犬）
    drawMaltese: function(graphics, x, y, size = 40, expression = 'happy') {
        const s = size / 40;
        
        graphics.lineStyle(3 * s, 0x000000);
        graphics.fillStyle(0xFFFFFF);
        
        // 身体
        graphics.fillEllipse(x, y + 15 * s, 35 * s, 30 * s);
        graphics.strokeEllipse(x, y + 15 * s, 35 * s, 30 * s);
        
        // 头部
        graphics.fillCircle(x, y - 10 * s, 22 * s);
        graphics.strokeCircle(x, y - 10 * s, 22 * s);
        
        // 耳朵
        graphics.fillEllipse(x - 20 * s, y - 5 * s, 12 * s, 20 * s);
        graphics.strokeEllipse(x - 20 * s, y - 5 * s, 12 * s, 20 * s);
        graphics.fillEllipse(x + 20 * s, y - 5 * s, 12 * s, 20 * s);
        graphics.strokeEllipse(x + 20 * s, y - 5 * s, 12 * s, 20 * s);
        
        // 眼睛
        graphics.fillStyle(0x000000);
        graphics.fillCircle(x - 8 * s, y - 12 * s, 3 * s);
        graphics.fillCircle(x + 8 * s, y - 12 * s, 3 * s);
        
        // 高光
        graphics.fillStyle(0xFFFFFF);
        graphics.fillCircle(x - 9 * s, y - 13 * s, 1 * s);
        graphics.fillCircle(x + 7 * s, y - 13 * s, 1 * s);
        
        // 鼻子
        graphics.fillStyle(0x000000);
        graphics.fillEllipse(x, y - 5 * s, 4 * s, 3 * s);
        
        // 嘴巴
        graphics.lineStyle(2 * s, 0x000000);
        graphics.beginPath();
        graphics.arc(x, y - 2 * s, 6 * s, 0.2, Math.PI - 0.2);
        graphics.strokePath();
        
        // 腮红
        graphics.fillStyle(0xFFB6C1, 0.6);
        graphics.fillCircle(x - 15 * s, y - 5 * s, 4 * s);
        graphics.fillCircle(x + 15 * s, y - 5 * s, 4 * s);
        
        // 腿部
        graphics.fillStyle(0xFFFFFF);
        graphics.lineStyle(3 * s, 0x000000);
        for (let i = -1; i <= 1; i += 2) {
            graphics.fillEllipse(x + i * 12 * s, y + 30 * s, 8 * s, 12 * s);
            graphics.strokeEllipse(x + i * 12 * s, y + 30 * s, 8 * s, 12 * s);
        }
        
        // 尾巴
        graphics.fillCircle(x + 18 * s, y + 5 * s, 6 * s);
        graphics.strokeCircle(x + 18 * s, y + 5 * s, 6 * s);
    },
    
    // 绘制小金毛（黄色小狗）
    drawGolden: function(graphics, x, y, size = 40, expression = 'normal') {
        const s = size / 40;
        
        graphics.lineStyle(3 * s, 0x000000);
        graphics.fillStyle(0xF4D03F);
        
        // 身体
        graphics.fillEllipse(x, y + 15 * s, 35 * s, 30 * s);
        graphics.strokeEllipse(x, y + 15 * s, 35 * s, 30 * s);
        
        // 头部
        graphics.fillCircle(x, y - 10 * s, 22 * s);
        graphics.strokeCircle(x, y - 10 * s, 22 * s);
        
        // 耳朵
        graphics.fillEllipse(x - 18 * s, y - 5 * s, 10 * s, 18 * s);
        graphics.strokeEllipse(x - 18 * s, y - 5 * s, 10 * s, 18 * s);
        graphics.fillEllipse(x + 18 * s, y - 5 * s, 10 * s, 18 * s);
        graphics.strokeEllipse(x + 18 * s, y - 5 * s, 10 * s, 18 * s);
        
        // 眼睛
        graphics.fillStyle(0x000000);
        graphics.fillCircle(x - 8 * s, y - 12 * s, 3 * s);
        graphics.fillCircle(x + 8 * s, y - 12 * s, 3 * s);
        
        // 高光
        graphics.fillStyle(0xFFFFFF);
        graphics.fillCircle(x - 9 * s, y - 13 * s, 1 * s);
        graphics.fillCircle(x + 7 * s, y - 13 * s, 1 * s);
        
        // 鼻子
        graphics.fillStyle(0x000000);
        graphics.fillEllipse(x, y - 5 * s, 4 * s, 3 * s);
        
        // 嘴巴
        graphics.lineStyle(2 * s, 0x000000);
        graphics.beginPath();
        if (expression === 'angry') {
            graphics.arc(x, y, 6 * s, Math.PI + 0.2, -0.2);
        } else {
            graphics.arc(x, y - 2 * s, 6 * s, 0.2, Math.PI - 0.2);
        }
        graphics.strokePath();
        
        // 腮红
        graphics.fillStyle(0xFFA07A, 0.5);
        graphics.fillCircle(x - 15 * s, y - 5 * s, 4 * s);
        graphics.fillCircle(x + 15 * s, y - 5 * s, 4 * s);
        
        // 腿部
        graphics.fillStyle(0xF4D03F);
        graphics.lineStyle(3 * s, 0x000000);
        for (let i = -1; i <= 1; i += 2) {
            graphics.fillEllipse(x + i * 12 * s, y + 30 * s, 8 * s, 12 * s);
            graphics.strokeEllipse(x + i * 12 * s, y + 30 * s, 8 * s, 12 * s);
        }
        
        // 尾巴
        graphics.fillCircle(x + 18 * s, y + 5 * s, 6 * s);
        graphics.strokeCircle(x + 18 * s, y + 5 * s, 6 * s);
    },
    
    // 绘制带装备的小白（植物）
    drawPlantMaltese: function(graphics, x, y, type, size = 40) {
        this.drawMaltese(graphics, x, y, size, 'happy');
        
        const s = size / 40;
        
        switch (type) {
            case 'shooter':
                graphics.fillStyle(0xFF69B4);
                graphics.lineStyle(2 * s, 0x000000);
                this.drawHeart(graphics, x, y - 35 * s, 8 * s);
                break;
                
            case 'sunflower':
                this.drawSunflower(graphics, x, y - 35 * s, 15 * s);
                break;
                
            case 'wallnut':
                graphics.fillStyle(0x8B4513);
                graphics.lineStyle(3 * s, 0x000000);
                graphics.fillCircle(x, y + 15 * s, 25 * s);
                graphics.strokeCircle(x, y + 15 * s, 25 * s);
                this.drawMaltese(graphics, x, y - 5 * s, size * 0.8);
                break;
                
            case 'snowpea':
                graphics.fillStyle(0x87CEEB);
                graphics.lineStyle(2 * s, 0x000000);
                this.drawHeart(graphics, x, y - 35 * s, 8 * s);
                graphics.fillStyle(0x87CEEB, 0.3);
                graphics.fillCircle(x, y, 30 * s);
                break;
                
            case 'repeater':
                graphics.fillStyle(0xFF1493);
                graphics.lineStyle(2 * s, 0x000000);
                this.drawHeart(graphics, x - 8 * s, y - 35 * s, 6 * s);
                this.drawHeart(graphics, x + 8 * s, y - 35 * s, 6 * s);
                break;
                
            case 'cherrybomb':
                graphics.fillStyle(0xDC143C);
                graphics.lineStyle(2 * s, 0x000000);
                graphics.fillCircle(x - 10 * s, y - 30 * s, 10 * s);
                graphics.strokeCircle(x - 10 * s, y - 30 * s, 10 * s);
                graphics.fillCircle(x + 10 * s, y - 30 * s, 10 * s);
                graphics.strokeCircle(x + 10 * s, y - 30 * s, 10 * s);
                break;
        }
    },
    
    // 绘制带装备的小金毛（僵尸）
    drawZombieGolden: function(graphics, x, y, type, size = 40) {
        const s = size / 40;
        
        switch (type) {
            case 'cone':
                graphics.fillStyle(0xFFA500);
                graphics.lineStyle(2 * s, 0x000000);
                graphics.beginPath();
                graphics.moveTo(x - 15 * s, y - 30 * s);
                graphics.lineTo(x + 15 * s, y - 30 * s);
                graphics.lineTo(x, y - 55 * s);
                graphics.closePath();
                graphics.fillPath();
                graphics.strokePath();
                break;
                
            case 'bucket':
                graphics.fillStyle(0xC0C0C0);
                graphics.lineStyle(2 * s, 0x000000);
                graphics.fillRect(x - 18 * s, y - 55 * s, 36 * s, 40 * s);
                graphics.strokeRect(x - 18 * s, y - 55 * s, 36 * s, 40 * s);
                graphics.beginPath();
                graphics.arc(x, y - 55 * s, 15 * s, Math.PI, 0);
                graphics.strokePath();
                break;
                
            case 'football':
                graphics.fillStyle(0x8B0000);
                graphics.lineStyle(2 * s, 0x000000);
                graphics.fillEllipse(x, y - 25 * s, 28 * s, 22 * s);
                graphics.strokeEllipse(x, y - 25 * s, 28 * s, 22 * s);
                graphics.lineStyle(3 * s, 0xFFFFFF);
                graphics.beginPath();
                graphics.moveTo(x - 10 * s, y - 40 * s);
                graphics.lineTo(x - 10 * s, y - 10 * s);
                graphics.moveTo(x + 10 * s, y - 40 * s);
                graphics.lineTo(x + 10 * s, y - 10 * s);
                graphics.strokePath();
                break;
        }
        
        this.drawGolden(graphics, x, y, size, type === 'angry' ? 'angry' : 'normal');
    },
    
    // 绘制爱心
    drawHeart: function(graphics, x, y, size) {
        graphics.beginPath();
        graphics.moveTo(x, y + size / 2);
        graphics.bezierCurveTo(x, y, x - size, y, x - size, y + size / 2);
        graphics.bezierCurveTo(x - size, y + size, x, y + size * 1.5, x, y + size * 2);
        graphics.bezierCurveTo(x, y + size * 1.5, x + size, y + size, x + size, y + size / 2);
        graphics.bezierCurveTo(x + size, y, x, y, x, y + size / 2);
        graphics.closePath();
        graphics.fillPath();
        graphics.strokePath();
    },
    
    // 绘制向日葵
    drawSunflower: function(graphics, x, y, size) {
        const petals = 8;
        graphics.fillStyle(0xFFD700);
        graphics.lineStyle(2, 0x000000);
        
        for (let i = 0; i < petals; i++) {
            const angle = (i / petals) * Math.PI * 2;
            const px = x + Math.cos(angle) * size * 0.7;
            const py = y + Math.sin(angle) * size * 0.7;
            graphics.fillEllipse(px, py, size * 0.4, size * 0.6);
            graphics.strokeEllipse(px, py, size * 0.4, size * 0.6);
        }
        
        graphics.fillStyle(0x8B4513);
        graphics.fillCircle(x, y, size * 0.4);
        graphics.strokeCircle(x, y, size * 0.4);
    }
};

// 导出
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameGraphics;
}
