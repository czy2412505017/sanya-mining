const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../../database/cunzheng.sqlite');
const db = new Database(DB_PATH);

// 初始化表结构
function initDB() {
  // 用户表
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      xueshengXuehao TEXT,
      role TEXT DEFAULT 'student',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 存证记录表（按实验报告字段）
  db.exec(`
    CREATE TABLE IF NOT EXISTS theses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      xueshengXuehao TEXT NOT NULL,
      author TEXT NOT NULL,
      shangchuanzhe TEXT NOT NULL,
      pici TEXT NOT NULL,
      mingcheng TEXT NOT NULL,
      dangqianBanbenId INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 论文版本表
  db.exec(`
    CREATE TABLE IF NOT EXISTS versions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      taskId INTEGER NOT NULL,
      versionNumber INTEGER NOT NULL,
      filename TEXT,
      hash TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 任务表
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'pending',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 跨境合规文本采集表（项目核心）
  db.exec(`
    CREATE TABLE IF NOT EXISTS compliance_texts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT,
      title TEXT,
      content TEXT,
      country TEXT,
      category TEXT,
      crawlTime DATETIME DEFAULT CURRENT_TIMESTAMP,
      url TEXT
    )
  `);

  console.log('✅ 数据库初始化完成:', DB_PATH);
}

module.exports = db;
module.exports.initDB = initDB;
