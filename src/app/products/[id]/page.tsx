import { notFound } from 'next/navigation';
import { Metadata, ResolvingMetadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ProductDetail from '@/components/ProductDetail';
import { fetchProductById, fetchProductIds } from '@/lib/fakestore';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const productId = parseInt(params.id, 10);

  if (isNaN(productId)) {
    notFound();
  }

  try {
    const product = await fetchProductById(productId);

    return (
      <main className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors"
          >
            <span className="mr-2">←</span>
            Back to Products
          </Link>

          {/* Product Container */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
              {/* Product Image */}
              <div className="flex items-center justify-center bg-gray-100 rounded-lg p-4 min-h-96">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={500}
                  height={500}
                  className="max-w-full h-auto object-contain"
                  priority
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col justify-between">
                <ProductDetail product={product} />
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  } catch (error) {
    notFound();
  }
}