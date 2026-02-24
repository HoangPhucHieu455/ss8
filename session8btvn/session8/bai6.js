function reportByPosition(players) {
  const minGoals = 0;
  const groups = players
    .map(p => {
      const [name, position, goals, assists, matches] = p.split(' - ');
      return { name, position, goals: Number(goals), assists: Number(assists), matches: Number(matches) };
    })
    .filter(p => p.goals >= minGoals)
    .reduce((acc, p) => {
      if (!acc[p.position]) acc[p.position] = { count: 0, totalGoals: 0, totalAssists: 0, totalMatches: 0 };
      acc[p.position].count += 1;
      acc[p.position].totalGoals += p.goals;
      acc[p.position].totalAssists += p.assists;
      acc[p.position].totalMatches += p.matches;
      return acc;
    }, {});
  console.log('BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ');
  Object.keys(groups).forEach(position => {
    const g = groups[position];
    const avg = g.totalMatches ? ((g.totalGoals + g.totalAssists) / g.totalMatches).toFixed(2) : '0.00';
    console.log('');
    console.log(`${position}:`);
    console.log('');
    console.log(`- Số cầu thủ: ${g.count}`);
    console.log('');
    console.log(`- Tổng bàn thắng: ${g.totalGoals}`);
    console.log('');
    console.log(`- Tổng kiến tạo: ${g.totalAssists}`);
    console.log('');
    console.log(`- Tổng số trận: ${g.totalMatches}`);
    console.log('');
    console.log(`- Trung bình hiệu suất/trận: ${avg}`);
    console.log('');
  });
  const totalGoals = Object.values(groups).reduce((s, g) => s + g.totalGoals, 0);
  console.log('------------------------');
  console.log(`Tổng bàn thắng toàn đội : ${totalGoals}`);
}
