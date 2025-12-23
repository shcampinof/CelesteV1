require('dotenv').config();
const oracledb = require('oracledb');

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

let pool;

async function initOracle() {
  if (pool) return pool;

  pool = await oracledb.createPool({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING,
    poolMin: 1,
    poolMax: 5,
    poolIncrement: 1
  });

  console.log("Pool Oracle inicializado");
  return pool;
}

async function closeOracle() {
  if (pool) {
    await pool.close(0);
    console.log("Pool Oracle cerrado");
  }
}

async function executeQuery(sql, binds = [], options = {}) {
  const conn = await pool.getConnection();
  try {
    const result = await conn.execute(sql, binds, options);
    return result;
  } finally {
    await conn.close();
  }
}

module.exports = {
  initOracle,
  closeOracle,
  executeQuery
};
