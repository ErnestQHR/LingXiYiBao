const bcrypt = require('bcrypt');
const User = require('../db/models/User');
const jwtUtil = require('../utils/jwt');

class AuthService {
  // 用户登录
  async login(account, password, userType) {
    // 1. 查询用户
    const user = await User.findOne({
      where: {
        account,
        userType
      }
    });

    if (!user) {
      throw new Error('账号不存在');
    }

    // 2. 校验账号状态
    if (user.status === 0) {
      throw new Error('账号已被禁用');
    }

    // 3. 校验密码
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new Error('密码错误');
    }

    // 4. 生成JWT令牌
    const token = jwtUtil.generateToken(user.id, user.userType, user.campus);

    // 5. 返回登录结果
    return {
      token,
      userInfo: {
        id: user.id,
        name: this.maskName(user.name),
        userType: user.userType,
        campus: user.campus
      }
    };
  }

  // 生成密码哈希
  async hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }

  // 姓名脱敏
  maskName(name) {
    if (!name || name.length <= 2) return name;
    const first = name.charAt(0);
    const last = name.charAt(name.length - 1);
    const middle = '*'.repeat(name.length - 2);
    return first + middle + last;
  }

  // 创建测试用户
  async createTestUsers() {
    try {
      // 检查是否已有用户
      const count = await User.count();
      if (count > 0) {
        console.log('测试用户已存在');
        return;
      }

      // 创建测试用户
      const users = [
        {
          account: 'student1',
          password: await this.hashPassword('123456'),
          name: '张三',
          userType: 0,
          status: 1
        },
        {
          account: 'student2',
          password: await this.hashPassword('123456'),
          name: '李四',
          userType: 0,
          status: 1
        },
        {
          account: 'admin1',
          password: await this.hashPassword('admin123'),
          name: '管理员',
          userType: 1,
          campus: '北京大学',
          status: 1
        }
      ];

      await User.bulkCreate(users);
      console.log('测试用户创建成功');
    } catch (error) {
      console.error('创建测试用户失败:', error);
    }
  }
}

module.exports = new AuthService();