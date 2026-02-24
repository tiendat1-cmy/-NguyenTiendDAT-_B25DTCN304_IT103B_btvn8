
let players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper"
];

function filterPlayersByPosition(position, players) {
    return players.filter(function (player) {
        return player.endsWith(position);
    });
}


let midfielders = filterPlayersByPosition("Midfielder", players);
let forwards = filterPlayersByPosition("Forward", players);
let defenders = filterPlayersByPosition("Defender", players);

console.log("Midfielders:", midfielders);
console.log("Forwards:", forwards);
console.log("Defenders:", defenders);


console.log("Mảng gốc:", players);