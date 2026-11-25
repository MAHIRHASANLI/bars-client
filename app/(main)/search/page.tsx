// import SearchResultsComponent from "@/components/(main)/search/search_results";

import SearchContainer from "@/containers/(main)/search";

type Props = {
  searchParams: Promise<{
    query?: string;
  }>;
};

const SearchPage = async ({ searchParams }: Props) => {
    const { query = "" } = await searchParams;
  return <SearchContainer query={query} />;
};

export default SearchPage;
