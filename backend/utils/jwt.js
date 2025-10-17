const jwt = require('jsonwebtoken');
require('dotenv').config();

const jwtUtil = {
  // 生成token
  generateToken(userId, userType, campus = null) {
    const payload = {
      userId,
      userType,
      campus
    };
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN
    });
  },

  // 验证token
  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('无效的token');
    }
  },

  // 从请求头获取token
  getTokenFromHeader(req) {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new Error('未提供认证信息');
    }
    const [bearer, token] = authHeader.split(' ');
    if (bearer !== 'Bearer' || !token) {
      throw new Error('认证格式错误');
    }
    return token;
  }
};

module.exports = jwtUtil;