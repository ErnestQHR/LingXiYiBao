const multer = require('multer');
const path = require('path');
const fs = require('fs');
const ocrService = require('../services/ocrService');
const jwtUtil = require('../utils/jwt');

// 配置文件上传
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('只允许上传JPG、PNG格式的图片'));
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB限制
  }
});

class OCRController {
  // 上传并识别发票
  async recognizeReceipt(req, res) {
    try {
      // 使用multer中间件处理文件上传
      const uploadSingle = upload.single('file');
      
      uploadSingle(req, res, async function (err) {
        if (err) {
          return res.status(400).json({
            code: 400,
            msg: err.message,
            data: null
          });
        }

        if (!req.file) {
          return res.status(400).json({
            code: 400,
            msg: '请选择要上传的文件',
            data: null
          });
        }

        try {
          // 获取文件路径
          const filePath = req.file.path;
          
          // 执行OCR识别
          const result = await ocrService.processReceipt(filePath);
          
          // 可选：删除临时文件
          // fs.unlinkSync(filePath);
          
          return res.json({
            code: 200,
            msg: 'OCR识别成功',
            data: result
          });
        } catch (error) {
          return res.status(500).json({
            code: 500,
            msg: 'OCR识别失败: ' + error.message,
            data: null
          });
        }
      });
    } catch (error) {
      return res.status(500).json({
        code: 500,
        msg: error.message,
        data: null
      });
    }
  }

  // 获取OCR识别模板（模拟数据，用于演示）
  async getOCRTemplate(req, res) {
    try {
      const templateData = {
        hospital: '北京协和医院',
        visit_date: '2024-01-15',
        total_amount: 588.50,
        items: [
          {
            name: '门诊检查费',
            amount: 288.50
          },
          {
            name: '药品费',
            amount: 300.00
          }
        ]
      };

      return res.json({
        code: 200,
        msg: '获取OCR模板成功',
        data: templateData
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

module.exports = new OCRController();