import { BrandAdminSaveDto } from "@/types/brand";
import { deleteFetchData, getFetchData, getFetchDataByPath, postFetchData, putFetchData } from "./base_request";

const BRAND_ENDPOINT = "brand";
const BRAND_ADMIN_ENDPOINT = `${BRAND_ENDPOINT}/admin`;


//! Brands CLIENT REQUEST
export const getDataAllBrands = <T>(): Promise<T[]> => {
    return getFetchData<T>(BRAND_ENDPOINT);
};

//! Brand BY SLUG CLIENT REQUEST
export const getDataBrandBySlug = <T>(slug: string): Promise<T> => {
    return getFetchDataByPath<T>(`${BRAND_ENDPOINT}/${slug}`);
};
//! Brands ADMIN REQUEST
export const getDataBrandsAdmin = <T>(): Promise<T[]> => {
    return getFetchData<T>(BRAND_ADMIN_ENDPOINT );
};
//! Brand BY ID ADMIN REQUEST
export const getDataBrandByIdAdmin = <T>(id: number): Promise<T> => {
    return getFetchDataByPath<T>(`${BRAND_ADMIN_ENDPOINT}/${id}`);
};

//! Brand UPDATE ADMIN
export const putDataBrandAdmin = (
    id: number,
    Brand: BrandAdminSaveDto
) => {
    return putFetchData<BrandAdminSaveDto>(
        `${BRAND_ADMIN_ENDPOINT}/${id}`,
        Brand
    );
};

//! Brand POST ADMIN
export const postDataBrandAdmin = (
    brand: BrandAdminSaveDto
) => {
    return postFetchData<BrandAdminSaveDto>(
        BRAND_ADMIN_ENDPOINT,
        brand
    );
};

//! Brand DELETE ADMIN
export const deleteDataBrandAdmin = (id: number) => {
    return deleteFetchData(`${BRAND_ADMIN_ENDPOINT}/${id}`);
};