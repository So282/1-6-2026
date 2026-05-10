const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');

const app = express();
const port = 3000;

// CORS настройки
app.use(cors({
    origin: 'http://localhost:3002',  // Ваш фронтенд на 3002
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// База данных товаров (не менее 10)
let products = [
    { id: nanoid(6), name: "Смартфон Galaxy S23", category: "Смартфоны", description: "Флагманский смартфон с отличной камерой 50MP", price: 69990, stock: 15, rating: 4.8 },
    { id: nanoid(6), name: "Ноутбук MacBook Pro", category: "Ноутбуки", description: "14-дюймовый дисплей, чип M2 Pro, 16GB RAM", price: 159990, stock: 8, rating: 4.9 },
    { id: nanoid(6), name: "Наушники Sony WH-1000XM5", category: "Аудио", description: "Беспроводные наушники с шумоподавлением", price: 29990, stock: 25, rating: 4.7 },
    { id: nanoid(6), name: "Клавиатура Logitech MX Keys", category: "Периферия", description: "Беспроводная клавиатура с подсветкой", price: 9990, stock: 12, rating: 4.6 },
    { id: nanoid(6), name: "Мышь Logitech MX Master 3S", category: "Периферия", description: "Эргономичная мышь для профессионалов", price: 8990, stock: 18, rating: 4.8 },
    { id: nanoid(6), name: "Монитор LG 27\" 4K", category: "Мониторы", description: "4K IPS монитор с HDR10", price: 34990, stock: 5, rating: 4.5 },
    { id: nanoid(6), name: "SSD Samsung 980 Pro 1TB", category: "Хранение", description: "NVMe SSD с скоростью чтения 7000MB/s", price: 12990, stock: 22, rating: 4.9 },
    { id: nanoid(6), name: "Роутер TP-Link Archer AX73", category: "Сеть", description: "WiFi 6 роутер с покрытием до 200м²", price: 7990, stock: 7, rating: 4.4 },
    { id: nanoid(6), name: "Веб-камера Logitech Brio 4K", category: "Периферия", description: "Профессиональная веб-камера 4K", price: 18990, stock: 4, rating: 4.7 },
    { id: nanoid(6), name: "Смарт-часы Apple Watch Series 8", category: "Смарт-часы", description: "Фитнес-трекер с GPS и ECG", price: 45990, stock: 11, rating: 4.8 }
];

// Маршруты API
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
});

app.post('/api/products', (req, res) => {
    const { name, category, description, price, stock, rating } = req.body;
    
    if (!name || !price || !category) {
        return res.status(400).json({ error: "Name, price and category are required" });
    }
    
    const newProduct = {
        id: nanoid(6),
        name: name.trim(),
        category,
        description: description || "",
        price: Number(price),
        stock: stock || 0,
        rating: rating || 0
    };
    
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.patch('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    
    const { name, category, description, price, stock, rating } = req.body;
    
    if (name !== undefined) product.name = name.trim();
    if (category !== undefined) product.category = category;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = Number(price);
    if (stock !== undefined) product.stock = Number(stock);
    if (rating !== undefined) product.rating = Number(rating);
    
    res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
    const exists = products.some(p => p.id === req.params.id);
    if (!exists) return res.status(404).json({ error: "Product not found" });
    
    products = products.filter(p => p.id !== req.params.id);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Бэкенд запущен на http://localhost:${port}`);
});