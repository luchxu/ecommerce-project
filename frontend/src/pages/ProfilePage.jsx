// frontend/src/pages/ProfilePage.jsx
import React from 'react';
import { getCurrentUser } from '../utils/auth';

const ProfilePage = () => {
    const user = getCurrentUser();

    if (!user) {
        // 理论上不会到达这里，因为 ProtectedRoute 已经处理了
        return <div>请先登录</div>;
    }

    return (
        <div style={{ padding: '2rem' }}>
            <h2>个人中心</h2>
            <p><strong>用户名:</strong> {user.username}</p>
            <p><strong>邮箱:</strong> {user.email}</p>
            <p><strong>角色:</strong> {user.role || '普通用户'}</p>
            {/* 修改密码等功能可以在此处扩展 */}
        </div>
    );
};

export default ProfilePage;