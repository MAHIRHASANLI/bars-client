import { notFound } from "next/navigation";

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api`;

//TODO GET - Bütün məlumatlar
export const getFetchData = async <T>(
  pathname: string,
  cache: RequestCache = "default",
): Promise<T[]> => {
  const response = await fetch(`${BASE_URL}/${pathname}`, {
    cache,
  });

  if (!response.ok) {
    const errorData = await response.text();

    console.error("API ERROR:", {
      status: response.status,
      statusText: response.statusText,
      message: errorData,
      url: `${BASE_URL}/${pathname}`,
    });

    throw new Error(`API Error: ${response.status} - ${errorData}`);
  }

  return response.json();
};

// TODO GET BY ID
export const getFetchDataByPath = async <T>(
  pathname: string,
  cache: RequestCache = "default",
): Promise<T> => {
  try {
    const url = `${BASE_URL}/${pathname}`;

    console.log("API URL:", url);

    const response = await fetch(url, {
      cache,
    });

    if (!response.ok) {
      const errorData = await response.text();

      throw new Error(
        `API Error: ${response.status} - ${errorData}`,
      );
    }

    return response.json();
  } catch (error) {
    console.error("Fetch error:", error);
    if (error instanceof Error && error.message.includes("API Error: 404")) notFound();
    throw error;
  }
};

// POST və PUT üçün ortaq funksiya
const sendFetchData = async <TResponse>(
  method: "POST" | "PUT",
  pathname: string,
  dto: unknown,
): Promise<TResponse | null> => {
  const isFormData = dto instanceof FormData;

  try {
    const response = await fetch(`${BASE_URL}/${pathname}`, {
      method,
      // FormData üçün Content-Type-ı brauzer özü qoyur
      headers: isFormData ? undefined : { "Content-Type": "application/json" },
      body: isFormData ? dto : JSON.stringify(dto),
    });

    const data = await response.text();

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${data}`);
    }

    return data ? (JSON.parse(data) as TResponse) : null;
  } catch (error) {
    console.error(`${method} ERROR:`, error);
    throw error;
  }
};

//TODO PUT SORGUSU
export const putFetchData = <TRequest, TResponse = TRequest>(
  pathname: string,
  dto: TRequest,
) => sendFetchData<TResponse>("PUT", pathname, dto);

// TODO: CREATE REQUEST
export const postFetchData = <TRequest, TResponse = TRequest>(
  pathname: string,
  dto: TRequest,
) => sendFetchData<TResponse>("POST", pathname, dto);

// TODO: DELETE REQUEST
export const deleteFetchData = async <TResponse = void>(pathname: string): Promise<TResponse | null> => {
  try {
    const response = await fetch(`${BASE_URL}/${pathname}`, {
      method: "DELETE",
    });

    const data = await response.text();

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${data}`);
    }

    return data ? JSON.parse(data) as TResponse : null;

  } catch (error) {
    console.error("DELETE ERROR:", error);
    throw error;
  }
};



// const response = await fetch(url, {
//     method: "DELETE",
// });

// if (response.status === 204) {
//     toast.success("Kateqoriya uğurla silindi");
// } else if (response.status === 404) {
//     toast.error("Kateqoriya tapılmadı");
// } else {
//     toast.error("Silinmə zamanı xəta baş verdi");
// }


// //
// const response = await fetch(url, {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json",
//     },
//     body: JSON.stringify(data),
// });

// if (response.status === 201) {
//     toast.success("Kateqoriya uğurla yaradıldı");
// } else {
//     toast.error("Kateqoriya yaradılmadı");
// }

// if (response.ok) {
//     toast.success("Kateqoriya uğurla yeniləndi");
// } else if (response.status === 404) {
//     toast.error("Kateqoriya tapılmadı");
// } else {
//     toast.error("Yenilənmə zamanı xəta baş verdi");
// }