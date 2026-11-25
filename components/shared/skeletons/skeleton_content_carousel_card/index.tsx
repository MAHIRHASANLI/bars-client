const ContentCarouselCardSkeletonComponent = () => {
  return (
    <div className="flex h-full flex-col rounded-3xl bg-white p-2 shadow-[0_2px_12px_rgba(0,0,0,0.05)] ring-1 ring-black/4">
      {/* Şəkil sahəsi */}
      <div className="relative h-64 rounded-2xl bg-(--img-bg-color) max-[800px]:h-52">
        {/* Badge skeleton */}
        <div className="absolute left-2 top-2 h-6 w-20 animate-pulse rounded-full bg-gray-200" />

        {/* Endirim skeleton */}
        <div className="absolute right-2 top-2 h-6 w-14 animate-pulse rounded-full bg-gray-200" />

        {/* Məhsul şəkli skeleton */}
        <div className="absolute inset-4 animate-pulse rounded-xl bg-gray-200" />
      </div>

      {/* Məlumat sahəsi */}
      <div className="flex flex-1 flex-col px-3 pb-4 pt-5 max-[800px]:px-2 max-[800px]:pt-4">
        {/* Başlıq */}
        <div className="h-6 w-4/5 animate-pulse rounded-md bg-gray-200" />
        <div className="mt-2 h-6 w-2/3 animate-pulse rounded-md bg-gray-200" />

        {/* Subtitle */}
        <div className="mt-3 space-y-2">
          <div className="h-3 w-full animate-pulse rounded-md bg-gray-200" />
          <div className="h-3 w-3/4 animate-pulse rounded-md bg-gray-200" />
        </div>

        {/* Qiymət və ətraflı */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="space-y-2">
            <div className="h-3 w-16 animate-pulse rounded-md bg-gray-200" />
            <div className="h-6 w-24 animate-pulse rounded-md bg-gray-200" />
          </div>

          <div className="h-5 w-16 animate-pulse rounded-md bg-gray-200" />
        </div>
      </div>
    </div>
  );
};

export default ContentCarouselCardSkeletonComponent;