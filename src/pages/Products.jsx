import React, { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { EmptyState, ErrorMessage, SkeletonCard } from '../components/states';

const Products = () => {
  const { data: products, isLoading, error, refetch } = useProducts();
  const [showAddForm, setShowAddForm] = useState(false);
  const [addedProducts, setAddedProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', category: '', stock: '0' });

  const visibleProducts = [...(products || []), ...addedProducts];

  const handleAddProduct = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const price = Number(form.price);
    if (!name || !Number.isFinite(price) || price < 0) return;

    setAddedProducts(current => [...current, {
      id: `demo-${Date.now()}`,
      name,
      price,
      category: form.category.trim() || 'Uncategorized',
      stock: Math.max(0, Number.parseInt(form.stock, 10) || 0),
    }]);
    setForm({ name: '', price: '', category: '', stock: '0' });
    setShowAddForm(false);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Product Inventory</h1>
        <div className="flex gap-2">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">Filter</button>
          <button onClick={() => setShowAddForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">Add Product</button>
        </div>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddProduct} className="mb-6 rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-gray-800">Add a product</h2>
            <button type="button" onClick={() => setShowAddForm(false)} className="text-sm text-gray-500 hover:text-gray-800">Cancel</button>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <input required aria-label="Product name" placeholder="Product name" value={form.name} onChange={event => setForm(current => ({ ...current, name: event.target.value }))} className="rounded-lg border border-gray-200 px-3 py-2 text-sm" />
            <input required min="0" step="0.01" type="number" aria-label="Price" placeholder="Price" value={form.price} onChange={event => setForm(current => ({ ...current, price: event.target.value }))} className="rounded-lg border border-gray-200 px-3 py-2 text-sm" />
            <input aria-label="Category" placeholder="Category" value={form.category} onChange={event => setForm(current => ({ ...current, category: event.target.value }))} className="rounded-lg border border-gray-200 px-3 py-2 text-sm" />
            <input min="0" type="number" aria-label="Stock" placeholder="Stock" value={form.stock} onChange={event => setForm(current => ({ ...current, stock: event.target.value }))} className="rounded-lg border border-gray-200 px-3 py-2 text-sm" />
          </div>
          <button type="submit" className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Save product</button>
          <p className="mt-2 text-xs text-gray-500">Demo only: the new product is added to this page's local state.</p>
        </form>
      )}

      {isLoading && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Loading products"><SkeletonCard variant="product" count={6} /></div>}
      {!isLoading && error && <ErrorMessage message="We couldn’t load your products. Check your connection and try again." onRetry={refetch} />}
      {!isLoading && !error && visibleProducts.length === 0 && (
        <EmptyState icon="products" title="No products yet" message="Your inventory is ready for its first item. Add a product to start selling." actionLabel="Add a product" onAction={() => setShowAddForm(true)} />
      )}
      {!isLoading && !error && visibleProducts.length > 0 && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}</div>}
    </div>
  );
};

export default Products;
