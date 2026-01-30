// frontend/src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <div style={{ border: '1px solid #ddd', margin: '1rem', padding: '1rem', width: '200px' }}>
            {product.image && <img src={product.image} alt={product.name} style={{ width: '100%', height: 'auto' }} />}
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>¥{product.price.toFixed(2)}</p>
            <p>库存: {product.stock}</p>
            <Link to={`/product/${product._id}`}>查看详情</Link>
        </div>
    );
};

export default ProductCard;