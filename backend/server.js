// backend/server.js
const app = require('./app');
require('dotenv').config(); // 加载环境变量

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});