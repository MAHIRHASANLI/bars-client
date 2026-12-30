import type { Metadata } from "next";
import SearchContainer from "@/containers/(main)/search";

type Props = {
  searchParams: Promise<{ query?: string | string[] }>;
};

// ?query=a&query=b halında massiv gəlir, birincisini götürürük
const getQuery = async (searchParams: Props["searchParams"]) => {
  const { query } = await searchParams;
  return (Array.isArray(query) ? query[0] : query)?.trim() ?? "";
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await getQuery(searchParams);
  const shortQuery = query.slice(0, 60);

  const title = shortQuery ? `“${shortQuery}” üzrə axtarış nəticələri` : "Məhsul axtarışı";
  const description = shortQuery
    ? `BARS mağazasında “${shortQuery}” sorğusu üzrə məhsullar, qiymətlər və endirimlər.`
    : "BARS mağazasında qaz avadanlıqları və digər məhsulları axtarın.";

  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "BARS",
      locale: "az_AZ",
    },
    twitter: { card: "summary", title, description },
  };
}

const SearchPage = async ({ searchParams }: Props) => {
  const query = await getQuery(searchParams);

  return <SearchContainer query={query} />;
};

export default SearchPage;