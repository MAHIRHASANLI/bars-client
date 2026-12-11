const BASE_URL = process.env.BASE_URL
//TODO GET - sorgusu
export const getFetchData = async (
  pathname: string = "",
  category: string = ""
) => {
  try {
    const response = await fetch(`${BASE_URL}/${pathname}?${category}`,{
      method:"GET",
      headers: {
        "Content-Type" : "application/json"
      }
    });
    if (!response.ok) {
      throw new Error(`Error: ${response.status} - ${response.statusText}`);
    }
    return response.json();
  } catch (error) {
    throw new Error(`Fetch error: ${error}`);
  }
};