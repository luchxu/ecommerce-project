# 电商网站项目

这是一个使用 React + Node.js + Express + MongoDB 构建的全栈电商网站示例。

## 技术栈

- **前端**: React, React Router, Axios
- **后端**: Node.js, Express, Mongoose (MongoDB ODM)
- **数据库**: MongoDB
- **身份认证**: JWT (JSON Web Tokens)

## 功能模块

- **用户模块**: 注册、登录、个人中心
- **商品模块**: 商品列表、商品详情、搜索
- **购物车模块**: 添加/删除/修改商品数量
- **订单模块**: 提交订单、查看订单历史

## 本地运行指南

### 前置条件

- 安装 [Node.js](https://nodejs.org/)
- 安装 [MongoDB Community Server](https://www.mongodb.com/try/download/community) 并启动服务 (`mongod`)

### 后端设置

1.  进入后端目录: `cd backend`
2.  安装依赖: `npm install`
3.  创建 `.env` 文件 (参考 `.env.example`):
    "# ecommerce-project"  
