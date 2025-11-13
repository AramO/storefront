export default function Loading() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mb-4"></div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Loading Product</h2>
        <p className="text-gray-600">Please wait while we fetch the product details...</p>
      </div>
    </main>
  );
}