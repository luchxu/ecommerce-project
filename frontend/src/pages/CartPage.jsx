// frontend/src/pages/CartPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../services/api';

const CartPage = () => {
    const [cart, setCart] = useState({ items: [], _id: null }); // 初始化为空对象
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCart = async () => {
            try {
                const response = await apiClient.get('/cart');
                setCart(response.data);
            } catch (error) {
                console.error('获取购物车失败:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, []);

    const handleRemoveFromCart = async (productId) => {
        try {
            const response = await apiClient.delete(`/cart/remove/${productId}`);
            setCart(response.data); // 更新本地状态
        } catch (error) {
            console.error('移除商品失败:', error);
        }
    };

    const handleUpdateQuantity = async (productId, newQuantity) => {
        if (newQuantity <= 0) {
            handleRemoveFromCart(productId);
            return;
        }
        try {
            const response = await apiClient.put('/cart/update', { productId, quantity: newQuantity });
            setCart(response.data);
        } catch (error) {
            console.error('更新数量失败:', error);
        }
    };

    const handleCheckout = () => {
        // 这里可以跳转到确认订单页面，或者直接调用创建订单API
        // 暂时跳转到订单创建API
        const confirm = window.confirm('确认要提交订单吗？');
        if (confirm) {
            createOrder();
        }
    };

    const createOrder = async () => {
        try {
            const response = await apiClient.post('/orders', {});
            alert('订单创建成功！');
            navigate('/order-history'); // 跳转到订单历史
        } catch (error) {
            console.error('创建订单失败:', error);
            alert(error.response?.data?.message || '创建失败');
        }
    };

    if (loading) return <div>加载中...</div>;

    if (!cart.items || cart.items.length === 0) {
        return <div>您的购物车是空的。</div>;
    }

    const total = cart.items.reduce((sum, item) => sum + (item.productId.price * item.quantity), 0);

    return (
        <div style={{ padding: '2rem' }}>
            <h2>购物车</h2>
            <ul>
                {cart.items.map(item => (
                    <li key={item._id} style={{ listStyleType: 'none', borderBottom: '1px solid #eee', padding: '0.5rem 0' }}>
                        <img src={item.productId.image} alt={item.productId.name} style={{ width: '50px', height: 'auto', marginRight: '1rem' }} />
                        <div>
                            <strong>{item.productId.name}</strong> - ¥{item.productId.price.toFixed(2)} x {item.quantity}
                            <br/>
                            <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity - 1)}>-</button>
                            <span style={{ margin: '0 0.5rem' }}>{item.quantity}</span>
                            <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity + 1)}>+</button>
                            <button onClick={() => handleRemoveFromCart(item.productId._id)} style={{ marginLeft: '1rem' }}>移除</button>
                        </div>
                    </li>
                ))}
            </ul>
            <div style={{ marginTop: '2rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                总计: ¥{total.toFixed(2)}
            </div>
            <button onClick={handleCheckout} style={{ marginTop: '1rem', padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
                结算
            </button>
        </div>
    );
};

export default CartPage;