const CountBadgeComponent = ({ children }: { children: number }) => {
  if (children === 0) return null;

  return (
    <span className="absolute -right-2.5 top-0 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-(--logo-color) text-[9px] font-semibold text-white">
      {children}
    </span>
  );
};

export default CountBadgeComponent;