// backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct, searchProducts } = require('../controllers/productController');
const authenticateToken = require('../middleware/auth');

// 公开路由
router.get('/', getProducts);
router.get('/:id', getProductById);
router.get('/search', searchProducts);

// 管理员路由 (需要认证和角色检查)
router.post('/', authenticateToken, createProduct); // 实际项目中应加角色检查
router.put('/:id', authenticateToken, updateProduct);
router.delete('/:id', authenticateToken, deleteProduct);

module.exports = router;