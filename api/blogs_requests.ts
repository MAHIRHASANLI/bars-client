import { getFetchData } from "./base_request"

//! BlogCategoriesController
export const getDataBlogCategories =  () => {
    return getFetchData("blogcategories")
};

