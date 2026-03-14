// Kingdom information
const KINGDOMS = {
  wei: {
    name: 'Wei',
    nameZh: '魏',
    color: '#1e40af',
    description: 'The northern kingdom founded by Cao Cao, known for military might and political cunning.'
  },
  shu: {
    name: 'Shu',
    nameZh: '蜀',
    color: '#15803d',
    description: 'The southwestern kingdom founded by Liu Bei, embodying virtue and righteousness.'
  },
  wu: {
    name: 'Wu',
    nameZh: '吴',
    color: '#b91c1c',
    description: 'The southeastern kingdom of the Sun family, masters of naval warfare.'
  }
};

// All generals data
const GENERALS = [
  // ==================== SHU KINGDOM (蜀) ====================
  {
    id: 'liu-bei',
    name: 'Liu Bei',
    nameZh: '刘备',
    kingdom: 'shu',
    maxHp: 110,
    attack: 70,
    defense: 85,
    speed: 65,
    portrait: 'images/liu-bei.png',
    moves: [
      { name: 'Imperial Strike', nameZh: '帝王一击', damage: 35, type: 'attack', description: 'A balanced attack befitting an emperor' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Oath of Brotherhood', nameZh: '桃园结义', damage: 50, type: 'special', description: 'Channel the power of sworn brotherhood', accuracy: 85 }
    ]
  },
  {
    id: 'guan-yu',
    name: 'Guan Yu',
    nameZh: '关羽',
    kingdom: 'shu',
    maxHp: 120,
    attack: 95,
    defense: 80,
    speed: 70,
    portrait: 'images/guan-yu.png',
    moves: [
      { name: 'Green Dragon Slash', nameZh: '青龙斩', damage: 40, type: 'attack', description: 'A powerful slash with the Green Dragon Blade' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Righteous Fury', nameZh: '义绝', damage: 65, type: 'special', description: 'Devastating attack fueled by righteousness', accuracy: 80 }
    ]
  },
  {
    id: 'zhang-fei',
    name: 'Zhang Fei',
    nameZh: '张飞',
    kingdom: 'shu',
    maxHp: 130,
    attack: 100,
    defense: 70,
    speed: 60,
    portrait: 'images/zhang-fei.png',
    moves: [
      { name: 'Serpent Spear', nameZh: '蛇矛突刺', damage: 45, type: 'attack', description: 'A fierce thrust with the Serpent Spear' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Thunderous Roar', nameZh: '怒吼', damage: 70, type: 'special', description: 'A terrifying battle cry', accuracy: 75 }
    ]
  },
  {
    id: 'zhao-yun',
    name: 'Zhao Yun',
    nameZh: '赵云',
    kingdom: 'shu',
    maxHp: 105,
    attack: 90,
    defense: 75,
    speed: 95,
    portrait: 'images/zhao-yun.png',
    moves: [
      { name: 'Dragon Spear', nameZh: '龙胆枪', damage: 38, type: 'attack', description: 'Swift spear technique' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Changban Charge', nameZh: '长坂坡突围', damage: 55, type: 'special', description: 'Break through with unstoppable courage', accuracy: 90 }
    ]
  },
  {
    id: 'zhuge-liang',
    name: 'Zhuge Liang',
    nameZh: '诸葛亮',
    kingdom: 'shu',
    maxHp: 90,
    attack: 85,
    defense: 65,
    speed: 80,
    portrait: 'images/zhuge-liang.png',
    moves: [
      { name: 'Feather Fan Strike', nameZh: '羽扇击', damage: 30, type: 'attack', description: 'A calculated strike' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Empty Fort Strategy', nameZh: '空城计', damage: 60, type: 'special', description: 'Outwit the enemy with brilliant tactics', accuracy: 95 }
    ]
  },
  {
    id: 'ma-chao',
    name: 'Ma Chao',
    nameZh: '马超',
    kingdom: 'shu',
    maxHp: 115,
    attack: 92,
    defense: 72,
    speed: 88,
    portrait: 'images/zhao-yun.png',
    moves: [
      { name: 'Western Fury', nameZh: '西凉狂击', damage: 42, type: 'attack', description: 'A wild attack from the western warrior' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Cavalry Charge', nameZh: '铁骑冲锋', damage: 58, type: 'special', description: 'Charge with the might of western cavalry', accuracy: 85 }
    ]
  },

  // ==================== WEI KINGDOM (魏) ====================
  {
    id: 'cao-cao',
    name: 'Cao Cao',
    nameZh: '曹操',
    kingdom: 'wei',
    maxHp: 115,
    attack: 80,
    defense: 80,
    speed: 85,
    portrait: 'images/cao-cao.png',
    moves: [
      { name: 'Tyrant Blade', nameZh: '霸王剑', damage: 38, type: 'attack', description: 'A strike befitting the King of Wei' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Speak of Cao Cao', nameZh: '说曹操曹操到', damage: 55, type: 'special', description: 'Strike when least expected', accuracy: 90 }
    ]
  },
  {
    id: 'xiahou-dun',
    name: 'Xiahou Dun',
    nameZh: '夏侯惇',
    kingdom: 'wei',
    maxHp: 125,
    attack: 88,
    defense: 85,
    speed: 65,
    portrait: 'images/xu-chu.png',
    moves: [
      { name: 'Fierce Slash', nameZh: '猛烈斩击', damage: 40, type: 'attack', description: 'A powerful downward slash' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Unyielding Spirit', nameZh: '不屈之魂', damage: 60, type: 'special', description: 'Fight with determination that defies death', accuracy: 85 }
    ]
  },
  {
    id: 'xu-chu',
    name: 'Xu Chu',
    nameZh: '许褚',
    kingdom: 'wei',
    maxHp: 140,
    attack: 95,
    defense: 90,
    speed: 45,
    portrait: 'images/xu-chu.png',
    moves: [
      { name: 'Tiger Crush', nameZh: '虎威', damage: 45, type: 'attack', description: 'A devastating blow with immense strength' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Naked Warfare', nameZh: '裸衣斗马超', damage: 70, type: 'special', description: 'Fight with raw power', accuracy: 75 }
    ]
  },
  {
    id: 'zhang-liao',
    name: 'Zhang Liao',
    nameZh: '张辽',
    kingdom: 'wei',
    maxHp: 110,
    attack: 88,
    defense: 75,
    speed: 90,
    portrait: 'images/cao-cao.png',
    moves: [
      { name: 'Swift Assault', nameZh: '突袭', damage: 36, type: 'attack', description: 'A quick and precise attack' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Hefei Breakthrough', nameZh: '合肥突围', damage: 58, type: 'special', description: 'Break through with legendary courage', accuracy: 88 }
    ]
  },
  {
    id: 'dian-wei',
    name: 'Dian Wei',
    nameZh: '典韦',
    kingdom: 'wei',
    maxHp: 135,
    attack: 98,
    defense: 78,
    speed: 55,
    portrait: 'images/xu-chu.png',
    moves: [
      { name: 'Twin Halberd', nameZh: '双戟狂舞', damage: 44, type: 'attack', description: 'Deadly strikes with dual halberds' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Last Stand', nameZh: '死守', damage: 72, type: 'special', description: 'Fight to the death with unmatched ferocity', accuracy: 78 }
    ]
  },
  {
    id: 'sima-yi',
    name: 'Sima Yi',
    nameZh: '司马懿',
    kingdom: 'wei',
    maxHp: 95,
    attack: 82,
    defense: 70,
    speed: 78,
    portrait: 'images/sima-yi.png',
    moves: [
      { name: 'Calculated Strike', nameZh: '算计', damage: 32, type: 'attack', description: 'A precisely planned attack' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Patient Ambush', nameZh: '隐忍伏击', damage: 62, type: 'special', description: 'Strike after careful observation', accuracy: 92 }
    ]
  },

  // ==================== WU KINGDOM (吴) ====================
  {
    id: 'sun-quan',
    name: 'Sun Quan',
    nameZh: '孙权',
    kingdom: 'wu',
    maxHp: 108,
    attack: 75,
    defense: 82,
    speed: 75,
    portrait: 'images/sun-quan.png',
    moves: [
      { name: 'Imperial Command', nameZh: '帝王令', damage: 35, type: 'attack', description: 'Strike with imperial authority' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Tiger Hunt', nameZh: '射虎', damage: 52, type: 'special', description: 'Channel the courage of hunting tigers', accuracy: 88 }
    ]
  },
  {
    id: 'zhou-yu',
    name: 'Zhou Yu',
    nameZh: '周瑜',
    kingdom: 'wu',
    maxHp: 95,
    attack: 85,
    defense: 68,
    speed: 88,
    portrait: 'images/zhou-yu.png',
    moves: [
      { name: 'Flame Attack', nameZh: '火攻', damage: 38, type: 'attack', description: 'Attack with the flames of Red Cliffs' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Red Cliffs Inferno', nameZh: '赤壁之火', damage: 65, type: 'special', description: 'Unleash a devastating fire attack', accuracy: 82 }
    ]
  },
  {
    id: 'lu-xun',
    name: 'Lu Xun',
    nameZh: '陆逊',
    kingdom: 'wu',
    maxHp: 92,
    attack: 80,
    defense: 65,
    speed: 92,
    portrait: 'images/lu-xun.png',
    moves: [
      { name: 'Swift Blade', nameZh: '迅剑', damage: 34, type: 'attack', description: 'A quick and elegant strike' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Blaze of Yiling', nameZh: '夷陵之火', damage: 60, type: 'special', description: 'Burn the enemy with strategic fire', accuracy: 90 }
    ]
  },
  {
    id: 'gan-ning',
    name: 'Gan Ning',
    nameZh: '甘宁',
    kingdom: 'wu',
    maxHp: 115,
    attack: 92,
    defense: 70,
    speed: 85,
    portrait: 'images/zhou-yu.png',
    moves: [
      { name: 'Pirate Strike', nameZh: '海盗突袭', damage: 42, type: 'attack', description: 'A ruthless attack from the former pirate' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Hundred Rider Raid', nameZh: '百骑劫营', damage: 62, type: 'special', description: 'Raid with the daring of a hundred riders', accuracy: 85 }
    ]
  },
  {
    id: 'taishi-ci',
    name: 'Taishi Ci',
    nameZh: '太史慈',
    kingdom: 'wu',
    maxHp: 118,
    attack: 90,
    defense: 75,
    speed: 82,
    portrait: 'images/sun-quan.png',
    moves: [
      { name: 'Dual Halberd', nameZh: '双戟', damage: 40, type: 'attack', description: 'Attack with dual weapons' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Archer\'s Precision', nameZh: '神射', damage: 55, type: 'special', description: 'Strike with legendary archery skill', accuracy: 92 }
    ]
  },
  {
    id: 'huang-gai',
    name: 'Huang Gai',
    nameZh: '黄盖',
    kingdom: 'wu',
    maxHp: 125,
    attack: 85,
    defense: 88,
    speed: 58,
    portrait: 'images/sun-quan.png',
    moves: [
      { name: 'Veteran Strike', nameZh: '老将之击', damage: 38, type: 'attack', description: 'Experience guides this strike' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: 'Bitter Stratagem', nameZh: '苦肉计', damage: 58, type: 'special', description: 'Sacrifice brings victory', accuracy: 95 }
    ]
  }
];

// Custom generals storage
var CUSTOM_GENERALS = [];

// Load custom generals from localStorage
function loadCustomGenerals() {
  try {
    var saved = localStorage.getItem('threeKingdomsCustomGenerals');
    if (saved) {
      CUSTOM_GENERALS = JSON.parse(saved);
    }
  } catch (e) {
    console.log('Could not load custom generals:', e);
    CUSTOM_GENERALS = [];
  }
}

// Save custom generals to localStorage
function saveCustomGenerals() {
  try {
    localStorage.setItem('threeKingdomsCustomGenerals', JSON.stringify(CUSTOM_GENERALS));
  } catch (e) {
    console.log('Could not save custom generals:', e);
  }
}

// Add a custom general
function addCustomGeneral(general) {
  general.id = 'custom-' + Date.now();
  general.isCustom = true;
  CUSTOM_GENERALS.push(general);
  saveCustomGenerals();
  return general;
}

// Delete a custom general
function deleteCustomGeneral(id) {
  CUSTOM_GENERALS = CUSTOM_GENERALS.filter(function(g) { return g.id !== id; });
  saveCustomGenerals();
}

// Helper functions
function getGeneralsByKingdom(kingdom) {
  var defaultGenerals = GENERALS.filter(function(g) { return g.kingdom === kingdom; });
  var customGenerals = CUSTOM_GENERALS.filter(function(g) { return g.kingdom === kingdom; });
  return defaultGenerals.concat(customGenerals);
}

function getAllGenerals() {
  return GENERALS.concat(CUSTOM_GENERALS);
}

function cloneGeneral(general) {
  return {
    ...general,
    currentHp: general.maxHp,
    isDefending: false,
    moves: general.moves.map(function(m) { return {...m}; })
  };
}

// Initialize - load custom generals
loadCustomGenerals();
