// 游戏主入口

// 游戏配置
const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: 1024,
    height: 600,
    backgroundColor: '#1a1a2e',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        min: {
            width: 800,
            height: 450
        },
        max: {
            width: 1280,
            height: 720
        }
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [
        BootScene,
        MenuScene,
        LevelSelectScene,
        GameScene,
        PauseScene,
        AlmanacScene
    ],
    input: {
        touch: {
            capture: true
        }
    },
    render: {
        pixelArt: false,
        antialias: true
    }
};

// 创建游戏实例
let game;

// 等待Phaser加载完成
function initGame() {
    // 检查Phaser是否加载
    if (typeof Phaser === 'undefined') {
        console.log('Waiting for Phaser to load...');
        setTimeout(initGame, 100);
        return;
    }
    
    console.log('Phaser loaded, initializing game...');
    
    // 检测是否为移动设备
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        // 移动端优化
        config.scale.mode = Phaser.Scale.FIT;
        config.input.touch.capture = true;
    }
    
    try {
        // 创建游戏
        game = new Phaser.Game(config);
        console.log('Game created successfully');
        
        // 处理窗口大小变化
        window.addEventListener('resize', () => {
            if (game) {
                game.scale.refresh();
            }
        });
        
        // 防止页面滚动（移动端）
        document.addEventListener('touchmove', (e) => {
            if (e.target.tagName !== 'INPUT') {
                e.preventDefault();
            }
        }, { passive: false });
        
        // 处理可见性变化（页面切换时暂停）
        document.addEventListener('visibilitychange', () => {
            if (game) {
                const activeScene = game.scene.getScenes(true)[0];
                if (activeScene) {
                    if (document.hidden) {
                        // 页面隐藏时暂停
                        if (activeScene.scene.key === 'GameScene' && activeScene.gameManager) {
                            activeScene.gameManager.pause();
                        }
                    }
                }
            }
        });
    } catch (error) {
        console.error('Failed to create game:', error);
        document.getElementById('error-message').style.display = 'block';
        document.getElementById('error-message').textContent = '游戏初始化失败: ' + error.message;
    }
}

// 页面加载完成后初始化游戏
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}

// 全局错误处理
window.onerror = (msg, url, line, col, error) => {
    console.error('Game Error:', msg, 'at', url, 'line', line);
    return false;
};

// 防止右键菜单
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// 导出游戏实例（用于调试）
window.getGame = () => game;
