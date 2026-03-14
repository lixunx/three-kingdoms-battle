// ==================== SOUND EFFECTS (Web Audio API) ====================
let audioContext = null;

function initAudio() {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch(e) {
      console.log('Web Audio not supported');
    }
  }
  return audioContext;
}

function playSound(type) {
  try {
    const ctx = initAudio();
    if (!ctx) return;
    
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    const now = ctx.currentTime;
    
    switch(type) {
      case 'attack':
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(200, now);
        oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.1);
        gainNode.gain.setValueAtTime(0.3, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        oscillator.start(now);
        oscillator.stop(now + 0.15);
        break;
        
      case 'hit':
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(150, now);
        oscillator.frequency.exponentialRampToValueAtTime(50, now + 0.1);
        gainNode.gain.setValueAtTime(0.4, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        oscillator.start(now);
        oscillator.stop(now + 0.2);
        break;
        
      case 'critical':
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(400, now);
        oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.2);
        gainNode.gain.setValueAtTime(0.5, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        oscillator.start(now);
        oscillator.stop(now + 0.3);
        break;
        
      case 'miss':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(300, now);
        oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.2);
        gainNode.gain.setValueAtTime(0.15, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        oscillator.start(now);
        oscillator.stop(now + 0.2);
        break;
        
      case 'defend':
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(400, now);
        oscillator.frequency.setValueAtTime(500, now + 0.1);
        oscillator.frequency.setValueAtTime(600, now + 0.2);
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        oscillator.start(now);
        oscillator.stop(now + 0.3);
        break;
        
      case 'ko':
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(200, now);
        oscillator.frequency.exponentialRampToValueAtTime(30, now + 0.5);
        gainNode.gain.setValueAtTime(0.4, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
        oscillator.start(now);
        oscillator.stop(now + 0.6);
        break;
        
      case 'victory':
        var notes = [523, 659, 784, 1047];
        notes.forEach(function(freq, i) {
          setTimeout(function() {
            try {
              var osc = ctx.createOscillator();
              var gain = ctx.createGain();
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(freq, ctx.currentTime);
              gain.gain.setValueAtTime(0.2, ctx.currentTime);
              gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
              osc.start(ctx.currentTime);
              osc.stop(ctx.currentTime + 0.3);
            } catch(e) {}
          }, i * 150);
        });
        break;
        
      case 'select':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(600, now);
        oscillator.frequency.setValueAtTime(800, now + 0.05);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        oscillator.start(now);
        oscillator.stop(now + 0.1);
        break;
    }
  } catch (e) {
    console.log('Audio error:', e);
  }
}

// ==================== VISUAL EFFECTS ====================
function showDamageNumber(element, damage, type) {
  var rect = element.getBoundingClientRect();
  var damageEl = document.createElement('div');
  damageEl.className = 'damage-number' + (type === 'critical' ? ' critical' : type === 'miss' ? ' miss' : '');
  damageEl.textContent = type === 'miss' ? 'MISS!' : (type === 'critical' ? damage + '!' : '-' + damage);
  damageEl.style.left = (rect.left + rect.width / 2 - 30) + 'px';
  damageEl.style.top = (rect.top + 20) + 'px';
  document.body.appendChild(damageEl);
  
  setTimeout(function() { damageEl.remove(); }, 1000);
}

function showScreenFlash(type) {
  var flash = document.createElement('div');
  flash.className = 'screen-flash' + (type === 'critical' ? ' critical' : '');
  document.body.appendChild(flash);
  setTimeout(function() { flash.remove(); }, 200);
}

function applyHitEffect(elementId, type) {
  var element = document.getElementById(elementId);
  if (!element) return;
  
  element.classList.remove('hit', 'critical', 'miss', 'defending', 'attacking');
  void element.offsetWidth;
  
  element.classList.add(type);
  setTimeout(function() { element.classList.remove(type); }, 600);
}

// ==================== GAME STATE ====================
var gameState = {
  screen: 'title',
  mode: null,
  player1: { name: 'Player 1', kingdom: null, team: [], isAI: false },
  player2: { name: 'Player 2', kingdom: null, team: [], isAI: false },
  battle: null
};

var app = document.getElementById('app');

function render() {
  switch (gameState.screen) {
    case 'title':
      renderTitleScreen();
      break;
    case 'create-general':
      renderCreateGeneral();
      break;
    case 'manage-generals':
      renderManageGenerals();
      break;
    case 'kingdom-select-p1':
      renderKingdomSelect(1);
      break;
    case 'general-select-p1':
      renderGeneralSelect(1);
      break;
    case 'kingdom-select-p2':
      if (gameState.player2.isAI) {
        var ai = selectAIKingdomAndGenerals(gameState.player1.kingdom);
        gameState.player2.kingdom = ai.kingdom;
        gameState.player2.team = ai.generals;
        gameState.screen = 'battle';
        initBattle();
        render();
      } else {
        renderKingdomSelect(2);
      }
      break;
    case 'general-select-p2':
      renderGeneralSelect(2);
      break;
    case 'battle':
      renderBattleScreen();
      break;
  }
}

// ==================== TITLE SCREEN ====================
function renderTitleScreen() {
  app.innerHTML = 
    '<div class="screen">' +
      '<h1 class="title">三国大战</h1>' +
      '<h2 class="subtitle">Three Kingdoms Battle</h2>' +
      '<div class="decoration"></div>' +
      '<div class="button-group">' +
        '<button class="btn btn-primary" onclick="startGame(\'vs-ai\')">⚔️ Battle vs AI</button>' +
        '<button class="btn btn-secondary" onclick="startGame(\'vs-player\')">👥 Battle vs Player</button>' +
        '<button class="btn btn-secondary" onclick="showCreateGeneral()" style="margin-top: 20px;">➕ Create General</button>' +
        (CUSTOM_GENERALS.length > 0 ? '<button class="btn btn-secondary" onclick="showManageGenerals()" style="margin-top: 5px;">📋 Manage Generals (' + CUSTOM_GENERALS.length + ')</button>' : '') +
      '</div>' +
      '<p style="color: #888; margin-top: 40px; font-size: 14px;">Select 3 generals from your kingdom and battle!</p>' +
    '</div>';
}

function startGame(mode) {
  playSound('select');
  gameState = {
    screen: 'kingdom-select-p1',
    mode: mode,
    player1: { name: 'Player 1', kingdom: null, team: [], isAI: false },
    player2: { name: mode === 'vs-ai' ? 'AI' : 'Player 2', kingdom: null, team: [], isAI: mode === 'vs-ai' },
    battle: null
  };
  render();
}

// ==================== CREATE GENERAL SCREEN ====================
function showCreateGeneral() {
  playSound('select');
  gameState.screen = 'create-general';
  renderCreateGeneral();
}

function renderCreateGeneral() {
  var html = '<div class="screen" style="justify-content: flex-start; padding-top: 30px;">' +
    '<h1 class="subtitle">Create New General</h1>' +
    '<p style="color: #aaa; margin-bottom: 20px;">Design your own warrior</p>' +
    
    '<div class="create-form">' +
      '<div class="form-row">' +
        '<div class="form-group">' +
          '<label>Name (English)</label>' +
          '<input type="text" id="gen-name" placeholder="e.g. Zhang San" maxlength="20">' +
        '</div>' +
        '<div class="form-group">' +
          '<label>Name (Chinese)</label>' +
          '<input type="text" id="gen-name-zh" placeholder="e.g. 张三" maxlength="4">' +
        '</div>' +
      '</div>' +
      
      '<div class="form-group">' +
        '<label>Kingdom</label>' +
        '<div class="kingdom-select-row">' +
          '<button type="button" class="kingdom-btn wei" onclick="selectCreateKingdom(\'wei\')" id="kb-wei">魏 Wei</button>' +
          '<button type="button" class="kingdom-btn shu" onclick="selectCreateKingdom(\'shu\')" id="kb-shu">蜀 Shu</button>' +
          '<button type="button" class="kingdom-btn wu" onclick="selectCreateKingdom(\'wu\')" id="kb-wu">吴 Wu</button>' +
        '</div>' +
        '<input type="hidden" id="gen-kingdom" value="">' +
      '</div>' +
      
      '<div class="form-group">' +
        '<label>Stats (Total points: <span id="stat-total">350</span>/350)</label>' +
        '<div class="stat-sliders">' +
          '<div class="stat-row">' +
            '<span class="stat-label">HP</span>' +
            '<input type="range" id="stat-hp" min="80" max="150" value="100" oninput="updateStatTotal()">' +
            '<span class="stat-value" id="stat-hp-val">100</span>' +
          '</div>' +
          '<div class="stat-row">' +
            '<span class="stat-label">ATK</span>' +
            '<input type="range" id="stat-atk" min="50" max="100" value="80" oninput="updateStatTotal()">' +
            '<span class="stat-value" id="stat-atk-val">80</span>' +
          '</div>' +
          '<div class="stat-row">' +
            '<span class="stat-label">DEF</span>' +
            '<input type="range" id="stat-def" min="50" max="100" value="75" oninput="updateStatTotal()">' +
            '<span class="stat-value" id="stat-def-val">75</span>' +
          '</div>' +
          '<div class="stat-row">' +
            '<span class="stat-label">SPD</span>' +
            '<input type="range" id="stat-spd" min="40" max="100" value="70" oninput="updateStatTotal()">' +
            '<span class="stat-value" id="stat-spd-val">70</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      
      '<div class="form-group">' +
        '<label>Moves</label>' +
        '<div class="moves-creator">' +
          '<div class="move-input">' +
            '<input type="text" id="move1-name" placeholder="Attack name" maxlength="20">' +
            '<input type="number" id="move1-dmg" placeholder="DMG" min="20" max="50" value="35">' +
            '<span class="move-type-label">ATTACK</span>' +
          '</div>' +
          '<div class="move-input">' +
            '<span class="move-fixed">Defend (Defense boost)</span>' +
          '</div>' +
          '<div class="move-input">' +
            '<input type="text" id="move3-name" placeholder="Special name" maxlength="20">' +
            '<input type="number" id="move3-dmg" placeholder="DMG" min="40" max="75" value="55">' +
            '<input type="number" id="move3-acc" placeholder="ACC%" min="70" max="95" value="85">' +
            '<span class="move-type-label">SPECIAL</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      
      '<div class="form-buttons">' +
        '<button class="btn btn-secondary" onclick="cancelCreateGeneral()">Cancel</button>' +
        '<button class="btn btn-primary" onclick="saveNewGeneral()">Create General</button>' +
      '</div>' +
    '</div>' +
  '</div>';
  
  app.innerHTML = html;
}

var selectedCreateKingdom = '';

function selectCreateKingdom(kingdom) {
  playSound('select');
  selectedCreateKingdom = kingdom;
  document.getElementById('gen-kingdom').value = kingdom;
  
  var btns = document.querySelectorAll('.kingdom-btn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove('selected');
  }
  document.getElementById('kb-' + kingdom).classList.add('selected');
}

function updateStatTotal() {
  var hp = parseInt(document.getElementById('stat-hp').value);
  var atk = parseInt(document.getElementById('stat-atk').value);
  var def = parseInt(document.getElementById('stat-def').value);
  var spd = parseInt(document.getElementById('stat-spd').value);
  
  document.getElementById('stat-hp-val').textContent = hp;
  document.getElementById('stat-atk-val').textContent = atk;
  document.getElementById('stat-def-val').textContent = def;
  document.getElementById('stat-spd-val').textContent = spd;
  
  var total = hp + atk + def + spd;
  var totalEl = document.getElementById('stat-total');
  totalEl.textContent = total;
  
  if (total > 400) {
    totalEl.style.color = '#ef4444';
  } else if (total > 350) {
    totalEl.style.color = '#fbbf24';
  } else {
    totalEl.style.color = '#4ade80';
  }
}

function cancelCreateGeneral() {
  playSound('select');
  gameState.screen = 'title';
  render();
}

function saveNewGeneral() {
  playSound('select');
  
  var name = document.getElementById('gen-name').value.trim();
  var nameZh = document.getElementById('gen-name-zh').value.trim();
  var kingdom = document.getElementById('gen-kingdom').value;
  var hp = parseInt(document.getElementById('stat-hp').value);
  var atk = parseInt(document.getElementById('stat-atk').value);
  var def = parseInt(document.getElementById('stat-def').value);
  var spd = parseInt(document.getElementById('stat-spd').value);
  var move1Name = document.getElementById('move1-name').value.trim();
  var move1Dmg = parseInt(document.getElementById('move1-dmg').value);
  var move3Name = document.getElementById('move3-name').value.trim();
  var move3Dmg = parseInt(document.getElementById('move3-dmg').value);
  var move3Acc = parseInt(document.getElementById('move3-acc').value);
  
  // Validation
  if (!name) { alert('Please enter a name'); return; }
  if (!nameZh) { nameZh = name.charAt(0); }
  if (!kingdom) { alert('Please select a kingdom'); return; }
  if (!move1Name) { move1Name = 'Strike'; }
  if (!move3Name) { move3Name = 'Special Attack'; }
  
  var total = hp + atk + def + spd;
  if (total > 400) {
    alert('Total stats cannot exceed 400! Current: ' + total);
    return;
  }
  
  var newGeneral = {
    name: name,
    nameZh: nameZh,
    kingdom: kingdom,
    maxHp: hp,
    attack: atk,
    defense: def,
    speed: spd,
    portrait: null,
    moves: [
      { name: move1Name, nameZh: move1Name, damage: move1Dmg, type: 'attack', description: 'Custom attack' },
      { name: 'Defend', nameZh: '防御', damage: 0, type: 'defend', description: 'Raise defense this turn' },
      { name: move3Name, nameZh: move3Name, damage: move3Dmg, type: 'special', description: 'Custom special attack', accuracy: move3Acc }
    ]
  };
  
  addCustomGeneral(newGeneral);
  alert('General "' + name + '" created successfully!');
  
  gameState.screen = 'title';
  render();
}

// ==================== MANAGE GENERALS SCREEN ====================
function showManageGenerals() {
  playSound('select');
  gameState.screen = 'manage-generals';
  renderManageGenerals();
}

function renderManageGenerals() {
  var html = '<div class="screen" style="justify-content: flex-start; padding-top: 30px;">' +
    '<h1 class="subtitle">Manage Custom Generals</h1>' +
    '<p style="color: #aaa; margin-bottom: 20px;">You have ' + CUSTOM_GENERALS.length + ' custom general(s)</p>' +
    '<div class="manage-list">';
  
  for (var i = 0; i < CUSTOM_GENERALS.length; i++) {
    var gen = CUSTOM_GENERALS[i];
    var info = KINGDOMS[gen.kingdom];
    
    html += '<div class="manage-card" style="border-color: ' + info.color + ';">' +
      '<div class="manage-avatar" style="background: linear-gradient(135deg, ' + info.color + '44, ' + info.color + '22); color: ' + info.color + '; border-color: ' + info.color + ';">' +
        gen.nameZh.charAt(0) +
      '</div>' +
      '<div class="manage-info">' +
        '<div class="manage-name">' + gen.name + ' <span style="color: ' + info.color + ';">(' + gen.nameZh + ')</span></div>' +
        '<div class="manage-stats">' +
          '<span>HP: ' + gen.maxHp + '</span>' +
          '<span>ATK: ' + gen.attack + '</span>' +
          '<span>DEF: ' + gen.defense + '</span>' +
          '<span>SPD: ' + gen.speed + '</span>' +
        '</div>' +
        '<div class="manage-kingdom" style="color: ' + info.color + ';">' + info.nameZh + ' ' + info.name + '</div>' +
      '</div>' +
      '<button class="btn btn-danger btn-small" onclick="confirmDeleteGeneral(\'' + gen.id + '\', \'' + gen.name + '\')">Delete</button>' +
    '</div>';
  }
  
  if (CUSTOM_GENERALS.length === 0) {
    html += '<p style="color: #666; text-align: center; padding: 40px;">No custom generals yet. Create one!</p>';
  }
  
  html += '</div>' +
    '<div class="form-buttons" style="margin-top: 30px;">' +
      '<button class="btn btn-secondary" onclick="backToTitle()">Back</button>' +
      '<button class="btn btn-primary" onclick="showCreateGeneral()">Create New</button>' +
    '</div>' +
  '</div>';
  
  app.innerHTML = html;
}

function confirmDeleteGeneral(id, name) {
  if (confirm('Delete general "' + name + '"? This cannot be undone.')) {
    playSound('select');
    deleteCustomGeneral(id);
    renderManageGenerals();
  }
}

function backToTitle() {
  playSound('select');
  gameState.screen = 'title';
  render();
}

// ==================== KINGDOM SELECT ====================
function renderKingdomSelect(playerId) {
  var player = playerId === 1 ? gameState.player1 : gameState.player2;
  var disabledKingdom = playerId === 2 ? gameState.player1.kingdom : null;

  var html = '<div class="screen">' +
    '<h1 class="subtitle">' + player.name + ' - Choose Your Kingdom</h1>' +
    '<p style="color: #aaa; margin-bottom: 20px;">Select a kingdom to lead into battle</p>' +
    '<div class="kingdom-grid">';

  var kingdoms = ['wei', 'shu', 'wu'];
  for (var i = 0; i < kingdoms.length; i++) {
    var kingdom = kingdoms[i];
    var info = KINGDOMS[kingdom];
    var isDisabled = kingdom === disabledKingdom;
    
    html += '<div class="kingdom-card ' + kingdom + (isDisabled ? ' disabled' : '') + '" ' +
           'style="background: linear-gradient(145deg, ' + info.color + '22, ' + info.color + '11); border-color: ' + (isDisabled ? '#444' : info.color) + ';" ' +
           'onclick="' + (isDisabled ? '' : 'selectKingdom(' + playerId + ', \'' + kingdom + '\')') + '">' +
        '<div class="kingdom-symbol" style="color: ' + (isDisabled ? '#666' : info.color) + '; text-shadow: ' + (isDisabled ? 'none' : '0 0 30px ' + info.color) + ';">' + info.nameZh + '</div>' +
        '<div class="kingdom-name" style="color: ' + (isDisabled ? '#666' : '#fff') + ';">' + info.name + '</div>' +
        '<p class="kingdom-desc">' + info.description + '</p>' +
        (isDisabled ? '<p style="color: #c53030; margin-top: 10px; font-size: 14px;">Already chosen</p>' : '') +
      '</div>';
  }

  html += '</div></div>';
  app.innerHTML = html;
}

function selectKingdom(playerId, kingdom) {
  playSound('select');
  if (playerId === 1) {
    gameState.player1.kingdom = kingdom;
    gameState.screen = 'general-select-p1';
  } else {
    gameState.player2.kingdom = kingdom;
    gameState.screen = 'general-select-p2';
  }
  render();
}

// ==================== GENERAL SELECT ====================
var selectedGenerals = [];

function renderGeneralSelect(playerId) {
  selectedGenerals = [];
  var player = playerId === 1 ? gameState.player1 : gameState.player2;
  var kingdom = player.kingdom;
  var generals = getGeneralsByKingdom(kingdom);
  var info = KINGDOMS[kingdom];

  var html = '<div class="screen ' + kingdom + '" style="padding-bottom: 180px;">' +
    '<div style="display: flex; align-items: center; gap: 15px; margin-bottom: 10px; flex-wrap: wrap; justify-content: center;">' +
      '<h1 class="subtitle">' + player.name + ' - Select 3 Generals</h1>' +
      '<span style="font-family: \'Noto Serif SC\', serif; font-size: 1.5rem; color: ' + info.color + '; background: ' + info.color + '22; padding: 5px 15px; border-radius: 8px; border: 2px solid ' + info.color + ';">' +
        info.nameZh + ' ' + info.name +
      '</span>' +
    '</div>' +
    '<p style="color: #aaa; margin-bottom: 20px;">Selected: <span id="selected-count">0</span>/3</p>' +
    '<div class="general-grid" id="general-grid">';

  for (var i = 0; i < generals.length; i++) {
    html += renderGeneralCard(generals[i], i, info);
  }

  html += '</div>' +
    '<div class="selection-footer">' +
      '<div class="selection-slots" id="selection-slots">' +
        '<div class="slot" style="border-color: ' + info.color + '; color: ' + info.color + ';">1</div>' +
        '<div class="slot" style="border-color: ' + info.color + '; color: ' + info.color + ';">2</div>' +
        '<div class="slot" style="border-color: ' + info.color + '; color: ' + info.color + ';">3</div>' +
      '</div>' +
      '<button class="btn btn-primary" id="confirm-btn" disabled onclick="confirmGenerals(' + playerId + ')">' +
        'Confirm Selection (0/3)' +
      '</button>' +
    '</div>' +
  '</div>';

  app.innerHTML = html;
}

function renderGeneralCard(general, index, kingdomInfo) {
  var avatarContent;
  if (general.portrait) {
    avatarContent = '<img src="' + general.portrait + '" class="general-avatar-img" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid ' + kingdomInfo.color + '55;">';
  } else {
    avatarContent = '<div class="general-avatar" style="background: linear-gradient(135deg, ' + kingdomInfo.color + '44, ' + kingdomInfo.color + '22); color: ' + kingdomInfo.color + '; border-color: ' + kingdomInfo.color + '55;">' +
      general.nameZh.charAt(0) + '</div>';
  }
  
  var customBadge = general.isCustom ? '<div class="custom-badge">CUSTOM</div>' : '';
  
  return '<div class="general-card" id="general-' + index + '" onclick="toggleGeneral(' + index + ', \'' + general.id + '\')" ' +
         'style="--kingdom-color: ' + kingdomInfo.color + '; --kingdom-color-light: ' + kingdomInfo.color + '33; --kingdom-color-dark: ' + kingdomInfo.color + '22;">' +
      customBadge +
      '<div style="display: flex; justify-content: center; margin-bottom: 15px;">' + avatarContent + '</div>' +
      '<div class="general-name">' + general.name + '</div>' +
      '<div class="general-name-zh" style="color: ' + kingdomInfo.color + ';">' + general.nameZh + '</div>' +
      '<div class="stats-grid">' +
        '<div class="stat"><span>HP</span><span class="text-green">' + general.maxHp + '</span></div>' +
        '<div class="stat"><span>ATK</span><span class="text-red">' + general.attack + '</span></div>' +
        '<div class="stat"><span>DEF</span><span class="text-blue">' + general.defense + '</span></div>' +
        '<div class="stat"><span>SPD</span><span class="text-yellow">' + general.speed + '</span></div>' +
      '</div>' +
    '</div>';
}

function toggleGeneral(index, generalId) {
  playSound('select');
  var card = document.getElementById('general-' + index);
  var existingIndex = -1;
  for (var i = 0; i < selectedGenerals.length; i++) {
    if (selectedGenerals[i].index === index) {
      existingIndex = i;
      break;
    }
  }
  var player = gameState.screen === 'general-select-p1' ? gameState.player1 : gameState.player2;
  var info = KINGDOMS[player.kingdom];

  if (existingIndex !== -1) {
    selectedGenerals.splice(existingIndex, 1);
    card.classList.remove('selected');
    card.style.borderColor = '#444';
    var badge = card.querySelector('.selection-badge');
    if (badge) badge.remove();
  } else if (selectedGenerals.length < 3) {
    selectedGenerals.push({ index: index, id: generalId });
    card.classList.add('selected');
    card.style.borderColor = info.color;
    var badgeHtml = '<div class="selection-badge" style="background: ' + info.color + ';">' + selectedGenerals.length + '</div>';
    card.insertAdjacentHTML('beforeend', badgeHtml);
  }

  updateSelectionUI(info);
}

function updateSelectionUI(info) {
  document.getElementById('selected-count').textContent = selectedGenerals.length;
  
  var slots = document.getElementById('selection-slots');
  var slotsHtml = '';
  var allGenerals = getAllGenerals();
  
  for (var i = 0; i < 3; i++) {
    var sel = selectedGenerals[i];
    if (sel) {
      var general = null;
      for (var j = 0; j < allGenerals.length; j++) {
        if (allGenerals[j].id === sel.id) {
          general = allGenerals[j];
          break;
        }
      }
      if (general) {
        slotsHtml += '<div class="slot filled" style="border-color: ' + info.color + '; background: ' + info.color + '33; color: ' + info.color + '; border-style: solid;">' + general.nameZh.charAt(0) + '</div>';
      } else {
        slotsHtml += '<div class="slot filled" style="border-color: ' + info.color + '; background: ' + info.color + '33; color: ' + info.color + '; border-style: solid;">?</div>';
      }
    } else {
      slotsHtml += '<div class="slot" style="border-color: ' + info.color + '; color: ' + info.color + ';">' + (i + 1) + '</div>';
    }
  }
  slots.innerHTML = slotsHtml;

  var btn = document.getElementById('confirm-btn');
  btn.disabled = selectedGenerals.length !== 3;
  btn.textContent = 'Confirm Selection (' + selectedGenerals.length + '/3)';
}

function confirmGenerals(playerId) {
  playSound('select');
  var team = [];
  var allGenerals = getAllGenerals();
  for (var i = 0; i < selectedGenerals.length; i++) {
    var sel = selectedGenerals[i];
    for (var j = 0; j < allGenerals.length; j++) {
      if (allGenerals[j].id === sel.id) {
        team.push(cloneGeneral(allGenerals[j]));
        break;
      }
    }
  }

  if (playerId === 1) {
    gameState.player1.team = team;
    gameState.screen = 'kingdom-select-p2';
  } else {
    gameState.player2.team = team;
    gameState.screen = 'battle';
    initBattle();
  }
  render();
}

// ==================== BATTLE SCREEN ====================
var battleState = null;

function initBattle() {
  battleState = {
    team1: gameState.player1.team,
    team2: gameState.player2.team,
    activeIndex1: 0,
    activeIndex2: 0,
    log: ['⚔️ Battle begins!'],
    phase: 'player-turn',
    turnCount: 1,
    winner: null,
    switchingPlayer: null,
    pendingMove: null
  };
}

function renderBattleScreen() {
  var p1 = gameState.player1;
  var p2 = gameState.player2;
  var info1 = KINGDOMS[p1.kingdom];
  var info2 = KINGDOMS[p2.kingdom];
  var active1 = battleState.team1[battleState.activeIndex1];
  var active2 = battleState.team2[battleState.activeIndex2];

  var isP1Turn = battleState.phase === 'player-turn' && !battleState.switchingPlayer;
  var isP2Turn = battleState.phase === 'player2-turn' && !battleState.switchingPlayer && !p2.isAI;
  var canSwitch1 = battleState.team1.filter(function(g) { return g.currentHp > 0; }).length > 1;
  var canSwitch2 = battleState.team2.filter(function(g) { return g.currentHp > 0; }).length > 1;

  var html = '<div class="battle-screen">' +
    '<div class="battle-header">' +
      '<div style="color: #fff; font-size: 14px;">Turn: ' + battleState.turnCount + '</div>' +
      '<div class="phase-indicator">' + getPhaseText() + '</div>' +
      '<button class="btn btn-danger btn-small" onclick="restartGame()">Quit</button>' +
    '</div>' +
    
    '<div class="battlefield">' +
      '<div class="battle-side ' + p1.kingdom + '">' +
        renderTeamBar(battleState.team1, p1.kingdom, battleState.activeIndex1) +
        renderPortrait(active1, p1.kingdom, isP1Turn, 'portrait1') +
        (isP1Turn ? renderMoveMenu(active1, p1.kingdom, canSwitch1) : '') +
      '</div>' +
      
      '<div class="vs-text">VS</div>' +
      
      '<div class="battle-side ' + p2.kingdom + '">' +
        renderTeamBar(battleState.team2, p2.kingdom, battleState.activeIndex2) +
        renderPortrait(active2, p2.kingdom, isP2Turn, 'portrait2') +
        (isP2Turn ? renderMoveMenu(active2, p2.kingdom, canSwitch2) : '') +
      '</div>' +
    '</div>' +
    
    '<div style="display: flex; flex-direction: column; align-items: center; margin-top: 20px;">' +
      renderBattleLog() +
    '</div>' +
  '</div>' +
  renderSwitchModal() +
  renderGameOverModal();

  app.innerHTML = html;
}

function getPhaseText() {
  switch (battleState.phase) {
    case 'executing': return '⚔️ Executing...';
    case 'player-turn': return gameState.player1.name + "'s Turn";
    case 'player2-turn': return gameState.player2.name + "'s Turn";
    case 'switch-required': return 'Select replacement!';
    case 'game-over': return 'Battle Over!';
    default: return '';
  }
}

function renderTeamBar(team, kingdom, activeIndex) {
  var info = KINGDOMS[kingdom];
  var html = '<div class="team-bar" style="border-color: ' + info.color + '44;">';
  
  for (var i = 0; i < team.length; i++) {
    var general = team[i];
    var isActive = i === activeIndex;
    var isKO = general.currentHp <= 0;
    var hpPercent = (general.currentHp / general.maxHp) * 100;
    
    var avatarContent;
    if (general.portrait) {
      avatarContent = '<div class="team-avatar" style="padding: 0; overflow: hidden; border-color: ' + (isKO ? '#444' : info.color) + ';">' +
        '<img src="' + general.portrait + '" style="width: 100%; height: 100%; object-fit: cover; opacity: ' + (isKO ? '0.4' : '1') + ';">' +
        (isKO ? '<span style="position: absolute; font-size: 10px; color: #ef4444; font-weight: 700; text-shadow: 0 0 3px #000;">KO</span>' : '') +
      '</div>';
    } else {
      avatarContent = '<div class="team-avatar" style="background: ' + (isKO ? '#333' : 'linear-gradient(135deg, ' + info.color + '66, ' + info.color + '33)') + '; color: ' + (isKO ? '#666' : info.color) + '; border-color: ' + (isKO ? '#444' : info.color) + ';">' +
        general.nameZh.charAt(0) +
        (isKO ? '<span style="position: absolute; font-size: 10px; color: #ef4444; font-weight: 700;">KO</span>' : '') +
      '</div>';
    }
    
    html += '<div class="team-member ' + (isActive ? 'active' : '') + ' ' + (isKO ? 'ko' : '') + '" ' +
           'style="--kingdom-color: ' + info.color + '; --kingdom-color-dark: ' + info.color + '22;">' +
        avatarContent +
        '<div class="team-info">' +
          '<div class="team-name" style="color: ' + (isKO ? '#666' : '#fff') + ';">' + general.name + '</div>' +
          '<div class="health-bar-track" style="height: 8px;">' +
            '<div class="health-bar-fill" style="width: ' + hpPercent + '%; background: ' + getHealthColor(hpPercent) + ';"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  
  html += '</div>';
  return html;
}

function renderPortrait(general, kingdom, isActive, id) {
  var info = KINGDOMS[kingdom];
  var isKO = general.currentHp <= 0;
  var hpPercent = (general.currentHp / general.maxHp) * 100;
  
  var bgStyle = isKO ? 'linear-gradient(145deg, #1a1a1a, #0f0f0f)' : 
                isActive ? 'linear-gradient(145deg, ' + info.color + '33, ' + info.color + '11)' : 
                'linear-gradient(145deg, #2a2a3e, #1e1e2e)';
  var borderColor = isKO ? '#444' : isActive ? info.color : '#555';
  
  var avatarContent;
  if (general.portrait) {
    avatarContent = '<div class="portrait-avatar" style="padding: 0; overflow: hidden; background: none; border-color: ' + (isKO ? '#444' : info.color) + ';">' +
      '<img src="' + general.portrait + '" style="width: 100%; height: 100%; object-fit: cover; opacity: ' + (isKO ? '0.4' : '1') + ';">' +
      (isKO ? '<div class="ko-overlay">KO</div>' : '') +
    '</div>';
  } else {
    avatarContent = '<div class="portrait-avatar" style="background: ' + (isKO ? '#333' : 'linear-gradient(135deg, ' + info.color + '66, ' + info.color + '33)') + '; color: ' + (isKO ? '#666' : info.color) + '; border-color: ' + (isKO ? '#444' : info.color) + ';">' +
      general.nameZh.charAt(0) +
      (isKO ? '<div class="ko-overlay">KO</div>' : '') +
    '</div>';
  }
  
  return '<div class="portrait-card ' + (isActive ? 'active' : '') + ' ' + (isKO ? 'ko' : '') + '" id="' + id + '" ' +
         'style="background: ' + bgStyle + '; border-color: ' + borderColor + '; --kingdom-color-glow: ' + info.color + '44;">' +
      avatarContent +
      '<div class="portrait-name" style="color: ' + (isKO ? '#666' : '#fff') + ';">' + general.name + '</div>' +
      '<div class="portrait-name-zh" style="color: ' + (isKO ? '#555' : info.color) + ';">' + general.nameZh + '</div>' +
      '<div class="health-bar-container">' +
        '<div class="health-bar-track">' +
          '<div class="health-bar-fill" style="width: ' + hpPercent + '%; background: linear-gradient(90deg, ' + getHealthColor(hpPercent) + 'cc, ' + getHealthColor(hpPercent) + '); box-shadow: 0 0 10px ' + getHealthColor(hpPercent) + '66;"></div>' +
        '</div>' +
        '<div class="health-bar-text">' +
          '<span>HP</span>' +
          '<span style="color: ' + getHealthColor(hpPercent) + ';">' + general.currentHp + ' / ' + general.maxHp + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="status-badge" style="background: ' + (general.isDefending ? '#3b82f655' : 'transparent') + '; color: ' + (general.isDefending ? '#60a5fa' : 'transparent') + '; border: ' + (general.isDefending ? '1px solid #3b82f6' : 'none') + ';">' +
        (general.isDefending ? '🛡️ Defending' : '&nbsp;') +
      '</div>' +
    '</div>';
}

function getHealthColor(percent) {
  if (percent > 50) return '#22c55e';
  if (percent > 25) return '#eab308';
  return '#ef4444';
}

function renderMoveMenu(general, kingdom, canSwitch) {
  var html = '<div class="move-menu">' +
    '<div class="move-menu-title">Choose Action</div>';
  
  for (var i = 0; i < general.moves.length; i++) {
    var move = general.moves[i];
    html += '<button class="move-btn ' + move.type + '" onclick="selectMove(' + i + ')">' +
        '<div class="move-header">' +
          '<span class="move-name">' + move.name + '</span>' +
          '<span class="move-type ' + move.type + '">' + move.type.toUpperCase() + '</span>' +
        '</div>' +
        '<div class="move-desc">' + move.description + '</div>' +
        '<div class="move-stats">' +
          (move.damage > 0 ? '<span style="color: #f87171;">DMG: ' + move.damage + '</span>' : '') +
          (move.accuracy && move.accuracy < 100 ? '<span style="color: #fbbf24;">ACC: ' + move.accuracy + '%</span>' : '') +
        '</div>' +
      '</button>';
  }
  
  html += '<button class="switch-btn" onclick="openSwitchMenu()" ' + (!canSwitch ? 'disabled' : '') + '>' +
        '🔄 Switch General' +
      '</button>' +
    '</div>';
  
  return html;
}

function renderBattleLog() {
  var html = '<div class="battle-log" id="battle-log">' +
    '<div class="battle-log-title">Battle Log</div>';
  
  for (var i = 0; i < battleState.log.length; i++) {
    html += '<div class="log-entry"><span class="log-index">[' + (i + 1) + ']</span>' + battleState.log[i] + '</div>';
  }
  
  html += '</div>';
  return html;
}

function renderSwitchModal() {
  if (!battleState.switchingPlayer && battleState.phase !== 'switch-required') return '';
  
  var currentPlayer = battleState.switchingPlayer;
  if (!currentPlayer && battleState.phase === 'switch-required') {
    currentPlayer = isKnockedOut(battleState.team1[battleState.activeIndex1]) ? 1 : 2;
  }
  if (!currentPlayer) return '';
  
  var team = currentPlayer === 1 ? battleState.team1 : battleState.team2;
  var activeIndex = currentPlayer === 1 ? battleState.activeIndex1 : battleState.activeIndex2;
  var player = currentPlayer === 1 ? gameState.player1 : gameState.player2;
  var info = KINGDOMS[player.kingdom];
  
  var html = '<div class="modal-overlay">' +
    '<h2 class="modal-title">' + player.name + ' - Select a General</h2>' +
    '<div class="team-bar" style="border-color: ' + info.color + '44;">';
  
  for (var i = 0; i < team.length; i++) {
    var general = team[i];
    var isActive = i === activeIndex;
    var isKO = general.currentHp <= 0;
    var canSelect = !isKO && !isActive;
    var hpPercent = (general.currentHp / general.maxHp) * 100;
    
    var modalAvatarContent;
    if (general.portrait) {
      modalAvatarContent = '<div class="team-avatar" style="padding: 0; overflow: hidden; border-color: ' + (isKO ? '#444' : info.color) + ';">' +
        '<img src="' + general.portrait + '" style="width: 100%; height: 100%; object-fit: cover; opacity: ' + (isKO ? '0.4' : '1') + ';">' +
      '</div>';
    } else {
      modalAvatarContent = '<div class="team-avatar" style="background: ' + (isKO ? '#333' : 'linear-gradient(135deg, ' + info.color + '66, ' + info.color + '33)') + '; color: ' + (isKO ? '#666' : info.color) + '; border-color: ' + (isKO ? '#444' : info.color) + ';">' +
        general.nameZh.charAt(0) +
      '</div>';
    }
    
    html += '<div class="team-member ' + (isActive ? 'active' : '') + ' ' + (isKO ? 'ko' : '') + '" ' +
           'style="--kingdom-color: ' + info.color + '; --kingdom-color-dark: ' + info.color + '22; cursor: ' + (canSelect ? 'pointer' : 'default') + ';" ' +
           'onclick="' + (canSelect ? 'switchToGeneral(' + currentPlayer + ', ' + i + ')' : '') + '">' +
        modalAvatarContent +
        '<div class="team-info">' +
          '<div class="team-name" style="color: ' + (isKO ? '#666' : '#fff') + ';">' + general.name + '</div>' +
          '<div class="health-bar-track" style="height: 8px;">' +
            '<div class="health-bar-fill" style="width: ' + hpPercent + '%; background: ' + getHealthColor(hpPercent) + ';"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  
  html += '</div>';
  
  if (battleState.phase !== 'switch-required') {
    html += '<button class="btn btn-secondary" style="margin-top: 20px;" onclick="closeSwitchMenu()">Cancel</button>';
  }
  
  html += '</div>';
  return html;
}

function renderGameOverModal() {
  if (battleState.phase !== 'game-over' || !battleState.winner) return '';
  
  var winner = battleState.winner === 1 ? gameState.player1 : gameState.player2;
  var info = KINGDOMS[winner.kingdom];
  
  return '<div class="modal-overlay">' +
      '<div class="victory-symbol" style="color: ' + info.color + '; text-shadow: 0 0 40px ' + info.color + ';">' + info.nameZh + '</div>' +
      '<h1 class="victory-title">🏆 Victory!</h1>' +
      '<p class="victory-message">' + winner.name + ' conquers the battlefield!</p>' +
      '<button class="btn btn-primary" style="font-size: 1.2rem;" onclick="restartGame()">Play Again</button>' +
    '</div>';
}

// ==================== BATTLE ACTIONS ====================
function selectMove(moveIndex) {
  playSound('select');
  var isP1Turn = battleState.phase === 'player-turn';
  var currentGeneral = isP1Turn ? battleState.team1[battleState.activeIndex1] : battleState.team2[battleState.activeIndex2];
  var move = currentGeneral.moves[moveIndex];
  
  if (gameState.mode === 'vs-player') {
    if (isP1Turn) {
      battleState.pendingMove = { player: 1, move: move };
      addLog(gameState.player1.name + ' chose their action...');
      battleState.phase = 'player2-turn';
      render();
    } else {
      addLog(gameState.player2.name + ' chose their action...');
      executeTurn(battleState.pendingMove.move, move);
      battleState.pendingMove = null;
    }
  } else {
    var aiGeneral = battleState.team2[battleState.activeIndex2];
    var playerGeneral = battleState.team1[battleState.activeIndex1];
    var aiMove = selectAIMove(aiGeneral, playerGeneral);
    executeTurn(move, aiMove);
  }
}

function executeTurn(move1, move2) {
  battleState.phase = 'executing';
  render();

  var g1 = battleState.team1[battleState.activeIndex1];
  var g2 = battleState.team2[battleState.activeIndex2];

  resetTeamDefending(battleState.team1);
  resetTeamDefending(battleState.team2);

  var order = determineTurnOrder(g1, g2);
  var first = order[0];
  var second = order[1];
  var firstIsP1 = first.id === g1.id;
  var firstMove = firstIsP1 ? move1 : move2;
  var secondMove = firstIsP1 ? move2 : move1;

  addLog('--- Turn ' + battleState.turnCount + ' ---');

  setTimeout(function() {
    var attackerId = firstIsP1 ? 'portrait1' : 'portrait2';
    var defenderId = firstIsP1 ? 'portrait2' : 'portrait1';
    
    applyHitEffect(attackerId, 'attacking');
    playSound('attack');
    
    setTimeout(function() {
      var firstResult = executeMove(first, firstIsP1 ? g2 : g1, firstMove, defenderId);
      render();

      if (firstResult.ko) {
        setTimeout(function() { handleKO(firstIsP1 ? 2 : 1); }, 500);
        return;
      }

      setTimeout(function() {
        var attackerId2 = firstIsP1 ? 'portrait2' : 'portrait1';
        var defenderId2 = firstIsP1 ? 'portrait1' : 'portrait2';
        
        applyHitEffect(attackerId2, 'attacking');
        playSound('attack');
        
        setTimeout(function() {
          var secondResult = executeMove(second, firstIsP1 ? g1 : g2, secondMove, defenderId2);
          render();

          if (secondResult.ko) {
            setTimeout(function() { handleKO(firstIsP1 ? 1 : 2); }, 500);
            return;
          }

          battleState.turnCount++;
          battleState.phase = 'player-turn';
          render();
        }, 200);
      }, 800);
    }, 200);
  }, 300);
}

function executeMove(attacker, defender, move, defenderElementId) {
  if (move.type === 'defend') {
    attacker.isDefending = true;
    playSound('defend');
    addLog('🛡️ ' + attacker.name + ' takes a defensive stance!');
    return { ko: false };
  }

  var result = calculateDamage(attacker, defender, move);

  if (result.missed) {
    playSound('miss');
    addLog('❌ ' + attacker.name + ' used ' + move.name + ' but missed!');
    
    setTimeout(function() {
      var el = document.getElementById(defenderElementId);
      if (el) {
        applyHitEffect(defenderElementId, 'miss');
        showDamageNumber(el, 0, 'miss');
      }
    }, 100);
    
    return { ko: false };
  }

  applyDamage(defender, result.damage);
  
  if (result.isCritical) {
    playSound('critical');
    showScreenFlash('critical');
  } else {
    playSound('hit');
  }
  
  var critText = result.isCritical ? ' Critical hit!' : '';
  var koText = isKnockedOut(defender) ? ' ' + defender.name + ' is knocked out!' : '';
  addLog('⚔️ ' + attacker.name + ' used ' + move.name + '! Dealt ' + result.damage + ' damage.' + critText + koText);
  
  setTimeout(function() {
    var el = document.getElementById(defenderElementId);
    if (el) {
      applyHitEffect(defenderElementId, result.isCritical ? 'critical' : 'hit');
      showDamageNumber(el, result.damage, result.isCritical ? 'critical' : 'normal');
    }
  }, 100);

  if (isKnockedOut(defender)) {
    playSound('ko');
  }

  return { ko: isKnockedOut(defender) };
}

function handleKO(koedPlayer) {
  var team = koedPlayer === 1 ? battleState.team1 : battleState.team2;
  var player = koedPlayer === 1 ? gameState.player1 : gameState.player2;

  if (isTeamDefeated(team)) {
    battleState.winner = koedPlayer === 1 ? 2 : 1;
    battleState.phase = 'game-over';
    var winnerPlayer = battleState.winner === 1 ? gameState.player1 : gameState.player2;
    addLog('🏆 ' + winnerPlayer.name + ' wins the battle!');
    playSound('victory');
    render();
    return;
  }

  if (player.isAI) {
    var activeIndex = koedPlayer === 1 ? battleState.activeIndex1 : battleState.activeIndex2;
    var newIndex = selectAISwitchTarget(team, activeIndex);
    if (koedPlayer === 1) {
      battleState.activeIndex1 = newIndex;
    } else {
      battleState.activeIndex2 = newIndex;
    }
    addLog('🔄 ' + player.name + ' sends out ' + team[newIndex].name + '!');
    battleState.turnCount++;
    battleState.phase = 'player-turn';
    render();
  } else {
    battleState.switchingPlayer = koedPlayer;
    battleState.phase = 'switch-required';
    render();
  }
}

function openSwitchMenu() {
  playSound('select');
  var isP1Turn = battleState.phase === 'player-turn';
  battleState.switchingPlayer = isP1Turn ? 1 : 2;
  render();
}

function closeSwitchMenu() {
  playSound('select');
  battleState.switchingPlayer = null;
  render();
}

function switchToGeneral(player, index) {
  playSound('select');
  var team = player === 1 ? battleState.team1 : battleState.team2;
  var playerObj = player === 1 ? gameState.player1 : gameState.player2;
  
  if (player === 1) {
    battleState.activeIndex1 = index;
  } else {
    battleState.activeIndex2 = index;
  }
  
  addLog('🔄 ' + playerObj.name + ' switches to ' + team[index].name + '!');
  battleState.switchingPlayer = null;

  if (battleState.phase === 'switch-required') {
    battleState.turnCount++;
    battleState.phase = 'player-turn';
  } else if (gameState.mode === 'vs-player') {
    if (battleState.phase === 'player-turn') {
      var defendMove = null;
      for (var i = 0; i < team[index].moves.length; i++) {
        if (team[index].moves[i].type === 'defend') {
          defendMove = team[index].moves[i];
          break;
        }
      }
      if (!defendMove) defendMove = team[index].moves[0];
      battleState.pendingMove = { player: 1, move: defendMove };
      battleState.phase = 'player2-turn';
    } else if (battleState.phase === 'player2-turn' && battleState.pendingMove) {
      var defendMove2 = null;
      for (var j = 0; j < team[index].moves.length; j++) {
        if (team[index].moves[j].type === 'defend') {
          defendMove2 = team[index].moves[j];
          break;
        }
      }
      if (!defendMove2) defendMove2 = team[index].moves[0];
      executeTurn(battleState.pendingMove.move, defendMove2);
      battleState.pendingMove = null;
      return;
    }
  } else {
    var aiGeneral = battleState.team2[battleState.activeIndex2];
    var playerGeneral = battleState.team1[battleState.activeIndex1];
    var aiMove = selectAIMove(aiGeneral, playerGeneral);
    var defendMove3 = null;
    for (var k = 0; k < playerGeneral.moves.length; k++) {
      if (playerGeneral.moves[k].type === 'defend') {
        defendMove3 = playerGeneral.moves[k];
        break;
      }
    }
    if (!defendMove3) defendMove3 = playerGeneral.moves[0];
    executeTurn(defendMove3, aiMove);
    return;
  }

  render();
}

function addLog(message) {
  battleState.log.push(message);
  setTimeout(function() {
    var logEl = document.getElementById('battle-log');
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
  }, 50);
}

function restartGame() {
  playSound('select');
  gameState = {
    screen: 'title',
    mode: null,
    player1: { name: 'Player 1', kingdom: null, team: [], isAI: false },
    player2: { name: 'Player 2', kingdom: null, team: [], isAI: false },
    battle: null
  };
  battleState = null;
  render();
}

// Start the game
render();
