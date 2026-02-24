
let players = [
  "Messi - Forward - 30",
  "Ronaldo - Forward - 28",
  "Neymar - Forward - 20",
  "De Bruyne - Midfielder - 10",
  "Kante - Midfielder - 5",
  "Van Dijk - Defender - 3",
  "Alisson - Goalkeeper - 0"
];

function getReversedNames(players) {
  let newArray = [];

  for (let i = players.length - 1; i >= 0; i--) {
    let name = players[i].split(" - ")[0]; // lấy phần tên
    newArray.push(name);
  }

  return newArray;
}

let reversedNames = getReversedNames(players);
console.log("Kết quả:", reversedNames);
console.log("Mảng gốc vẫn giữ nguyên:", players);