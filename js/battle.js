// Battle Logic

function calculateDamage(attacker, defender, move) {
  if (move.type === 'defend') {
    return { damage: 0, isCritical: false, missed: false };
  }

  const accuracy = move.accuracy || 100;
  const hitRoll = Math.random() * 100;
  if (hitRoll > accuracy) {
    return { damage: 0, isCritical: false, missed: true };
  }

  const baseDamage = move.damage;
  const attackMultiplier = attacker.attack / 100;
  
  let defenseValue = defender.defense;
  if (defender.isDefending) {
    defenseValue *= 1.5;
  }
  const defenseMultiplier = 100 / (100 + defenseValue);

  const critRoll = Math.random();
  const isCritical = critRoll > 0.9;
  const critMultiplier = isCritical ? 1.5 : 1;

  const randomFactor = 0.85 + Math.random() * 0.3;

  const finalDamage = Math.floor(
    baseDamage * attackMultiplier * defenseMultiplier * critMultiplier * randomFactor
  );

  return {
    damage: Math.max(1, finalDamage),
    isCritical: isCritical,
    missed: false
  };
}

function determineTurnOrder(general1, general2) {
  if (general1.speed === general2.speed) {
    return Math.random() > 0.5 ? [general1, general2] : [general2, general1];
  }
  return general1.speed > general2.speed ? [general1, general2] : [general2, general1];
}

function applyDamage(general, damage) {
  general.currentHp = Math.max(0, general.currentHp - damage);
}

function isKnockedOut(general) {
  return general.currentHp <= 0;
}

function isTeamDefeated(team) {
  return team.every(g => isKnockedOut(g));
}

function getNextAvailableGeneral(team, currentIndex) {
  for (let i = 0; i < team.length; i++) {
    const index = (currentIndex + 1 + i) % team.length;
    if (!isKnockedOut(team[index])) {
      return index;
    }
  }
  return -1;
}

function setDefending(general, isDefending) {
  general.isDefending = isDefending;
}

function resetTeamDefending(team) {
  team.forEach(g => g.isDefending = false);
}
