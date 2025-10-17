const { DataTypes } = require('sequelize');
const { sequelize } = require('../config');

const Claim = sequelize.define('Claim', {
  id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true
  },
  claimId: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    field: 'claim_id',
    comment: '报销单号'
  },
  userId: {
    type: DataTypes.BIGINT,
    allowNull: false,
    field: 'user_id',
    comment: '用户ID'
  },
  hospital: {
    type: DataTypes.STRING(200),
    allowNull: true,
    comment: '医院名称'
  },
  visitDate: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'visit_date',
    comment: '就诊日期'
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
    field: 'total_amount',
    comment: '总金额'
  },
  items: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: '报销项目（JSON格式）'
  },
  status: {
    type: DataTypes.TINYINT,
    allowNull: false,
    defaultValue: 0,
    comment: '状态：0=待审核，1=审核通过，2=审核拒绝'
  },
  createTime: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'create_time'
  },
  updateTime: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'update_time'
  }
}, {
  tableName: 'sys_claim',
  timestamps: false,
  charset: 'utf8mb4',
  collate: 'utf8mb4_unicode_ci'
});

module.exports = Claim;