const jwtUtil = require('../utils/jwt');

class ClaimController {
  // 创建报销单（模拟）
  async createClaim(req, res) {
    try {
      // 验证token
      const token = jwtUtil.getTokenFromHeader(req);
      const decoded = jwtUtil.verifyToken(token);
      const userId = decoded.userId;

      const { hospital, visitDate, totalAmount, items } = req.body;

      if (!hospital || !visitDate || !totalAmount) {
        return res.status(400).json({
          code: 400,
          msg: '缺少必要参数',
          data: null
        });
      }

      // 生成模拟的报销单号
      const claimId = `CLAIM${Date.now()}${Math.floor(Math.random() * 1000)}`;

      // 返回模拟结果
      return res.json({
        code: 200,
        msg: '报销单创建成功',
        data: {
          claimId: claimId
        }
      });
    } catch (error) {
      return res.status(400).json({
        code: 400,
        msg: error.message,
        data: null
      });
    }
  }

  // 获取用户的报销单列表（模拟）
  async getUserClaims(req, res) {
    try {
      // 验证token
      const token = jwtUtil.getTokenFromHeader(req);
      const decoded = jwtUtil.verifyToken(token);
      const userId = decoded.userId;

      // 生成模拟数据
      const mockClaims = [
        {
          id: 1,
          claimId: 'CLAIM20240515001',
          hospital: '北京协和医院',
          visitDate: '2024-05-15',
          totalAmount: 588.50,
          status: 1,
          statusText: this.getStatusText(1),
          createTime: '2024-05-15T10:30:00.000Z'
        },
        {
          id: 2,
          claimId: 'CLAIM20240510002',
          hospital: '北京大学第一医院',
          visitDate: '2024-05-10',
          totalAmount: 320.00,
          status: 0,
          statusText: this.getStatusText(0),
          createTime: '2024-05-10T14:20:00.000Z'
        },
        {
          id: 3,
          claimId: 'CLAIM20240428003',
          hospital: '北京同仁医院',
          visitDate: '2024-04-28',
          totalAmount: 890.75,
          status: 2,
          statusText: this.getStatusText(2),
          createTime: '2024-04-28T09:15:00.000Z'
        }
      ];

      return res.json({
        code: 200,
        msg: '获取报销单列表成功',
        data: mockClaims
      });
    } catch (error) {
      return res.status(400).json({
        code: 400,
        msg: error.message,
        data: null
      });
    }
  }

  // 获取报销单详情（模拟）
  async getClaimDetail(req, res) {
    try {
      const { claimId } = req.params;

      // 模拟报销单详情数据
      const mockDetail = {
        id: 1,
        claimId: claimId,
        hospital: '北京协和医院',
        visitDate: '2024-05-15',
        totalAmount: 588.50,
        items: [
          { name: '门诊检查费', amount: 288.50 },
          { name: '药品费', amount: 300.00 }
        ],
        status: 1,
        statusText: this.getStatusText(1),
        createTime: '2024-05-15T10:30:00.000Z',
        updateTime: '2024-05-16T14:20:00.000Z'
      };

      return res.json({
        code: 200,
        msg: '获取报销单详情成功',
        data: mockDetail
      });
    } catch (error) {
      return res.status(400).json({
        code: 400,
        msg: error.message,
        data: null
      });
    }
  }

  // 获取状态文本
  getStatusText(status) {
    const statusMap = {
      0: '待审核',
      1: '审核通过',
      2: '审核拒绝'
    };
    return statusMap[status] || '未知状态';
  }

  // 创建演示数据（模拟）
  async createDemoData(req, res) {
    try {
      // 模拟创建演示数据
      return res.json({
        code: 200,
        msg: '演示数据创建成功',
        data: null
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

module.exports = new ClaimController();