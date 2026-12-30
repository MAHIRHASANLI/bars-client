const LinksSkeleton = () => {
  return (
    <ul className="min-[1000px]:flex min-[1000px]:justify-between min-[1000px]:mb-6 min-[1000px]:gap-4">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <li key={item} className="py-2">
          <div
            className={`h-3 animate-pulse rounded bg-gray-200 ${
              item % 2 === 0 ? "w-20" : "w-28"
            }`}
          />
        </li>
      ))}
    </ul>
  );
};

export default LinksSkeleton;