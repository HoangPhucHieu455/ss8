function filterPlayersByPosition(position, players) {
  return players.filter(p => p.split(' - ')[1] === position);
}
