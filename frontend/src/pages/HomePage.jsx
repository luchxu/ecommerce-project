// frontend/src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import apiClient from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchCategory, setSearchCategory] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                let url = '/products';
                const params = new URLSearchParams();
                if (searchQuery) params.append('q', searchQuery);
                if (searchCategory) params.append('category', searchCategory);

                if (params.toString()) {
                    url += '?' + params.toString();
                }

                const response = await apiClient.get(url);
                setProducts(response.data);
            } catch (error) {
                console.error('获取商品列表失败:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [searchQuery, searchCategory]);

    if (loading) return <div>加载中...</div>;

    return (
        <div>
            <h2>所有商品</h2>
            <div style={{ marginBottom: '1rem' }}>
                <input
                    type="text"
                    placeholder="搜索商品..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ marginRight: '0.5rem', padding: '0.25rem' }}
                />
                <select
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    style={{ padding: '0.25rem' }}
                >
                    <option value="">所有分类</option>
                    <option value="电子产品">电子产品</option>
                    <option value="服装">服装</option>
                    <option value="图书">图书</option>
                    {/* 可以根据实际分类动态加载 */}
                </select>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default HomePage;