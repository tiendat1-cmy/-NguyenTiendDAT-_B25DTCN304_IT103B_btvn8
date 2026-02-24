const readline = require("readline");

const squad = [
  ["Nguyen Van A", 10, "FW"],
  ["Tran Van B", 5, "MF"],
  ["Le Van C", 2, "DF"],
  ["Pham Van D", 12, "FW"],
  ["Hoang Van E", 0, "GK"],
  ["Dang Van F", 7, "MF"]
];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const ask = (question) =>
  new Promise((resolve) => rl.question(question, resolve));


function viewPlayers() {
  console.log("\n=> DANH SÁCH ĐỘI BÓNG:");
  squad.forEach(([name, goals, position]) => {
    console.log(`- ${name} (${position}): ${goals} bàn thắng`);
  });
}


async function searchPlayer() {
  const name = await ask("Nhập tên cầu thủ cần tìm: ");
  const player = squad.find(
    ([playerName]) => playerName.toLowerCase() === name.trim().toLowerCase()
  );

  if (player) {
    const [playerName, goals, position] = player;
    console.log(`\n=> KẾT QUẢ TÌM KIẾM:`);
    console.log(`- Tên     : ${playerName}`);
    console.log(`- Vị trí  : ${position}`);
    console.log(`- Bàn thắng: ${goals}`);
  } else {
    console.log(`=> Không tìm thấy cầu thủ "${name.trim()}"!`);
  }
}


async function filterByPosition() {
  const position = await ask("Nhập vị trí muốn lọc (FW/MF/DF/GK): ");
  const result = squad.filter(
    ([, , pos]) => pos.toUpperCase() === position.trim().toUpperCase()
  );

  console.log(`\n=> KẾT QUẢ LỌC:`);
  if (result.length === 0) {
    console.log("Không có cầu thủ nào ở vị trí này.");
  } else {
    result.forEach(([name, goals]) => {
      console.log(`- ${name} (${goals} bàn)`);
    });
  }
}


function totalGoals() {
  const total = squad.reduce((sum, [, goals]) => sum + goals, 0);
  console.log(`\n=> Tổng số bàn thắng toàn đội: ${total} bàn`);
}


function checkPerformance() {
  const hasNoGoal = squad.some(([, goals]) => goals === 0);
  const allScored = squad.every(([, goals]) => goals > 0);

  console.log(`\n=> KIỂM TRA HIỆU SUẤT:`);
  console.log(
    hasNoGoal
      ? "- Có cầu thủ chưa ghi bàn."
      : "- Không có cầu thủ nào đứng ngoài bảng ghi bàn."
  );
  console.log(
    allScored
      ? "- Tất cả cầu thủ đều đã ghi bàn."
      : "- Chưa phải tất cả cầu thủ đều đã ghi bàn."
  );
}


function showMenu() {
  console.log(`
--- QUẢN LÝ ĐỘI BÓNG ---
1. Xem danh sách
2. Tìm kiếm (Find)
3. Lọc vị trí (Filter)
4. Tổng bàn thắng (Reduce)
5. Kiểm tra hiệu suất (Some/Every)
0. Thoát`);
}

async function main() {
  let running = true;

  while (running) {
    showMenu();
    const choice = await ask("\nBạn chọn: ");

    switch (choice.trim()) {
      case "1":
        viewPlayers();
        break;
      case "2":
        await searchPlayer();
        break;
      case "3":
        await filterByPosition();
        break;
      case "4":
        totalGoals();
        break;
      case "5":
        checkPerformance();
        break;
      case "0":
        console.log("=> Hẹn gặp lại!");
        running = false;
        break;
      default:
        console.log("=> Lựa chọn không hợp lệ, vui lòng thử lại!");
    }
  }

  rl.close();
}

main();