class OCRService {
  // 模拟OCR识别（不再依赖真实的OCR库）
  async processReceipt(imagePath) {
    // 生成模拟数据，确保能够正常返回结果
    const hospitals = ['北京协和医院', '北京大学第一医院', '北京同仁医院', '北京天坛医院'];
    const items = [
      { name: '门诊检查费', amount: Math.random() * 500 + 100 },
      { name: '药品费', amount: Math.random() * 400 + 80 },
      { name: '诊疗费', amount: Math.random() * 300 + 50 }
    ];
    
    // 随机选择1-3个项目
    const randomItemsCount = Math.floor(Math.random() * 3) + 1;
    const selectedItems = items.slice(0, randomItemsCount);
    
    // 计算总金额
    const totalAmount = selectedItems.reduce((sum, item) => sum + item.amount, 0);
    
    // 生成模拟的识别文本
    const mockText = `
    北京协和医院
    门诊收费票据
    姓名：张三
    就诊日期：2024-05-15
    项目名称：${selectedItems.map(item => item.name).join(', ')}
    总金额：${totalAmount.toFixed(2)}
    `;
    
    // 返回模拟的结构化结果
    return {
      hospital: hospitals[Math.floor(Math.random() * hospitals.length)],
      visit_date: '2024-05-15',
      total_amount: parseFloat(totalAmount.toFixed(2)),
      items: selectedItems.map(item => ({
        name: item.name,
        amount: parseFloat(item.amount.toFixed(2))
      })),
      ocr_text: mockText
    };
  }
}

module.exports = new OCRService();