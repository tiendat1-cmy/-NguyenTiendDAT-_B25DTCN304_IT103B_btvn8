const players = [
  "Messi - Forward - 25 - 15 - 30",
  "Ronaldo - Forward - 28 - 12 - 38",
  "Neymar - Forward - 20 - 18 - 36",
  "De Bruyne - Midfielder - 8 - 25 - 35",
  "Van Dijk - Defender - 5 - 3 - 33"
];

function reportByPosition(players) {

  const parsed = players.map(player => {
    const [name, position, goals, assists, matches] = player.split(" - ");
    return {
      name,
      position,
      goals: parseInt(goals),
      assists: parseInt(assists),
      matches: parseInt(matches)
    };
  });

  const grouped = parsed.reduce((acc, player) => {
    const pos = player.position;

    if (!acc[pos]) {
      acc[pos] = { count: 0, totalGoals: 0, totalAssists: 0, totalMatches: 0 };
    }

    acc[pos].count        += 1;
    acc[pos].totalGoals   += player.goals;
    acc[pos].totalAssists += player.assists;
    acc[pos].totalMatches += player.matches;

    return acc;
  }, {});


  const positionOrder = ["Forward", "Midfielder", "Defender", "Goalkeeper"];

  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");

  positionOrder
    .filter(pos => grouped[pos]) 
    .forEach(pos => {
      const { count, totalGoals, totalAssists, totalMatches } = grouped[pos];
      const avgPerformance = ((totalGoals + totalAssists) / totalMatches).toFixed(2);

      console.log(`${pos}:`);
      console.log(`- Số cầu thủ: ${count}`);
      console.log(`- Tổng bàn thắng: ${totalGoals}`);
      console.log(`- Tổng kiến tạo: ${totalAssists}`);
      console.log(`- Tổng số trận: ${totalMatches}`);
      console.log(`- Trung bình hiệu suất/trận: ${avgPerformance}`);
      console.log("");
    });
  const totalAllGoals = parsed.reduce((sum, p) => sum + p.goals, 0);

  console.log("------------------------");
  console.log(`Tổng bàn thắng toàn đội : ${totalAllGoals}`);
}

reportByPosition(players);