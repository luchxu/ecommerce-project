// backend/controllers/orderController.js
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const createOrder = async (req, res) => {
    try {
        const userId = req.user._id;

        // 获取用户购物车
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: '购物车为空，无法下单' });
        }

        // 计算总价并检查库存
        let totalAmount = 0;
        for (const item of cart.items) {
            if (item.productId.stock < item.quantity) {
                return res.status(400).json({ message: `商品 ${item.productId.name} 库存不足` });
            }
            totalAmount += item.productId.price * item.quantity;
        }

        // 创建订单项
        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price
        }));

        // 创建订单
        const newOrder = new Order({
            userId,
            items: orderItems,
            totalAmount
        });

        // 扣减库存
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.productId._id,
                { $inc: { stock: -item.quantity } }
            );
        }

        // 清空购物车
        await Cart.deleteOne({ userId });

        // 保存订单
        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '创建订单失败' });
    }
};

const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '获取订单列表失败' });
    }
};

const getAllOrders = async (req, res) => {
    try {
        // 通常这里会检查用户权限是否为 admin
        const orders = await Order.find().populate('userId', 'username email').sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '获取所有订单失败' });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        // 通常这里会检查用户权限
        const updatedOrder = await Order.findByIdAndUpdate(
            orderId,
            { status },
            { new: true } // 返回更新后的文档
        ).populate('userId', 'username email');

        if (!updatedOrder) {
            return res.status(404).json({ message: '订单未找到' });
        }

        res.json(updatedOrder);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '更新订单状态失败' });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getAllOrders,
    updateOrderStatus
};