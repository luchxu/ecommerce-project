// frontend/src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { getToken } from '../utils/auth';

const ProtectedRoute = ({ children }) => {
    const token = getToken();

    if (!token) {
        // 如果没有 token，重定向到登录页
        return <Navigate to="/login" replace />;
    }

    // 如果有 token，渲染子组件
    return children;
};

export default ProtectedRoute;