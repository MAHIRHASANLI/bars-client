import { CategorySaveType } from "@/types/category";
import {
  deleteFetchData,
  getFetchData,
  getFetchDataByPath,
  postFetchData,
  putFetchData,
} from "./base_request";

const CATEGORY_ENDPOINT = "category";
const CATEGORY_ADMIN_ENDPOINT = `${CATEGORY_ENDPOINT}/admin`;

//! PUBLIC: Bütün kateqoriyaları gətirir
export const getDataAllCategories = <T>(): Promise<T[]> => {
  return getFetchData<T>(CATEGORY_ENDPOINT);
};

//! PUBLIC: Bütün kateqoriyaların CHILDREN lerini gətirir
export const getDataAllCategoryChild = <T>(): Promise<T[]> => {
  return getFetchData<T>(`${CATEGORY_ENDPOINT}/children`,"no-store",);
};

//! PUBLIC: Kateqoriya bölməsində göstəriləcək kateqoriyaları gətirir
export const getDataAllCategoryToSection = <T>(): Promise<T[]> => {
  return getFetchData<T>(`${CATEGORY_ENDPOINT}/section`);
};

//! CATEGORY SEHIFE: SLUG-yə görə konkret kateqoriyanı gətirir
export const getDataBySlugCategory = <T>(slug: string): Promise<T> => {
  return getFetchDataByPath<T>(`${CATEGORY_ENDPOINT}/${slug}`);
};

//! ADMIN: ID-yə görə konkret kateqoriyanı gətirir
export const getDataByIdCategory = <T>(id: number): Promise<T> => {
  return getFetchDataByPath<T>(`${CATEGORY_ADMIN_ENDPOINT}/${id}`,"no-store",);
};

//! ADMIN: Yeni kateqoriya yaradır
export const postDataCategory = (dto: CategorySaveType) => {
  return postFetchData(CATEGORY_ADMIN_ENDPOINT, dto);
};

//! ADMIN: Mövcud kateqoriyanı yeniləyir
export const putDataCategory = (
  id: number,
  dto: CategorySaveType
) => {
  return putFetchData(`${CATEGORY_ADMIN_ENDPOINT}/${id}`, dto);
};

//! ADMIN: ID-yə görə kateqoriyanı silir
export const deleteDataCategory = (id: number) => {
  return deleteFetchData(`${CATEGORY_ADMIN_ENDPOINT}/${id}`);
};