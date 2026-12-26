// Run with: node --test src/fetcher/utils.test.js
const test = require("node:test");
const assert = require("node:assert");
const { extractLotteryNumbers } = require("./utils");

const balls = (cls, nums) => nums.map((n) => `<span class="${cls}">${n}</span>`).join("");
const date = "<p>ngày 24/12/2026</p>";
const drawDate = "2026/12/24";

test("parses each game's markup", () => {
  assert.deepStrictEqual(
    extractLotteryNumbers(date + balls("mg-ball", ["08", "14", "17", "24", "27", "39"]), 6, false),
    { numbers: [8, 14, 17, 24, 27, 39], bonus: null, drawDate });
  assert.deepStrictEqual(
    extractLotteryNumbers(date + balls("mg-ball", ["04", "07", "14", "19", "21", "45"]) + balls("mg-ball mg-ball--sp", ["18"]), 6, true),
    { numbers: [4, 7, 14, 19, 21, 45], bonus: 18, drawDate });
  assert.deepStrictEqual(
    extractLotteryNumbers(date + balls("ltd__ball", ["01", "04", "05", "09", "20"]) + balls("ltd__ball ltd__ball--sp", ["09"]), 5, true),
    { numbers: [1, 4, 5, 9, 20], bonus: 9, drawDate });
});

test("returns null for a draw without results, throws on unknown markup", () => {
  assert.strictEqual(extractLotteryNumbers('<p class="lt-empty lt-draw-updating"></p>', 6, false), null);
  assert.throws(() => extractLotteryNumbers("<html></html>", 6, false));
  assert.throws(() => extractLotteryNumbers(date + balls("mg-ball", ["08"]), 6, false));
});
