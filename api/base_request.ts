const BASE_URL = "https://localhost:7078/api";

// GET - Bütün məlumatlar
export const getFetchData = async (
  pathname: string = "",
  category: string = ""
) => {
  try {
    const url = `${BASE_URL}/${pathname}?${category}`;

    console.log("FETCH URL:", url);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `API Error: ${response.status} - ${response.statusText}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error("GET FETCH ERROR:", error);
    throw error;
  }
};

// GET BY ID
export const getFetchDataById = async (pathname: string) => {
  try {
    const response = await fetch(`${BASE_URL}/${pathname}`, {
      method: "GET",
      cache: "no-store",
    });

    const data = await response.text();

    console.log("API STATUS:", response.status);
    console.log("API RESPONSE:", data);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${data}`);
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("GET BY ID ERROR:", error);
    throw error;
  }
};