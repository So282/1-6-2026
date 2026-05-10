import React, { useEffect, useState } from "react";

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        price: "",
        stock: "",
        rating: ""
    });

    useEffect(() => {
        if (!open) return;
        
        if (initialProduct && mode === "edit") {
            setFormData({
                name: initialProduct.name || "",
                category: initialProduct.category || "",
                description: initialProduct.description || "",
                price: String(initialProduct.price || ""),
                stock: String(initialProduct.stock || ""),
                rating: String(initialProduct.rating || "")
            });
        } else {
            setFormData({
                name: "",
                category: "",
                description: "",
                price: "",
                stock: "",
                rating: ""
            });
        }
    }, [open, initialProduct, mode]);

    if (!open) return null;

    const title = mode === "edit" ? "✏️ Редактирование товара" : "➕ Создание товара";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const trimmed = formData.name.trim();
        const price = Number(formData.price);
        const stock = Number(formData.stock);
        const rating = Number(formData.rating);
        
        if (!trimmed) {
            alert("Введите название товара");
            return;
        }
        
        if (!formData.category) {
            alert("Выберите категорию");
            return;
        }
        
        if (isNaN(price) || price <= 0) {
            alert("Введите корректную цену");
            return;
        }
        
        onSubmit({
            id: initialProduct?.id,
            name: trimmed,
            category: formData.category,
            description: formData.description,
            price,
            stock: isNaN(stock) ? 0 : stock,
            rating: isNaN(rating) ? 0 : rating
        });
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                    <div className="modal__title">{title}</div>
                    <button className="modal__close" onClick={onClose}>✕</button>
                </div>
                <form className="modal__form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Название товара *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Введите название товара"
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Категория *</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Выберите категорию</option>
                            <option value="Смартфоны">📱 Смартфоны</option>
                            <option value="Ноутбуки">💻 Ноутбуки</option>
                            <option value="Аудио">🎧 Аудио</option>
                            <option value="Периферия">🖱️ Периферия</option>
                            <option value="Мониторы">🖥️ Мониторы</option>
                            <option value="Хранение">💾 Хранение</option>
                            <option value="Сеть">🌐 Сеть</option>
                            <option value="Смарт-часы">⌚ Смарт-часы</option>
                        </select>
                    </div>
                    
                    <div className="form-group">
                        <label>Описание</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Введите описание товара"
                            rows="3"
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Цена *</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Введите цену"
                            min="0"
                            step="1"
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Количество на складе</label>
                        <input
                            type="number"
                            name="stock"
                            value={formData.stock}
                            onChange={handleChange}
                            placeholder="Введите количество"
                            min="0"
                            step="1"
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Рейтинг</label>
                        <input
                            type="number"
                            name="rating"
                            value={formData.rating}
                            onChange={handleChange}
                            placeholder="0-5"
                            min="0"
                            max="5"
                            step="0.1"
                        />
                    </div>
                    
                    <div className="modal__footer">
                        <button type="button" className="btn" onClick={onClose}>
                            Отмена
                        </button>
                        <button type="submit" className="btn btn--primary">
                            {mode === "edit" ? "Сохранить" : "Создать"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}