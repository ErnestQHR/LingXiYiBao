const jwtUtil = require('../utils/jwt');

class AuthController {
  // 用户登录（模拟）
  async login(req, res) {
    try {
      const { account, password, userType } = req.body;

      if (!account || !password || userType === undefined) {
        return res.status(400).json({
          code: 400,
          msg: '缺少必要参数',
          data: null
        });
      }

      // 模拟验证（简化版）
      const validCredentials = {
        0: { 'student1': '123456', 'student2': '123456' },
        1: { 'admin1': 'admin123', '12345': 'admin123' } // 添加默认登录账号
      };

      if (!validCredentials[userType] || validCredentials[userType][account] !== password) {
        return res.status(401).json({
          code: 401,
          msg: '账号或密码错误',
          data: null
        });
      }

      // 生成JWT令牌
      const token = jwtUtil.generateToken(userType === 0 ? 1 : 3, userType, '北京大学');
      
      // 返回模拟的登录结果
      return res.json({
        code: 200,
        msg: '登录成功',
        data: {
          token,
          userInfo: {
            id: userType === 0 ? 1 : 3,
            name: userType === 0 ? '张*' : '管理员',
            userType,
            campus: '北京大学'
          }
        }
      });
    } catch (error) {
      return res.status(401).json({
        code: 401,
        msg: error.message,
        data: null
      });
    }
  }

  // 获取测试账号信息
  async getTestAccounts(req, res) {
    try {
      const testAccounts = [
        {
          account: 'student1',
          password: '123456',
          userType: 0,
          desc: '学生账号1'
        },
        {
          account: 'student2',
          password: '123456',
          userType: 0,
          desc: '学生账号2'
        },
        {
          account: 'admin1',
          password: 'admin123',
          userType: 1,
          desc: '管理员账号'
        }
      ];

      return res.json({
        code: 200,
        msg: '获取测试账号成功',
        data: testAccounts
      });
    } catch (error) {
      return res.status(500).json({
        code: 500,
        msg: error.message,
        data: null
      });
    }
  }
}

module.exports = new AuthController();