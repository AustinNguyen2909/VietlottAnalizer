const { Pool } = require("pg");
const config = require("../config/config");

if (!config.supabase.connectionString) {
  throw new Error(
    "Missing Supabase database credentials. Set SUPABASE_DB_URL or SUPABASE_DB_HOST/USER/PASSWORD in .env.",
  );
}

// The application reads and writes directly to Supabase. The local database
// configuration remains available to scripts/migrateToSupabase.js as the
// migration source, but is no longer used by the running application.
const pool = new Pool({
  connectionString: config.supabase.connectionString,
  ssl: config.supabase.ssl,
  max: 5,
});

const insertVietlottResult45 = async (drawDate, drawNumb, numbers) => {
  const query = `INSERT INTO vietlott_results_45 (draw_date, draw_numb, number1, number2, number3, number4, number5, number6) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`;
  try {
    await pool.query(query, [
      drawDate,
      drawNumb,
      numbers[0],
      numbers[1],
      numbers[2],
      numbers[3],
      numbers[4],
      numbers[5],
    ]);
    console.log("[Vietlott 45] Data inserted successfully");
  } catch (err) {
    console.error("[Vietlott 45] Error inserting result:", err);
    throw err;
  }
};

const insertVietlottResult55 = async (drawDate, drawNumb, numbers, special) => {
  const query = `INSERT INTO vietlott_results_55 (draw_date, draw_numb, number1, number2, number3, number4, number5, number6, numberextra) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`;
  try {
    await pool.query(query, [
      drawDate,
      drawNumb,
      numbers[0],
      numbers[1],
      numbers[2],
      numbers[3],
      numbers[4],
      numbers[5],
      special,
    ]);
    console.log("[Vietlott 55] Data inserted successfully");
  } catch (err) {
    console.error("[Vietlott 55] Error inserting result:", err);
    throw err;
  }
};

const insertVietlottResult35 = async (drawDate, drawNumb, numbers, special) => {
  const query = `INSERT INTO vietlott_results_35 (draw_date, draw_numb, number1, number2, number3, number4, number5, numberextra) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`;
  try {
    await pool.query(query, [
      drawDate,
      drawNumb,
      numbers[0],
      numbers[1],
      numbers[2],
      numbers[3],
      numbers[4],
      special,
    ]);
    console.log("[Vietlott 35] Data inserted successfully");
  } catch (err) {
    console.error("[Vietlott 35] Error inserting result:", err);
    throw err;
  }
};

const fetchAllVietlottResult45 = async () => {
  try {
    const result = await pool.query(
      "SELECT number1, number2, number3, number4, number5, number6 FROM vietlott_results_45 ORDER BY draw_numb",
    );
    return result.rows.map((row) => Object.values(row));
  } catch (err) {
    console.error("[Vietlott 45] Error fetching results:", err);
    return [];
  }
};

const fetchAllVietlottResult55 = async () => {
  try {
    const result = await pool.query(
      "SELECT number1, number2, number3, number4, number5, number6 FROM vietlott_results_55 ORDER BY draw_numb",
    );
    return result.rows.map((row) => Object.values(row));
  } catch (err) {
    console.error("Error fetching 55 results:", err);
    return [];
  }
};

const fetchAllVietlottResult35 = async () => {
  try {
    const result = await pool.query(
      "SELECT number1, number2, number3, number4, number5 FROM vietlott_results_35 ORDER BY draw_numb",
    );
    return result.rows.map((row) => Object.values(row));
  } catch (err) {
    console.error("Error fetching 35 results:", err);
    return [];
  }
};

const fetchVietlottResultNumb = async (numb = 0, is55 = false) => {
  const table = is55 ? "vietlott_results_55" : "vietlott_results_45";
  try {
    const result = await pool.query(
      `SELECT number1, number2, number3, number4, number5, number6 FROM ${table} WHERE draw_numb = $1;`,
      [numb],
    );
    const findDraw = result.rows?.length ? Object.values(result.rows[0]) : []; // [{ number1: 1, ..., number6: 45 }, ...]
    return findDraw;
  } catch (err) {
    console.error("Error fetch data:", err);
    return [];
  }
};

const fetchVietlottResultsInRange = async (minNumb, maxNumb, is55 = false) => {
  const table = is55 ? "vietlott_results_55" : "vietlott_results_45";
  try {
    const result = await pool.query(
      `SELECT draw_numb, number1, number2, number3, number4, number5, number6 FROM ${table} WHERE draw_numb >= $1 AND draw_numb <= $2`,
      [minNumb, maxNumb],
    );
    const map = {};
    result.rows.forEach((row) => {
      const { draw_numb, ...rest } = row;
      map[draw_numb] = Object.values(rest);
    });
    return map;
  } catch (err) {
    console.error("Error fetch data:", err);
    return {};
  }
};

const fetchHighestVietlottNumb = async (is55 = false) => {
  const table = is55 ? "vietlott_results_55" : "vietlott_results_45";
  try {
    const result = await pool.query(
      `SELECT draw_numb FROM ${table} ORDER BY draw_numb DESC LIMIT 1;`,
    );
    const findDraw = result.rows?.length ? result.rows[0]?.draw_numb : 9999; // [{ draw_numb: 1}]
    return findDraw;
  } catch (err) {
    console.error("Error fetch data:", err);
    return [];
  }
};

