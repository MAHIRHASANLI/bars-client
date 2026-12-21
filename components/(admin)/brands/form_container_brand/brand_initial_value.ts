export type BrandFormValues = {
  id: number;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  isPublished: boolean;
  order: number;
  createdAt: string;
  updatedAt: string | null;
};

export const createBrandInitialValues = (): BrandFormValues => ({
  id: 0,
  name: "",
  logoUrl: "",
  websiteUrl: "",

  isPublished: true,
  order: 0,

  createdAt: "",
  updatedAt: null,
});