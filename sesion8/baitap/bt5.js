const players = [
  "Messi - Argentina - 25 - 15",
  "Ronaldo - Portugal - 28 - 12",
  "Neymar - Brazil - 20 - 18",
  "De Bruyne - Belgium - 10 - 23",
  "Van Dijk - Netherlands - 5 - 3"
];

function reportTopPerformers(minPerformance, players) {
  const total = players
    .map(player => {
      const parts = player.split(" - ");
      const name = parts[0];
      const performance = parseInt(parts[2]) + parseInt(parts[3]);
      return { name, performance };
    })
    .filter(({ performance }) => performance >= minPerformance)
    .map(({ name, performance }) => `${name}: ${performance}`)
    .reduce((sum, report) => {
      console.log(report);
      return sum + parseInt(report.split(": ")[1]);
    }, 0);

  console.log(`Tổng hiệu suất: ${total}`);
  return total;
}