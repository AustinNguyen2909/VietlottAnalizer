const cheerio = require("cheerio");

// Returns null when the draw has no result yet; throws when the markup is not recognised.
function extractLotteryNumbers(html, count, hasBonus) {
    const $ = cheerio.load(html);
    if ($(".lt-draw-updating").length) return null;

    const numbers = [];
    const bonuses = [];
    // Mega/Power use mg-ball, Lotto 5/35 uses ltd__ball; "--sp" marks the bonus ball.
    $(".mg-ball, .ltd__ball").each((_, el) => {
        const isBonus = $(el).is(".mg-ball--sp, .ltd__ball--sp");
        (isBonus ? bonuses : numbers).push(parseInt($(el).text(), 10));
    });
    const date = $.text().match(/(\d{2})\/(\d{2})\/(\d{4})/);

    if (!date || numbers.length !== count || bonuses.length !== (hasBonus ? 1 : 0) || [...numbers, ...bonuses].some(Number.isNaN)) {
        throw new Error("Unexpected Vietlott markup: the site may have changed");
    }

    return {
        numbers,
        bonus: bonuses[0] ?? null,
        drawDate: `${date[3]}/${date[2]}/${date[1]}`,
    };
}

module.exports = { extractLotteryNumbers };
