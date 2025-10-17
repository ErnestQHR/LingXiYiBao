const { DataTypes } = require('sequelize');
const { sequelize } = require('../config');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true
  },
  account: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
    comment: '学号/工号（唯一）'
  },
  password: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: '密码（BCrypt加密存储）'
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    comment: '用户姓名'
  },
  userType: {
    type: DataTypes.TINYINT,
    allowNull: false,
    defaultValue: 0,
    comment: '用户类型：0=学生，1=管理员'
  },
  campus: {
    type: DataTypes.STRING(100),
    allowNull: true,
    comment: '所属高校（管理员必填）'
  },
  status: {
    type: DataTypes.TINYINT,
    allowNull: false,
    defaultValue: 1,
    comment: '账号状态：0=禁用，1=正常'
  },
  createTime: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'create_time'
  }
}, {
  tableName: 'sys_user',
  timestamps: false,
  charset: 'utf8mb4',
  collate: 'utf8mb4_unicode_ci'
});

module.exports = User;