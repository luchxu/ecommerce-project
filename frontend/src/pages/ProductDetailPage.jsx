// frontend/src/pages/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../services/api';

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await apiClient.get(`/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error('获取商品详情失败:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div>加载中...</div>;
    if (!product) return <div>商品未找到</div>;

    const handleAddToCart = async () => {
        try {
            await apiClient.post('/cart/add', { productId: product._id, quantity });
            alert('商品已添加到购物车！');
            navigate('/cart'); // 添加成功后跳转到购物车
        } catch (error) {
            console.error('添加到购物车失败:', error);
            alert(error.response?.data?.message || '添加失败');
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h2>{product.name}</h2>
            {product.image && <img src={product.image} alt={product.name} style={{ maxWidth: '300px', height: 'auto' }} />}
            <p>{product.description}</p>
            <p>价格: ¥{product.price.toFixed(2)}</p>
            <p>库存: {product.stock}</p>
            <p>分类: {product.category}</p>
            <div>
                数量:
                <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.min(Math.max(1, parseInt(e.target.value) || 1), product.stock))}
                    style={{ width: '50px', margin: '0 0.5rem' }}
                />
                <button onClick={handleAddToCart} disabled={product.stock <= 0}>
                    {product.stock > 0 ? '加入购物车' : '已售罄'}
                </button>
            </div>
        </div>
    );
};

export default ProductDetailPage;