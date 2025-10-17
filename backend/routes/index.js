const express = require('express');
const authController = require('../controllers/authController');
const ocrController = require('../controllers/ocrController');
const claimController = require('../controllers/claimController');

const router = express.Router();

// 认证相关路由
router.post('/api/auth/login', authController.login);
router.get('/api/auth/test-accounts', authController.getTestAccounts);

// OCR相关路由
router.post('/api/ocr/recognize', ocrController.recognizeReceipt);
router.get('/api/ocr/template', ocrController.getOCRTemplate);

// 报销单相关路由
router.post('/api/claims', claimController.createClaim);
router.get('/api/claims', claimController.getUserClaims);
router.get('/api/claims/:claimId', claimController.getClaimDetail);
router.post('/api/claims/demo', claimController.createDemoData);

module.exports = router;