import React, { useState, useEffect } from "react";
import "./ProductsPage.scss";
import ProductsList from "../components/ProductsList";
import ProductModal from "../components/ProductModal";
import { api } from "../api";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");

    // Загрузка товаров при монтировании
    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await api.getProducts();
            setProducts(data);
        } catch (err) {
            console.error(err);
            alert("Ошибка загрузки товаров");
        } finally {
            setLoading(false);
        }
    };

    // Открытие модального окна для создания
    const openCreate = () => {
        setModalMode("create");
        setEditingProduct(null);
        setModalOpen(true);
    };

    // Открытие модального окна для редактирования
    const openEdit = (product) => {
        setModalMode("edit");
        setEditingProduct(product);
        setModalOpen(true);
    };

    // Закрытие модального окна
    const closeModal = () => {
        setModalOpen(false);
        setEditingProduct(null);
    };

    // Удаление товара
    const handleDelete = async (id) => {
        const ok = window.confirm("🗑️ Вы уверены, что хотите удалить этот товар?");
        if (!ok) return;

        try {
            await api.deleteProduct(id);
            setProducts((prev) => prev.filter((p) => p.id !== id));
            alert("✅ Товар успешно удален");
        } catch (err) {
            console.error(err);
            alert("❌ Ошибка удаления товара");
        }
    };

    // Сохранение товара (создание/редактирование)
    const handleSubmitModal = async (payload) => {
        try {
            if (modalMode === "create") {
                const newProduct = await api.createProduct(payload);
                setProducts((prev) => [...prev, newProduct]);
                alert("✅ Товар успешно создан");
            } else {
                const updatedProduct = await api.updateProduct(payload.id, payload);
                setProducts((prev) =>
                    prev.map((p) => (p.id === payload.id ? updatedProduct : p))
                );
                alert("✅ Товар успешно обновлен");
            }
            closeModal();
        } catch (err) {
            console.error(err);
            alert("❌ Ошибка сохранения товара");
        }
    };

    // Получение уникальных категорий для фильтра
    const categories = ["all", ...new Set(products.map(p => p.category))];

    // Фильтрация товаров
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             product.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="products-page">
            {/* Header */}
            <header className="header">
                <div className="header__inner">
                    <div className="header__logo">
                        <span className="header__logo-icon">🛒</span>
                        <span className="header__logo-text">Маркет</span>
                    </div>
                    <div className="header__stats">
                        <span className="header__stats-count">
                            📦 {filteredProducts.length} товаров
                        </span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="main">
                <div className="container">
                    {/* Toolbar */}
                    <div className="toolbar">
                        <h1 className="toolbar__title">Управление товарами</h1>
                        <button className="btn btn--primary" onClick={openCreate}>
                            ➕ Создать товар
                        </button>
                    </div>

                    {/* Filters */}
                    <div className="filters">
                        <div className="filters__search">
                            <input
                                type="text"
                                className="filters__search-input"
                                placeholder="🔍 Поиск товаров..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="filters__category">
                            <select
                                className="filters__category-select"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>
                                        {cat === "all" ? "📋 Все категории" : cat}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Products List */}
                    <ProductsList
                        products={filteredProducts}
                        onEdit={openEdit}
                        onDelete={handleDelete}
                        loading={loading}
                    />
                </div>
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="footer__inner">
                    <p>© 2026 Маркет. Все права защищены.</p>
                    <p>Интернет-магазин электроники</p>
                </div>
            </footer>

            {/* Modal */}
            <ProductModal
                open={modalOpen}
                mode={modalMode}
                initialProduct={editingProduct}
                onClose={closeModal}
                onSubmit={handleSubmitModal}
            />
        </div>
    );
}