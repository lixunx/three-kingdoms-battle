// AI Logic

function selectAIMove(aiGeneral, playerGeneral) {
  const hpPercent = aiGeneral.currentHp / aiGeneral.maxHp;
  const moves = aiGeneral.moves;
  
  const defendMove = moves.find(m => m.type === 'defend');
  const attackMoves = moves.filter(m => m.type === 'attack');
  const specialMoves = moves.filter(m => m.type === 'special');

  // If low HP, higher chance to defend
  if (hpPercent < 0.25 && defendMove && Math.random() < 0.6) {
    return defendMove;
  }

  // Check if can KO player with any move
  const offensiveMoves = [...specialMoves, ...attackMoves];
  for (const move of offensiveMoves) {
    const result = calculateDamage(aiGeneral, playerGeneral, move);
    if (result.damage >= playerGeneral.currentHp) {
      return move;
    }
  }

  // Medium HP, sometimes defend
  if (hpPercent < 0.5 && defendMove && Math.random() < 0.3) {
    return defendMove;
  }

  // Weighted random selection of offensive moves
  if (offensiveMoves.length > 0) {
    const weights = offensiveMoves.map(m => {
      const accuracy = m.accuracy || 100;
      return m.damage * (accuracy / 100);
    });
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    
    for (let i = 0; i < offensiveMoves.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        return offensiveMoves[i];
      }
    }
    return offensiveMoves[0];
  }

  return moves[0];
}

function selectAISwitchTarget(team, currentIndex) {
  const availableIndices = [];
  
  for (let i = 0; i < team.length; i++) {
    if (i !== currentIndex && team[i].currentHp > 0) {
      availableIndices.push(i);
    }
  }

  if (availableIndices.length === 0) {
    return -1;
  }

  // Pick the best available general based on HP + stats
  const bestIndex = availableIndices.reduce((best, current) => {
    const currentGeneral = team[current];
    const bestGeneral = team[best];
    const currentScore = currentGeneral.currentHp + currentGeneral.attack + currentGeneral.speed;
    const bestScore = bestGeneral.currentHp + bestGeneral.attack + bestGeneral.speed;
    return currentScore > bestScore ? current : best;
  }, availableIndices[0]);

  return bestIndex;
}

function selectAIKingdomAndGenerals(unavailableKingdom) {
  const availableKingdoms = ['wei', 'shu', 'wu'].filter(k => k !== unavailableKingdom);
  const aiKingdom = availableKingdoms[Math.floor(Math.random() * availableKingdoms.length)];
  
  const aiGenerals = getGeneralsByKingdom(aiKingdom);
  const shuffled = [...aiGenerals].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 3).map(g => cloneGeneral(g));
  
  return { kingdom: aiKingdom, generals: selected };
}
