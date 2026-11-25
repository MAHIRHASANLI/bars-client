
import React from "react";

// Təkrarlanan boz skeleton bloku.
const SkeletonBlock = ({
  className,
  style,
}: {
  className: string;
  style?: React.CSSProperties;
}) => (
  <div
    className={`animate-pulse rounded bg-gray-200 ${className}`}
    style={style}
  />
);

// Naviqasiya elementlərinin enləri.
const NAV_ITEM_WIDTHS = [85, 122, 161, 191, 157, 90, 44];
const NAV_ITEM_WIDTHS_RIGHT = [104, 58, 111, 70, 48];

// Header skeleton.
const HeaderSkeleton = () => {
  return (
    <header className="mx-auto w-full max-w-7xl px-6 pt-8 max-[1100px]:pt-4 max-[800px]:px-4">
      <div className="flex flex-wrap items-center justify-between gap-y-3">
        {/* Hamburger menyu */}
        <SkeletonBlock className="hidden size-8 max-[1100px]:block" />

        {/* Loqolar */}
        <div className="flex items-center gap-3 max-[1100px]:mr-auto max-[1100px]:ml-3">
          <SkeletonBlock className="h-10 w-40 max-[800px]:h-8 max-[800px]:w-28" />
          <SkeletonBlock className="h-10 w-16 max-[800px]:h-8 max-[800px]:w-12" />
        </div>

        {/* Axtarış */}
        <SkeletonBlock className="h-12 w-80 rounded-full max-[1100px]:order-last max-[1100px]:w-full" />

        {/* Dil seçimi və ikonlar */}
        <div className="flex items-center gap-10 max-[1300px]:gap-6">
          <SkeletonBlock className="h-5 w-40 max-[700px]:hidden" />

          <div className="flex items-center gap-6 max-[800px]:gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBlock
                key={index}
                className={`size-6 rounded-full max-[800px]:size-5 ${
                  index === 0 ? "max-[500px]:hidden" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

// Naviqasiya skeleton.
const NavSkeleton = () => {
  return (
    <nav className="mx-auto w-full max-w-7xl px-6 pt-6 pb-8 max-[1100px]:hidden">
      <div className="flex items-center justify-between">
        {NAV_ITEM_WIDTHS.map((width, index) => (
          <SkeletonBlock
            key={index}
            className="h-4"
            style={{ width }}
          />
        ))}

        {/* Ayırıcı xətt */}
        <div className="h-5 w-0.5 animate-pulse bg-gray-200" />

        {NAV_ITEM_WIDTHS_RIGHT.map((width, index) => (
          <SkeletonBlock
            key={index}
            className="h-4"
            style={{ width }}
          />
        ))}
      </div>
    </nav>
  );
};

// Hero skeleton.
const HeroSkeleton = () => {
  return (
    <section className="relative w-full bg-orange-100 fluid">
      <div className="mx-auto flex h-112.5 max-[767px]:h-95 max-w-full items-center justify-between px-6 max-[1000px]:h-auto max-[1000px]:flex-col max-[1000px]:gap-8 max-[1000px]:px-4 max-[1000px]:py-10 max-[800px]:pb-14">
        {/* Sol hissə */}
        <div className="flex w-full flex-col items-center max-[1200px]:w-lg max-[1000px]:w-full">
          <SkeletonBlock className="h-12 w-104 max-w-full bg-black/10 max-[800px]:h-9" />

          {/* Təsvir */}
          <div className="mt-5 flex w-full max-w-lg flex-col items-center gap-2.5">
            <SkeletonBlock className="h-5 w-full bg-black/10" />
            <SkeletonBlock className="h-5 w-3/5 bg-black/10" />
          </div>

          {/* Ödəniş qeydi */}
          <SkeletonBlock className="mt-5 h-9 w-full max-w-lg rounded-full bg-white/50" />

          {/* Düymələr */}
          <div className="mt-5 flex items-center gap-6 max-[500px]:w-full max-[500px]:flex-col max-[500px]:gap-4">
            <SkeletonBlock className="h-12 w-48 rounded-full border border-black/20 bg-black/5 max-[500px]:w-full" />
            <SkeletonBlock className="h-5 w-48 bg-black/10" />
          </div>

          {/* Alt qeyd */}
          <SkeletonBlock className="mt-7 h-5 w-full bg-black/10" />
        </div>

        {/* Sağ hissə */}
        <div className="flex w-160 flex-col items-center gap-4 max-[1200px]:w-104 max-[1000px]:w-full">
          <SkeletonBlock className="h-7 w-32 bg-black/10" />

          <SkeletonBlock className="aspect-square w-88 rounded-sm bg-black/10 max-[1000px]:w-64 max-[500px]:w-48" />
        </div>
      </div>

      {/* Slayder nöqtələri */}
      <div className="absolute bottom-0 left-1/2 flex h-20 w-72 -translate-x-1/2 translate-y-1/2 items-center justify-center gap-6 rounded-full bg-white max-[800px]:h-14 max-[800px]:w-56 max-[800px]:gap-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={`size-4 animate-pulse rounded-full ${
              index === 2 ? "bg-gray-500" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

// Kateqoriya kartı skeleton.
const CategoryCardSkeleton = () => {
  return (
    <div className="flex items-center gap-4 max-[800px]:gap-3">
      <SkeletonBlock className="size-24 shrink-0 rounded-sm max-[800px]:size-16" />

      <div className="flex flex-col gap-2">
        <SkeletonBlock className="h-3 w-14" />
        <SkeletonBlock className="h-5 w-24" />
      </div>
    </div>
  );
};

// Məhsullar bölməsinin skeleton-u.
const ProductsSkeleton = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-16 pb-10 max-[800px]:px-4 max-[800px]:pt-12">
      <SkeletonBlock className="mb-12 h-10 w-md max-w-full max-[800px]:mb-6 max-[800px]:h-8" />

      <div className="grid grid-cols-6 gap-6 max-[1300px]:grid-cols-4 max-[900px]:grid-cols-2 max-[480px]:grid-cols-1">
        {Array.from({ length: 6 }).map((_, index) => (
          <CategoryCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};

// Ana səhifənin yüklənmə görünüşü.
const HomeLoadingComponent = () => {
  return (
    <div
      aria-busy="true"
      aria-label="Yüklənir"
      className=" overflow-y-auto bg-white"
    >
      {/* <HeaderSkeleton /> */}
      {/* <NavSkeleton /> */}

      <main>
        <HeroSkeleton />
        <ProductsSkeleton />
      </main>
    </div>
  );
};

export default HomeLoadingComponent;
