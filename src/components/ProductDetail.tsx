'use client';

import { Product } from '../types/product';

interface ProductDetailProps {
  product: Product;
}

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg
    className={`w-5 h-5 ${filled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
    viewBox="0 0 20 20"
  >
    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
  </svg>
);

const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const fullStars = Math.floor(product.rating.rate);

  return (
    <div className="flex flex-col h-full">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
        {product.title}
      </h1>

      {/* Category Badge */}
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium capitalize">
          {product.category}
        </span>
      </div>

      {/* Rating */}
      <div className="flex items-center mb-6">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} filled={i < fullStars} />
          ))}
        </div>
        <span className="ml-3 text-lg font-semibold text-gray-700">
          {product.rating.rate} / 5
        </span>
        <span className="ml-2 text-sm text-gray-600">
          ({product.rating.count} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="mb-6">
        <p className="text-5xl font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>

      {/* Description */}
      <div className="mb-8 flex-grow">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
        <p className="text-gray-700 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* CTA Button */}
      <button className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors w-full md:w-auto">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductDetail;