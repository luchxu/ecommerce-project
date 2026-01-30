// backend/controllers/cartController.js
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getCart = async (req, res) => {
    try {
        // 查找当前用户的购物车
        let cart = await Cart.findOne({ userId: req.user._id }).populate('items.productId');
        if (!cart) {
            // 如果购物车不存在，创建一个空的
            cart = new Cart({ userId: req.user._id, items: [] });
            await cart.save();
        }
        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '获取购物车失败' });
    }
};

const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user._id;

        // 查找商品是否存在及库存是否足够
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: '商品未找到' });
        }
        if (product.stock < quantity) {
            return res.status(400).json({ message: '库存不足' });
        }

        // 查找用户购物车
        let cart = await Cart.findOne({ userId });
        if (!cart) {
            // 如果购物车不存在，创建一个
            cart = new Cart({ userId, items: [{ productId, quantity }] });
        } else {
            // 如果购物车存在，查找是否已有该商品
            const existingItemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
            if (existingItemIndex > -1) {
                // 如果已存在，增加数量
                cart.items[existingItemIndex].quantity += quantity;
            } else {
                // 如果不存在，添加新项
                cart.items.push({ productId, quantity });
            }
        }

        await cart.save();
        await cart.populate('items.productId'); // 重新填充商品信息
        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '添加到购物车失败' });
    }
};

const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params; // 从前端传入商品ID
        const userId = req.user._id;

        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: '购物车未找到' });
        }

        // 过滤掉要删除的商品ID
        cart.items = cart.items.filter(item => item.productId.toString() !== productId);

        await cart.save();
        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '从购物车移除失败' });
    }
};

const updateCartItemQuantity = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user._id;

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: '商品未找到' });
        }
        if (product.stock < quantity) {
            return res.status(400).json({ message: '库存不足' });
        }

        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return res.status(404).json({ message: '购物车未找到' });
        }

        const item = cart.items.find(item => item.productId.toString() === productId);
        if (!item) {
            return res.status(404).json({ message: '购物车中未找到该商品' });
        }

        item.quantity = quantity;
        await cart.save();
        await cart.populate('items.productId');
        res.json(cart);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '更新购物车商品数量失败' });
    }
};

module.exports = {
    getCart,
    addToCart,
    removeFromCart,
    updateCartItemQuantity
};