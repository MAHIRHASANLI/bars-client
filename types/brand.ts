export type BrandCardDto = {
  id: number;
  name: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  order: number;
  country: string;
};

export type BrandAdminListDto = {
  id: number;
  name: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  order: number;
  country: string;
  isPublished: boolean;
};

export type BrandAdminSaveDto = {
  id: number;
  name: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  isPublished: boolean;
  order: number;
  country: string;
};