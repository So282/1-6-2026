import React from 'react';
import ProductCard from './ProductCard';

export default function ProductsList({ products, onEdit, onDelete, loading }) {
    if (loading) {
        return (
            <div className="products-list__loading">
                <div className="spinner"></div>
                <p>Загрузка товаров...</p>
            </div>
        );
    }

    if (!products.length) {
        return (
            <div className="products-list__empty">
                <p>📦 Товаров пока нет</p>
                <p>Нажмите "Создать товар" чтобы добавить первый товар</p>
            </div>
        );
    }

    return (
        <div className="products-list">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}