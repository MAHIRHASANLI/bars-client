// Hündürlüyü mətnlə eynidir (h-6), ona görə səhifə tullanmır
const BreadcrumbLoading = () => (
  <li aria-label="Yüklənir" className="flex h-6 items-center gap-2 px-1">
    <span className="h-3 w-24 animate-pulse rounded bg-(--line-color)" />
    <span className="size-3 animate-pulse rounded bg-(--line-color)" />
    <span className="h-3 w-32 animate-pulse rounded bg-(--line-color)" />
  </li>
);

export default BreadcrumbLoading;