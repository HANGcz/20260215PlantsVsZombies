const GameConfig = {
    // 游戏基本信息
    title: '小白守卫战：小金毛来袭！',
    version: '1.0.0',
    
    // 网格配置
    grid: {
        rows: 6,
        cols: 9,
        battleRows: 5,
        cardBarRow: 0,
        cellWidth: 80,
        cellHeight: 90,
        offsetX: 100,
        offsetY: 120
    },
    
    // 游戏状态
    states: {
        MENU: 'menu',
        PLAYING: 'playing',
        PAUSED: 'paused',
        GAME_OVER: 'gameOver',
        VICTORY: 'victory'
    },
    
    // 植物类型配置
    plants: {
        shooter: {
            id: 'shooter',
            name: '小白射手',
            cost: 100,
            health: 300,
            damage: 20,
            attackSpeed: 1400,
            recharge: 7.5,
            range: 'forward',
            description: '发射爱心攻击小金毛',
            emoji: '🐕',
            color: 0xFFFFFF
        },
        sunflower: {
            id: 'sunflower',
            name: '爱心小白',
            cost: 50,
            health: 300,
            produceAmount: 25,
            produceInterval: 24000,
            recharge: 7.5,
            description: '产生爱心阳光',
            emoji: '🌻',
            color: 0xFFD700
        },
        wallnut: {
            id: 'wallnut',
            name: '坚果小白',
            cost: 50,
            health: 4000,
            recharge: 30,
            description: '坚固的防御墙',
            emoji: '🥜',
            color: 0x8B4513
        },
        snowpea: {
            id: 'snowpea',
            name: '寒冰小白',
            cost: 175,
            health: 300,
            damage: 20,
            attackSpeed: 1400,
            recharge: 7.5,
            range: 'forward',
            slowEffect: 0.5,
            description: '发射寒冰爱心，减缓敌人',
            emoji: '❄️',
            color: 0x87CEEB
        },
        repeater: {
            id: 'repeater',
            name: '双发小白',
            cost: 200,
            health: 300,
            damage: 20,
            attackSpeed: 1400,
            recharge: 7.5,
            range: 'forward',
            shots: 2,
            description: '一次发射两颗爱心',
            emoji: '💕',
            color: 0xFF69B4
        },
        cherrybomb: {
            id: 'cherrybomb',
            name: '樱桃小白',
            cost: 150,
            health: 9999,
            damage: 1800,
            recharge: 50,
            range: 'area',
            areaSize: 3,
            instant: true,
            description: '爆炸对3x3区域造成伤害',
            emoji: '🍒',
            color: 0xDC143C
        },
        jalapeno: {
            id: 'jalapeno',
            name: '辣椒小白',
            cost: 125,
            health: 9999,
            damage: 1800,
            recharge: 50,
            range: 'row',
            instant: true,
            description: '烧毁整行敌人',
            emoji: '🌶️',
            color: 0xFF4500
        },
        tallnut: {
            id: 'tallnut',
            name: '高坚果小白',
            cost: 125,
            health: 8000,
            recharge: 30,
            blockJump: true,
            description: '更高的防御墙，阻挡跳跃',
            emoji: '🛡️',
            color: 0x654321
        },
        threepeater: {
            id: 'threepeater',
            name: '三线小白',
            cost: 325,
            health: 300,
            damage: 20,
            attackSpeed: 1400,
            recharge: 7.5,
            range: 'three',
            description: '同时攻击三行',
            emoji: '👑',
            color: 0x9370DB
        },
        melonpult: {
            id: 'melonpult',
            name: '西瓜小白',
            cost: 300,
            health: 300,
            damage: 80,
            splashDamage: 26,
            attackSpeed: 3000,
            recharge: 7.5,
            range: 'lobbed',
            areaSize: 3,
            description: '西瓜造成范围伤害',
            emoji: '🍉',
            color: 0x00FF00
        },
        magnet: {
            id: 'magnet',
            name: '磁力小白',
            cost: 100,
            health: 300,
            recharge: 7.5,
            range: 5,
            description: '移除金属物品',
            emoji: '🧲',
            color: 0x9932CC
        },
        umbrella: {
            id: 'umbrella',
            name: '伞叶小白',
            cost: 100,
            health: 300,
            recharge: 7.5,
            range: 3,
            description: '保护周围植物',
            emoji: '☂️',
            color: 0x32CD32
        }
    },
    
    // 僵尸类型配置
    zombies: {
        basic: {
            id: 'basic',
            name: '普通小金毛',
            health: 200,
            damage: 10,
            speed: 0.8,
            eatSpeed: 100,
            description: '最普通的小金毛僵尸',
            emoji: '🐕',
            color: 0xDAA520
        },
        cone: {
            id: 'cone',
            name: '路障小金毛',
            health: 560,
            armor: 360,
            damage: 10,
            speed: 0.8,
            eatSpeed: 100,
            description: '戴着路障的小金毛',
            emoji: '🚧',
            color: 0xFFA500
        },
        bucket: {
            id: 'bucket',
            name: '铁桶小金毛',
            health: 1300,
            armor: 1100,
            damage: 10,
            speed: 0.6,
            eatSpeed: 100,
            description: '铁桶保护的小金毛',
            emoji: '🪣',
            color: 0xC0C0C0
        },
        pole: {
            id: 'pole',
            name: '撑杆小金毛',
            health: 340,
            damage: 10,
            speed: 1.5,
            eatSpeed: 100,
            canJump: true,
            description: '会跳过第一个植物',
            emoji: '🏃',
            color: 0xFF6347
        },
        screendoor: {
            id: 'screendoor',
            name: '铁门小金毛',
            health: 1300,
            armor: 1100,
            damage: 10,
            speed: 0.6,
            eatSpeed: 100,
            hasShield: true,
            description: '铁门格挡攻击',
            emoji: '🚪',
            color: 0x696969
        },
        football: {
            id: 'football',
            name: '橄榄球小金毛',
            health: 1600,
            armor: 1400,
            damage: 10,
            speed: 2.0,
            eatSpeed: 100,
            description: '快速且坚固',
            emoji: '🏈',
            color: 0x8B0000
        },
        dancer: {
            id: 'dancer',
            name: '舞王小金毛',
            health: 340,
            damage: 10,
            speed: 1.2,
            eatSpeed: 100,
            canSummon: true,
            description: '召唤伴舞小金毛',
            emoji: '🕺',
            color: 0xFF1493
        },
        backup: {
            id: 'backup',
            name: '伴舞小金毛',
            health: 200,
            damage: 10,
            speed: 1.2,
            eatSpeed: 100,
            description: '被召唤的伴舞',
            emoji: '💃',
            color: 0xFF69B4
        },
        ducky: {
            id: 'ducky',
            name: '泳圈小金毛',
            health: 200,
            damage: 10,
            speed: 0.8,
            eatSpeed: 100,
            aquatic: true,
            description: '泳池专用',
            emoji: '🦆',
            color: 0xFFFF00
        },
        snorkel: {
            id: 'snorkel',
            name: '潜水小金毛',
            health: 200,
            damage: 10,
            speed: 1.0,
            eatSpeed: 100,
            aquatic: true,
            canSubmerge: true,
            description: '潜水躲避攻击',
            emoji: '🤿',
            color: 0x00CED1
        },
        zomboni: {
            id: 'zomboni',
            name: '雪橇小金毛',
            health: 1350,
            damage: 10,
            speed: 1.3,
            eatSpeed: 100,
            leavesIce: true,
            description: '留下冰道',
            emoji: '🛷',
            color: 0xE0FFFF
        },
        dolphin: {
            id: 'dolphin',
            name: '海豚小金毛',
            health: 340,
            damage: 10,
            speed: 2.5,
            eatSpeed: 100,
            aquatic: true,
            canJump: true,
            description: '骑海豚快速跳跃',
            emoji: '🐬',
            color: 0x1E90FF
        },
        jack: {
            id: 'jack',
            name: '小丑小金毛',
            health: 340,
            damage: 10,
            speed: 1.1,
            eatSpeed: 100,
            canExplode: true,
            description: '随机爆炸',
            emoji: '🤡',
            color: 0xFF0000
        },
        balloon: {
            id: 'balloon',
            name: '气球小金毛',
            health: 250,
            balloonHealth: 20,
            damage: 10,
            speed: 0.9,
            eatSpeed: 100,
            canFly: true,
            description: '气球飞行',
            emoji: '🎈',
            color: 0xFF69B4
        },
        digger: {
            id: 'digger',
            name: '矿工小金毛',
            health: 340,
            damage: 10,
            speed: 1.0,
            eatSpeed: 100,
            canDig: true,
            description: '从后方挖掘出现',
            emoji: '⛏️',
            color: 0x8B7355
        },
        pogo: {
            id: 'pogo',
            name: '跳跳小金毛',
            health: 340,
            damage: 10,
            speed: 1.4,
            eatSpeed: 100,
            canBounce: true,
            description: '弹跳前进',
            emoji: '🦘',
            color: 0xFFA07A
        },
        yeti: {
            id: 'yeti',
            name: '雪人小金毛',
            health: 1350,
            damage: 10,
            speed: 1.0,
            eatSpeed: 100,
            rare: true,
            dropsReward: true,
            description: '稀有，击败有奖励',
            emoji: '❄️',
            color: 0xF0F8FF
        },
        bungee: {
            id: 'bungee',
            name: '蹦极小金毛',
            health: 450,
            damage: 0,
            speed: 0,
            canSteal: true,
            description: '偷走植物',
            emoji: '🪂',
            color: 0x800080
        },
        ladder: {
            id: 'ladder',
            name: '扶梯小金毛',
            health: 840,
            armor: 500,
            damage: 10,
            speed: 1.1,
            eatSpeed: 100,
            hasLadder: true,
            description: '放置梯子攀爬',
            emoji: '🪜',
            color: 0xDEB887
        },
        catapult: {
            id: 'catapult',
            name: '投石车小金毛',
            health: 840,
            damage: 75,
            speed: 0,
            rangeAttack: true,
            description: '远程投掷篮球',
            emoji: '🏀',
            color: 0x8B4513
        },
        gargantuar: {
            id: 'gargantuar',
            name: '巨人小金毛',
            health: 3000,
            damage: 9999,
            speed: 0.7,
            eatSpeed: 50,
            instantKill: true,
            canThrow: true,
            size: 2,
            description: '巨大，秒杀植物',
            emoji: '👹',
            color: 0x4B0082
        },
        imp: {
            id: 'imp',
            name: '小鬼小金毛',
            health: 200,
            damage: 10,
            speed: 1.3,
            eatSpeed: 100,
            small: true,
            description: '被投掷的小鬼',
            emoji: '👿',
            color: 0x8B0000
        },
        boss: {
            id: 'boss',
            name: '金毛博士',
            health: 15000,
            damage: 9999,
            speed: 0,
            boss: true,
            phases: 3,
            description: '最终BOSS',
            emoji: '🤖',
            color: 0x000000
        }
    },
    
    // 关卡配置
    levels: {
        world1: {
            name: '白天草坪',
            theme: 'day',
            levels: [
                { id: '1-1', name: '初次战斗', unlocks: 'shooter', zombies: ['basic'], startingSun: 150 },
                { id: '1-2', name: '收集爱心', unlocks: 'sunflower', zombies: ['basic', 'basic'], startingSun: 150 },
                { id: '1-3', name: '建立防线', unlocks: 'wallnut', zombies: ['basic', 'cone'], startingSun: 150 },
                { id: '1-4', name: '寒冰之力', unlocks: 'snowpea', zombies: ['basic', 'cone', 'bucket'], startingSun: 175 },
                { id: '1-5', name: '双倍火力', unlocks: 'repeater', zombies: ['basic', 'cone', 'pole'], startingSun: 200 },
                { id: '1-6', name: '樱桃炸弹', unlocks: 'cherrybomb', zombies: ['cone', 'bucket', 'football'], startingSun: 200 },
                { id: '1-7', name: '辣椒爆发', unlocks: 'jalapeno', zombies: ['bucket', 'screendoor'], startingSun: 200 },
                { id: '1-8', name: '高墙防御', unlocks: 'tallnut', zombies: ['pole', 'football'], startingSun: 225 },
                { id: '1-9', name: '三线攻击', unlocks: 'threepeater', zombies: ['basic', 'cone', 'bucket', 'pole'], startingSun: 250 },
                { id: '1-10', name: '西瓜轰炸', unlocks: 'melonpult', zombies: ['bucket', 'football', 'dancer'], startingSun: 300, waves: 5 }
            ]
        }
    },
    
    // 游戏平衡配置
    balance: {
        sunFallInterval: 10000,
        sunFallAmount: 25,
        lawnmowerDamage: 9999,
        maxWaves: 5,
        waveInterval: 30000,
        zombieSpawnInterval: 5000
    }
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameConfig;
}
