// frontend/src/utils/auth.js

// 存储 token
export const setToken = (token) => {
    localStorage.setItem('token', token);
};

// 获取 token
export const getToken = () => {
    return localStorage.getItem('token');
};

// 移除 token
export const removeToken = () => {
    localStorage.removeItem('token');
};

// 解析 token 中的用户信息 (可选)
export const getCurrentUser = () => {
    const token = getToken();
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload; // 返回解码后的 payload 对象
        } catch (error) {
            console.error('解析 Token 失败:', error);
            return null;
        }
    }
    return null;
};