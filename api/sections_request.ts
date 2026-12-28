import { ProductSectionSaveType } from "@/types/section";
import {
    getFetchData,
    getFetchDataByPath,
    putFetchData,
} from "./base_request";

const SECTION_ENDPOINT = "productsection";
const SECTION_ADMIN_ENDPOINT = `${SECTION_ENDPOINT}/admin`;

//! ADMIN: Bütün ProductSection-ları gətirir
export const getDataAllSection = <T>(): Promise<T[]> => {
    return getFetchData<T>(SECTION_ADMIN_ENDPOINT);
};

//! PUBLIC: Slug-a görə ProductSection və onun məhsullarını gətirir
export const getDataBySlugSectionWithProducts = <T>(slug: string): Promise<T> => {
    return getFetchDataByPath<T>(
        `${SECTION_ENDPOINT}/${slug}`
    );
};

//! PUBLIC: ID-yə görə ProductSection məlumatlarını gətirir
export const getDataByIdSection = <T>(id: number): Promise<T> => {
    return getFetchDataByPath<T>(
        `${SECTION_ENDPOINT}/${id}`
    );
};

//! ADMIN: Mövcud ProductSection məlumatlarını yeniləyir
export const getUpdateSection = (id: number, dto: ProductSectionSaveType) => {
    return putFetchData(
        `${SECTION_ENDPOINT}/${id}`,
        dto
    );
};