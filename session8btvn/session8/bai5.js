function reportTopPerformers(minPerformance, players) {
  const filtered = players
    .map(p => {
      const [name, , goals, assists] = p.split(' - ');
      const perf = Number(goals) + Number(assists);
      return { name, perf };
    })
    .filter(p => p.perf >= minPerformance);
  filtered.forEach(p => console.log(`${p.name}: ${p.perf}`));
  const total = filtered.reduce((s, p) => s + p.perf, 0);
  console.log(`Tổng hiệu suất: ${total}`);
  return total;
}
