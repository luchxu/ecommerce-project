// backend/controllers/productController.js
const Product = require('../models/Product');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '获取商品列表失败' });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: '商品未找到' });
        }
        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '获取商品详情失败' });
    }
};

const createProduct = async (req, res) => {
    try {
        const { name, description, price, image, category, stock } = req.body;
        const newProduct = new Product({ name, description, price, image, category, stock });
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '创建商品失败' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } // 返回更新后的文档
        );
        if (!updatedProduct) {
            return res.status(404).json({ message: '商品未找到' });
        }
        res.json(updatedProduct);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '更新商品失败' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: '商品未找到' });
        }
        res.json({ message: '商品删除成功' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '删除商品失败' });
    }
};

const searchProducts = async (req, res) => {
    try {
        const { q, category } = req.query;
        let query = {};

        if (q) {
            query.name = { $regex: q, $options: 'i' }; // 不区分大小写
        }
        if (category) {
            query.category = category;
        }

        const products = await Product.find(query);
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '搜索商品失败' });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    searchProducts
};