import { ProductCard } from "./product";

// 1. CategoryType
export type CategoryDtoType = {
  id: number;
  name: string;
  slug: string;
  order: number;
  imageUrl: string | null;
  showInNavbar: boolean;
  showInCategorySection: boolean;
  parentId: number | null;
  children: CategoryDtoType[];
};


export type CategoryChildDtoType = {
  id: number;
  name: string;
  
};

export type CategorySectionDtoType = {
  id: number;
  name: string;
  slug: string;
  order: number | null;
  imageUrl: string | null;
  showInCategorySection: boolean;
}

// 2. CategorySaveType
export type CategorySaveType = {
  name: string;
  slug: string;
  order: number | null;
  imageUrl: string | null;
  showInNavbar: boolean;
  showInCategorySection: boolean;
  parentId: number | null;
};


// 3. CategoryResponseType
export type CategoryResponseType = CategoryDtoType & {
  children: CategoryResponseType[];
};


// 4. CategoryUpdateType

export type CategoryUpdateType = CategorySaveType;


export type NavLinkType = {
  name: string;
  slug: string;
  showInNavbar: boolean;
  order: number;
};

export type NavigationTypes = NavLinkType | CategoryDtoType;


export interface CategoryWithProductType {
    id: number;
    name: string;
    slug: string;
    parent?: CategoryWithProductType | null;
    children: CategoryWithProductType[];
    products: ProductCard[];
}