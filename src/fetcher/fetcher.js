const { extractLotteryNumbers } = require("./utils");

const fetchDraw = async (game, drawNumb, count, hasBonus) => {
  try {
    const drawCode = String(drawNumb).padStart(5, "0");
    const response = await fetch(`https://vietlott.vn/vi/${game}/DrawPop?drawCode=${drawCode}`, {
      headers: { "x-requested-with": "XMLHttpRequest" },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${game} draw ${drawCode}`);
    return extractLotteryNumbers(await response.text(), count, hasBonus);
  } catch (error) {
    console.error("Error fetching Vietlott data:", error);
    return null;
  }
};

const fetchVietlottData45 = (drawNumb) => fetchDraw("Mega645", drawNumb, 6, false);
const fetchVietlottData55 = (drawNumb) => fetchDraw("Power655", drawNumb, 6, true);
const fetchVietlottData35 = (drawNumb) => fetchDraw("Lotto535", drawNumb, 5, true);

module.exports = { fetchVietlottData45, fetchVietlottData55, fetchVietlottData35 };
