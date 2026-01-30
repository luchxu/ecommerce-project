// backend/controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // 检查用户是否已存在
        let existingUser = await User.findOne({ $or: [{ email }, { username }] });
        if (existingUser) {
            return res.status(400).json({ message: '用户名或邮箱已被注册' });
        }

        // 创建新用户
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();

        // 返回成功消息（不返回敏感信息）
        res.status(201).json({ message: '用户注册成功' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '服务器内部错误' });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 查找用户
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: '邮箱或密码错误' });
        }

        // 验证密码
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: '邮箱或密码错误' });
        }

        // 生成 JWT Token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' } // Token 有效期 7 天
        );

        res.json({ token, user: { id: user._id, username: user.username, email: user.email, role: user.role } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '服务器内部错误' });
    }
};

module.exports = {
    registerUser,
    loginUser
};