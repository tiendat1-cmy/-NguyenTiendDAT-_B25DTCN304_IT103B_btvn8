let players = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson"
];
function getLongUpperNames(players) {
  return players
    .filter(function(name) {
      return name.length > 6;
    })
    .map(function(name) {
      return name.toUpperCase();
    });
}
let result = getLongUpperNames(players);
console.log(result);