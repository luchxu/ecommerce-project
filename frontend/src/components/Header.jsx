// frontend/src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getToken, removeToken, getCurrentUser } from '../utils/auth';

const Header = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = getToken();
        setIsLoggedIn(!!token);
        if (token) {
            setCurrentUser(getCurrentUser());
        }
    }, []);

    const handleLogout = () => {
        removeToken();
        setIsLoggedIn(false);
        setCurrentUser(null);
        navigate('/');
    };

    return (
        <header style={{ padding: '1rem', backgroundColor: '#f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1><Link to="/">我的电商</Link></h1>
            <nav>
                <Link to="/">首页</Link> |&nbsp;
                {isLoggedIn ? (
                    <>
                        <Link to="/cart">购物车</Link> |&nbsp;
                        <Link to="/profile">个人中心 ({currentUser?.username})</Link> |&nbsp;
                        <button onClick={handleLogout}>登出</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">登录</Link> |&nbsp;
                        <Link to="/register">注册</Link>
                    </>
                )}
            </nav>
        </header>
    );
};

export default Header;