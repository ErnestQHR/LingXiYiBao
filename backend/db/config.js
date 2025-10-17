// 数据库配置 - 模拟模式
console.log('使用模拟数据库配置，跳过实际数据库连接');

// 模拟sequelize对象，提供必要的方法以避免错误
const mockSequelize = {
  // 模拟define方法，返回一个基本对象
  define: (modelName, attributes, options) => {
    console.log(`模拟定义模型: ${modelName}`);
    // 返回一个基本的模型对象，包含必要的静态方法
    return {
      modelName,
      attributes,
      options,
      // 模拟常用的模型方法
      create: async (data) => {
        console.log(`模拟创建${modelName}记录:`, data);
        return { id: Date.now(), ...data };
      },
      findAll: async (options) => {
        console.log(`模拟查询${modelName}所有记录:`, options);
        return [];
      },
      findOne: async (options) => {
        console.log(`模拟查询${modelName}单条记录:`, options);
        return null;
      },
      findByPk: async (id) => {
        console.log(`模拟查询${modelName}主键:`, id);
        return null;
      }
    };
  },
  // 模拟sync方法
  sync: async () => {
    console.log('跳过数据库表同步');
    return Promise.resolve();
  },
  // 模拟authenticate方法
  authenticate: async () => {
    console.log('跳过数据库连接测试');
    return Promise.resolve();
  }
};

// 模拟DataTypes
const mockDataTypes = {
  BIGINT: 'BIGINT',
  STRING: (length) => `STRING(${length})`,
  TINYINT: 'TINYINT',
  DATE: 'DATE',
  NOW: new Date()
};

module.exports = {
  sequelize: mockSequelize,
  DataTypes: mockDataTypes
};

/**
 * 测试数据库连接
 * 注意：在模拟模式下，此函数始终返回成功
 */
async function testConnection() {
  console.log('跳过数据库连接测试');
  return true;
}

module.exports.testConnection = testConnection;