// 1. CategoryType
export type CategoryType = {
  id: number;
  name: string;
  slug: string;
  order: number;
  imageUrl: string | null;
  showInNavbar: boolean;
  showInCategorySection: boolean;
  parentId: number | null;
  children: CategoryType[];
};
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
export type CategoryResponseType = CategoryType & {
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

export type NavigationTypes = NavLinkType | CategoryType;