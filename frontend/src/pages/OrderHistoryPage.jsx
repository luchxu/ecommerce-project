// frontend/src/pages/OrderHistoryPage.jsx
import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await apiClient.get('/orders/my-orders');
                setOrders(response.data);
            } catch (error) {
                console.error('获取订单历史失败:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) return <div>加载中...</div>;

    if (orders.length === 0) {
        return <div>您还没有任何订单记录。</div>;
    }

    return (
        <div style={{ padding: '2rem' }}>
            <h2>订单历史</h2>
            <ul>
                {orders.map(order => (
                    <li key={order._id} style={{ listStyleType: 'none', borderBottom: '1px solid #eee', padding: '1rem 0' }}>
                        <p><strong>订单号:</strong> {order._id}</p>
                        <p><strong>总金额:</strong> ¥{order.totalAmount.toFixed(2)}</p>
                        <p><strong>状态:</strong> {order.status}</p>
                        <p><strong>创建时间:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                        <details>
                            <summary>订单详情</summary>
                            <ul>
                                {order.items.map((item, idx) => (
                                    <li key={idx}>
                                        {item.productId.name} - ¥{item.price.toFixed(2)} x {item.quantity}
                                    </li>
                                ))}
                            </ul>
                        </details>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default OrderHistoryPage;