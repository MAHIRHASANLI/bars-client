import { StaticImageData } from "next/image";

export type LinkType = {
  slug?: string;
  title: string;
  showInNavbar?: boolean;
  children?: LinkType[];
};

// Main section SLIDERI 
export type HeroSlide = {
  id: number;
  badge: string; // sağ tərəfdə şəklin üstündəki ad (iSpace-də "WATCH SERIES 12")
  title: string;
  subtitle: string;
  image: StaticImageData;
  imageAlt: string;
  link: string;
  cta: string;
  payText: string;
  secondaryCta?: { text: string; link: string };
  bg?: string; // banner fonu
  accent?: string; // başlıq rəngi
  note?: string; // alt haşiyə mətni
};
export type ProductCategoryType = {
  id: number;
  title: string;
  image: StaticImageData;
  href: string;
  badge?: string;
  order:number // məsələn "YENİ"
};
//! ESAS
// Ana səhifədə "category üçün məlumat tipi
export type NavLinkType = {
  name: string;
  slug: string;
  showInNavbar: boolean;
  order: number;
};
export type CategoryType = {
  id: number;
  name: string;
  slug: string;
  order: number;
  imageUrl: string | null |StaticImageData;
  showInNavbar: boolean;
  showInCategorySection: boolean;
  parentId: number | null;
  parent: CategoryType | null;
  children: CategoryType[];
  products?: ProductType[];
};
//TODO Navbarda istifade ucun iki massivi birlesdirecik. ondan oturu tiperide birlesdiririk
export type NavigationType = NavLinkType | CategoryType;
// Ana səhifədə "Yeni məhsullar"-sectionu üçün məlumat tipi
export type ProductBrandType = {
  id: number;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;

  isActive: boolean;
  order: number;

  createdAt: string;
  updatedAt?: string;
};
// Məhsulun məlumatlarını müəyyən edən tip
export type ProductType = {
  id: number;

  title: string;
  subtitle: string;
  slug: string;
  description?: string;

  price: number;
  discountPrice?: number;
  stockQuantity: number;

  badge?: string;

  isPublished: boolean;
  order: number;

  brandId?: number;
  brand?: ProductBrandType;

  categoryId: number;
  productCategory: ProductCategoryType;

  // productImages: ProductImageType[];
  productImages : ProductImageType[];
  createdAt: string;

  metaTitle?: string;
  metaDescription?: string;
};
 
// Məhsulun məlumatlarını müəyyən edən tip
export type ProductImageType = {
  id: number;
  imageUrl: string;
  altText: string;
};
//! ESAS bura qeder
// Kartın məlumatlarını və görünüş variantını müəyyən edir.
export type BusinessAreaCardProps = {
  badge: string;
  title: string;
  description: string;
  image: StaticImageData;
  variant: "large" | "small";
  href:string
};

//! Xəbərlər və bloq yazıları üçün məlumat strukturunu müəyyən edir.
export type NewsItem = {
  id: number | string;
  title: string;
  category: string;
  image: string | StaticImageData;
  date: string;
  text: string[]; // abzaslar massivi
};

export type NewsPostType = {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  slug: string;
  imgUrl: StaticImageData;
};

//! Tərəfdaş kartının məlumat tipini müəyyən edir
export type PartnerType = {
  id: number;
  name: string;
  imgUrl: StaticImageData;
  description: string;
};

//! EHTIYAT HISSELERI
        export type SparePartType = {
          id: number;
          title: string;
          description: string;
          category: string;
          imgUrl: StaticImageData | string;
          slug: string;
        };

//! CONTACT Sehifesi 
export type FeedbackFormInputType = {
  id: string;
  label: string;
  placeholder: string;
  type: "input" | "textarea";
};

//! Texniki Servis - 4ci section da istifade olunur
// Servis kartında göstəriləcək məlumatların tipi
export type ServisPropsType = {
  id: string;
  title: string;
  description: string;
  imgUrl: StaticImageData;
};

//!Texniki Servis - 5ci section da istifade olunur
export type ServiceProcessType = {
 status: "completed" | "active" | "pending";
  title: string;
  description: string;
  imgUrl: StaticImageData;
};

//!Texniki Servis - 6ci section da istifade olunur
//? Iconanin tipi
import { IconType } from "react-icons";

//? Servis əlaqə elementlərinin məlumat tipi
export type ServiceContactItemType = {
  title: string;
  value: string;
  href: string;
  icon:   IconType;
};



// Şirkətin əlaqə məlumatlarını, iş saatlarını və veb-saytını saxlayır
export type ServiceLocationType = {
  name: string;
  address: string;
  phones: string[];
  email: string;
  workingHours: string[];
  website: string;
  mapLink?: string;
  icons: {
    address: IconType;
    phone: IconType;
    email: IconType;
    workingHours: IconType;
    website: IconType;
  };
};

//silinecek
export type StoreType = {
  id: string | number;
  name: string;
  address: string;
  phones: string ;          // bir neçə telefon ola bilər
  hours: string ;           // hər sətir ayrıca: "Bazar: istirahət günü"
  imgUrl?: string | StaticImageData;
    mapUrl?: string;    // qısa Google Maps linki (keçid üçün)
  mapQuery?: string;
  services?: string[];
    district: string;
  url?: string; // filialın öz səhifəsinə keçid
};
//eseas bu olacaq

export type BranchType = {
  id: number;
  order:number;
  name: string;
  address: string;
  workingHours: string;
  phones: string;
  imgUrl: string | StaticImageData;
  district: string;
  url: string;
  mapUrl: string;
  mapQuery: string;
  services: string[];
  isPublished?: boolean
};
