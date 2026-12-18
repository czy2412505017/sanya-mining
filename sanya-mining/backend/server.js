const app = require('./app');
const db = require('./models/db');

const PORT = process.env.PORT || 3001;

// 初始化数据库（建表）
db.initDB();

app.listen(PORT, () => {
  console.log(`🚀 后端服务已启动：http://localhost:${PORT}`);
  console.log(`📚 API 文档基址：http://localhost:${PORT}/api`);
});
