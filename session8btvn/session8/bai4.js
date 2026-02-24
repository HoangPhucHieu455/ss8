function getReversedNames(players) {
  return players.map(p => p.split(' - ')[0]).reverse();
}
