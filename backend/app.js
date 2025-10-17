const express = require('express');
const cors = require('cors');
require('dotenv').config();

// 暂时注释数据库相关导入，确保服务能快速启动
// const { sequelize, testConnection } = require('./db/config');
// const User = require('./db/models/User');
// const Claim = require('./db/models/Claim');

// 导入服务
const authService = require('./services/authService');

// 导入路由
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3002;

// 中间件配置
app.use(cors({
  origin: '*', // 在生产环境中应该设置具体的前端域名
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务
app.use('/uploads', express.static('uploads'));

// 健康检查路由
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: '灵犀医保后端服务运行正常'
  });
});

// 注册路由
app.use(routes);

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    code: 500,
    msg: '服务器内部错误',
    data: null
  });
});

// 启动服务器
async function startServer() {
  try {
    // 跳过数据库连接检查，直接启动HTTP服务器
    console.log('跳过数据库连接检查，直接启动服务...');

    // 启动HTTP服务器
    app.listen(PORT, () => {
      console.log(`灵犀医保后端服务启动成功，监听端口：${PORT}`);
      console.log(`健康检查地址：http://localhost:${PORT}/health`);
      console.log(`API文档地址：http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('启动服务器失败:', error);
    process.exit(1);
  }
}

// 启动服务器
startServer();