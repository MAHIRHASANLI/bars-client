export const getImageUrl = (path: string) =>
  path.startsWith("/uploads/")
    ? `${process.env.NEXT_PUBLIC_API_URL}${path}`
    : path;