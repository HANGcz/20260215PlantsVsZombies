class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        console.log('BootScene preload started');

        try {
            // 生成游戏纹理
            if (typeof GameGraphics !== 'undefined' && GameGraphics.generateTextures) {
                GameGraphics.generateTextures(this);
                console.log('Textures generated successfully');
            } else {
                console.warn('GameGraphics not available, using fallback');
            }

            // 创建简单的背景纹理
            this.createBackgroundTextures();
        } catch (error) {
            console.error('Error in preload:', error);
        }
    }

    createBackgroundTextures() {
        try {
            // 创建草地纹理
            const grassGraphics = this.make.graphics({ x: 0, y: 0, add: false });
            grassGraphics.fillStyle(0x7CFC00);
            grassGraphics.fillRect(0, 0, 80, 90);
            grassGraphics.fillStyle(0x32CD32);
            grassGraphics.fillRect(0, 0, 80, 5);
            grassGraphics.generateTexture('grass', 80, 90);
            grassGraphics.destroy();

            // 创建天空背景
            const skyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
            skyGraphics.fillStyle(0x87CEEB);
            skyGraphics.fillRect(0, 0, 1024, 600);
            skyGraphics.generateTexture('sky', 1024, 600);
            skyGraphics.destroy();

            console.log('Background textures created');
        } catch (error) {
            console.error('Error creating background textures:', error);
        }
    }

    create() {
        console.log('BootScene create started');

        // 隐藏加载界面
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = 'none';
        }

        // 跳转到菜单场景
        this.scene.start('MenuScene');
    }
}
