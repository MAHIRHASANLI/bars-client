import { deleteFetchData, getFetchData,   getFetchDataByPath,   postFetchData, putFetchData } from "./base_request";
import { ProductAdminFormValues } from "@/types/product";

const PRODUCT_ENDPOINT = "product";
const PRODUCT_ADMIN_ENDPOINT = `${PRODUCT_ENDPOINT}/admin`;

//! PRODUCTS CLIENT REQUEST
export const getDataProducts = <T>(): Promise<T[]> => {
    return getFetchData<T>(PRODUCT_ENDPOINT);
};

//! PRODUCT BY SLUG CLIENT REQUEST
export const getDataProductBySlug = <T>(slug: string):Promise<T> => {
    return getFetchDataByPath<T>(`${PRODUCT_ENDPOINT}/${slug}`);
};
//! PRODUCTS ADMIN REQUEST
export const getDataProductsAdmin = <T>(page: number = 1, pageSize: number = 20):Promise<T[]> => {
    return getFetchData<T>(
        `${PRODUCT_ADMIN_ENDPOINT}?page=${page}&pageSize=${pageSize}`
    );
};
//! PRODUCT BY ID ADMIN REQUEST
export const getDataProductByIdAdmin = <T>(id: number):Promise<T> => {
    return getFetchDataByPath<T>(`${PRODUCT_ADMIN_ENDPOINT}/${id}`);
};


//! PRODUCT UPDATE ADMIN
export const putDataProductAdmin = (id: number, body: FormData) => {
    return putFetchData<FormData>(`${PRODUCT_ADMIN_ENDPOINT}/${id}`, body);
};

//! PRODUCT POST ADMIN
export const postDataProductAdmin = (body: FormData) => {
    return postFetchData<FormData>(PRODUCT_ADMIN_ENDPOINT, body);
};

// //! PRODUCT UPDATE ADMIN
// export const putDataProductAdmin = (
//     id: number,
//     product: ProductAdminFormValues
// ) => {
//     return putFetchData<ProductAdminFormValues>(
//         `${PRODUCT_ADMIN_ENDPOINT}/${id}`,
//         product
//     );
// };

// //! PRODUCT POST ADMIN
// export const postDataProductAdmin = (
//     product: ProductAdminFormValues
// ) => {
//     return postFetchData<ProductAdminFormValues>(
//         PRODUCT_ADMIN_ENDPOINT,
//         product
//     );
// };

//! PRODUCT DELETE ADMIN
export const deleteDataProductAdmin = (id: number) => {
    return deleteFetchData(`${PRODUCT_ADMIN_ENDPOINT}/${id}`);
};