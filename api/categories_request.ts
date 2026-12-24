import { CategoryType } from "@/types/category";
import { getFetchData } from "./base_request";

//! CATEGORIES CLIENT REQUEST
export const getDataAllCategories  = () =>{
    return getFetchData<CategoryType[]>("category");
};