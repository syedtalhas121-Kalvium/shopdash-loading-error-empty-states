import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { EmptyState, ErrorMessage, SkeletonCard } from '../components/states';

const Products = () => {
  const navigate = useNavigate();
  const { data: products, isLoading, error, refetch } = useProducts();

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Product Inventory</h1>
        <div className="flex gap-2">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors">Filter</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">Add Product</button>
        </div>
      </div>

      {isLoading && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Loading products"><SkeletonCard variant="product" count={6} /></div>}
      {!isLoading && error && <ErrorMessage message="We couldn’t load your products. Check your connection and try again." onRetry={refetch} />}
      {!isLoading && !error && products?.length === 0 && (
        <EmptyState icon="products" title="No products yet" message="Your inventory is ready for its first item. Add a product to start selling." actionLabel="Add a product" onAction={() => navigate('/products')} />
      )}
      {!isLoading && !error && products?.length > 0 && <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>}
    </div>
  );
};

export default Products;
