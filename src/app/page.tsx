import { Suspense } from 'react';
import ProductGrid from '../components/ProductGrid';
import { fetchProducts } from '../lib/fakestore';

async function ProductsSection() {
  try {
    const products = await fetchProducts();

    return (
      <ProductGrid products={products} />
    );
  } catch (error) {
    return (
      <div className="w-full text-center py-12 bg-red-50 rounded-lg border border-red-200">
        <h2 className="text-2xl font-bold text-red-800 mb-2">Error Loading Products</h2>
        <p className="text-red-600">Failed to fetch products. Please try refreshing the page.</p>
      </div>
    );
  }
}

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-between p-4 md:p-24">
      <div className="w-full max-w-7xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Storefront</h1>
        <p className="text-gray-600 mb-8 text-lg">Discover amazing products from our collection</p>
        
        <Suspense fallback={
          <div className="w-full text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            <p className="text-gray-600 mt-4">Loading products...</p>
          </div>
        }>
          <ProductsSection />
        </Suspense>
      </div>
    </main>
  );
}