const fetchHighestVietlottNumb35 = async () => {
  const table = "vietlott_results_35";
  try {
    const result = await pool.query(
      `SELECT draw_numb FROM ${table} ORDER BY draw_numb DESC LIMIT 1;`,
    );
    const findDraw = result.rows?.length ? result.rows[0]?.draw_numb : 9999; // [{ draw_numb: 1}]
    return findDraw;
  } catch (err) {
    console.error("Error fetch data:", err);
    return [];
  }
};

// Aggregations run in Postgres so only the small result map crosses the wire,
// never the whole draw history.
const TABLES = {
  45: { table: "vietlott_results_45", cols: "number1, number2, number3, number4, number5, number6", max: 45 },
  55: { table: "vietlott_results_55", cols: "number1, number2, number3, number4, number5, number6", max: 55 },
  35: { table: "vietlott_results_35", cols: "number1, number2, number3, number4, number5", max: 35 },
};

const tableFor = (type) => {
  const t = TABLES[type];
  if (!t) throw new Error(`Unknown Vietlott type: ${type}`);
  return t;
};

// keyExpr is an internal SQL expression over one draw row, never user input.
const countBy = async (type, keyExpr) => {
  const { table } = tableFor(type);
  const result = await pool.query(
    `SELECT k, count(*)::int AS c FROM (SELECT ${keyExpr} AS k FROM ${table}) q GROUP BY k`,
  );
  return Object.fromEntries(result.rows.map((r) => [r.k, r.c]));
};

// Same shape as getNumberFrequencies: { [number]: count }
const fetchNumberFrequencies = (type) => countBy(type, `unnest(ARRAY[${tableFor(type).cols}])`);

// Same as getSingleNumberFrequencies: position is the 0-based stored column.
const fetchPositionFrequencies = (type, position) => countBy(type, `number${position + 1}`);

// Same as getTwoNumberFrequencies: { "a-b": count }
const fetchPairFrequencies = (type, position, position2) =>
  countBy(type, `concat(number${position + 1}, '-', number${position2 + 1})`);

// Same as getMostCommonGapPatterns: gaps between the sorted numbers of each draw.
const fetchGapPatterns = async (type) => {
  const { cols } = tableFor(type);
  const [gapPatternMap, gapPatternValueMap] = await Promise.all([
    countBy(
      type,
      `(SELECT string_agg(d::text, ',' ORDER BY x) FROM (SELECT x, x - lag(x) OVER (ORDER BY x) AS d FROM unnest(ARRAY[${cols}]) x) s WHERE d IS NOT NULL)`,
    ),
    // sum of the gaps == max - min
    countBy(type, `greatest(${cols}) - least(${cols})`),
  ]);
  return { gapPatternMap, gapPatternValueMap };
};

// { [number]: { frequency, hasNot } } for 1..max, the input calculateLikelihood expects.
// hasNot = draws since the number last appeared (+1, matching getNumberAppearance).
const fetchFrequencyAndAppearance = async (type) => {
  const { table, cols, max } = tableFor(type);
  const result = await pool.query(
    `WITH r AS (SELECT row_number() OVER (ORDER BY draw_numb) AS rn, ARRAY[${cols}] AS nums FROM ${table})
     SELECT s.n, count(r.rn)::int AS frequency,
            ((SELECT count(*) FROM r) - COALESCE(max(r.rn) - 1, 0))::int AS has_not
     FROM generate_series(1, $1) s(n) LEFT JOIN r ON s.n = ANY(r.nums)
     GROUP BY s.n ORDER BY s.n`,
    [max],
  );
  return Object.fromEntries(
    result.rows.map((r) => [r.n, { frequency: r.frequency, hasNot: r.has_not }]),
  );
};

// Order-independent "has this exact combination ever been drawn?" without loading history.
const hasDrawnCombination = async (type, numbers) => {
  const { table, cols } = tableFor(type);
  const size = cols.split(",").length;
  // Draws hold distinct numbers, so equal size + containment == same set.
  if (numbers.length !== size || new Set(numbers).size !== size) return false;
  const result = await pool.query(
    `SELECT EXISTS (SELECT 1 FROM ${table} WHERE ARRAY[${cols}]::int[] @> $1::int[]) AS drawn`,
    [numbers],
  );
  return result.rows[0].drawn;
};

module.exports = {
  fetchNumberFrequencies,
  fetchPositionFrequencies,
  fetchPairFrequencies,
  fetchGapPatterns,
  fetchFrequencyAndAppearance,
  hasDrawnCombination,
  insertVietlottResult45,
  fetchAllVietlottResult45,
  insertVietlottResult55,
  fetchAllVietlottResult55,
  fetchVietlottResultNumb,
  fetchHighestVietlottNumb,
  insertVietlottResult35,
  fetchAllVietlottResult35,
  fetchHighestVietlottNumb35,
  fetchVietlottResultsInRange,
};
