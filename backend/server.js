
require('dotenv').config(); 

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); 

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Ура! Мы успешно подключились к базе MongoDB');
    })
    .catch((err) => {
        console.error('❌ Ошибка подключения к базе:', err);
    });
    
app.use('/api/users', require('./routes/userRoutes'));

app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'Сервер работает!' });
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
});

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/products', require('./routes/productRoutes'));