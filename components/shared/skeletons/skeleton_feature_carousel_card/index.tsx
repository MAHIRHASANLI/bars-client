// Məhsul kartının yüklənmə görünüşünü göstərir.
const ProductCardSkeletonComponent = () => {
  return (
    <div className="flex h-full min-h-98 flex-col items-center bg-white px-0 py-4 max-[800px]:min-h-0">
      {/* Məhsul şəkli */}
      <div className="relative py-6 max-[800px]:py-4">
        <div className="h-60 w-64 animate-pulse rounded-sm bg-gray-200 max-[800px]:h-40 max-[800px]:w-44" />
      </div>

      {/* Məhsul adı */}
      <div className="mb-2 h-7 w-3/4 animate-pulse rounded bg-gray-200" />

      {/* Məhsul alt başlığı */}
      <div className="mb-1 h-4 w-5/6 animate-pulse rounded bg-gray-200" />
      <div className="mb-3 h-4 w-2/3 animate-pulse rounded bg-gray-200" />

      {/* Qiymət */}
      <div className="mt-auto flex w-full flex-col items-center pt-2">
        <div className="mb-1 h-5 w-20 animate-pulse rounded bg-gray-200" />
        <div className="h-5 w-24 animate-pulse rounded bg-gray-200" />

        {/* Düymə */}
        <div className="mt-7 h-10 w-3/4 animate-pulse rounded bg-gray-200 max-[800px]:mt-4" />
      </div>
    </div>
  );
};

export default ProductCardSkeletonComponent;