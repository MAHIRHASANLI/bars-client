import { deleteFetchData, getFetchData, getFetchDataByPath, postFetchData, putFetchData } from "./base_request";
import { ProductAdminFormValues } from "@/types/product";

//! PRODUCTS CLIENT REQUEST
export const getDataProducts = () => {
    return getFetchData("product");
};

//! PRODUCT BY SLUG CLIENT REQUEST
export const getDataProductBySlug = (slug: string) => {
    return getFetchDataByPath(`product/${slug}`);
};
//! PRODUCTS ADMIN REQUEST
export const getDataProductsAdmin = (page: number = 1, pageSize: number = 20) => {
    return getFetchData(
        `product/admin?page=${page}&pageSize=${pageSize}`
    );
};
//! PRODUCT BY ID ADMIN REQUEST
export const getDataProductByIdAdmin = (id: number) => {
    return getFetchDataByPath(`product/admin/${id}`);
};

//! PRODUCT UPDATE ADMIN
export const putDataProductAdmin = (id: number, product: ProductAdminFormValues) => {
    return putFetchData<ProductAdminFormValues>(`product/admin/${id}`, product);
}

//! PRODUCT POST ADMIN
export const postDataProductAdmin = (product: ProductAdminFormValues) => {
    return postFetchData<ProductAdminFormValues>("product/admin", product);
}

//! PEODUCT DELETE ADMIN    
export const deleteDataProductAdmin = (id: number) =>{
     return deleteFetchData(`product/admin/${id}`);
}