// backend/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const authenticateToken = require('../middleware/auth');

// 用户相关路由
router.post('/', authenticateToken, createOrder);
router.get('/my-orders', authenticateToken, getUserOrders);

// 管理员相关路由 (需要角色检查)
router.get('/', authenticateToken, getAllOrders); // 实际项目中应加角色检查
router.put('/:orderId/status', authenticateToken, updateOrderStatus); // 实际项目中应加角色检查

module.exports = router;