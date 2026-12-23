import { BranchType, BusinessAreaCardProps, CategoryType, NavigationType, NavLinkType, NewsItem, NewsPostType, PartnerType, ProductCategoryType, ProductType, StoreType } from "@/types/links";
import img from "@/images/saygac-temiri-img.png";
import { ServiceType } from "@/sections/(main)/home/services_and_more_section";

//? --------------------------------------ANA SEHIFE--------------------------------------------------------------------------
//! ANA SEHIFEDE-2-cu section | butun mehsullar ve category sehifesinde ilk section datalari
export const allProductsCatecorySectionDatas: ProductCategoryType[] = [
  // Yapışdırıcılar
  {
    id: 1,
    title: "Yapışdırıcılar",
    image: img,
    href: "adhesives",
    badge: "YENİ",
  },
    // Qaz sayğacları
  {
    id: 8,
    title: "Turbin tipli qaz sayğacları",
    image: img,
    href: "meters/turbine-gas-meters",
  },
  {
    id: 9,
    title: "Rotor tipli qaz sayğacları",
    image: img,
    href: "/category/meters/rotary-gas-meters",
  },
  {
    id: 11,
    title: "Korrektorlar",
    image: img,
    href: "/category/meters/correctors",
    badge: "YENİ",
  },
  // Qaz tənzimləyiciləri və filtrləri
  {
    id: 14,
    title: "Qaz tənzimləyiciləri",
    image: img,
    href: "/category/gas-regulators",
    badge: "YENİ",
  },
  {
    id: 15,
    title: "Qaz filtrləri",
    image: img,
    href: "/category/gas-filters",
    badge: "populyar",
  },

  // Qaz bağlayıcı klapanlar
  {
    id: 16,
    title: "Qaz bağlayıcı klapanlar",
    image: img,
    href: "/category/gas-shut-off-valves",
  },
  // Qaz alarm cihazları
  {
    id: 22,
    title: "CO detektorları",
    image: img,
    href: "/category/gas-alarm-devices/co-detectors",
  },
  {
    id: 23,
    title: "CH₄ detektorları",
    image: img,
    href: "/category/gas-alarm-devices/ch4-detectors",
  },
  {
    id: 24,
    title: "CH₄ + CO detektorları",
    image: img,
    href: "/category/gas-alarm-devices/ch4-co-detectors",
  },

  // Digər məhsullar
  {
    id: 25,
    title: "ŞQTM",
    image: img,
    href: "/category/gas-regulator-stations",
  },
  {
    id: 26,
    title: "Su sayğacları",
    image: img,
    href: "/category/water-meters",
  },
  {
    id: 27,
    title: "Ozon generatorları",
    image: img,
    href: "/category/ozone-generators",
  },
  {
    id: 28,
    title: "Manometrlər",
    image: img,
    href: "/category/pressure-gauges",
  },
  {
    id: 29,
    title: "Kranlar",
    image: img,
    href: "/category/valves",
  },
  {
    id: 30,
    title: "Qaz sayğacı ehtiyat hissələri",
    image: img,
    href: "/category/spare-parts/gas-meter-spare-parts",
  },
];

export const productSections = [
  { id: 1, title: "Keyfiyyət BARS ilə başlayır" },
  { id: 2, title: "Yeni məhsullar" },
  { id: 3, title: "Peşəkar qaz həlləri — ENERJİ-N" },
  { id: 4, title: "Sifarişinizi tez bir zamanda rəsmiləşdirin" },
  { id: 5, title: "Ehtiyat hissələri" },
  { id: 6, title: "Sürətli alış" },
];

//! ANA SEHIFEDE-3-cu section | Yeni məhsullar bölməsinin datalari 
export const newProductsCectionDatas: ProductType[] = [
  {
    id: 1,
    badge: "ENDIRIMLI",
    title: "Smart qaz sayğacı",
    subtitle: "NB-IoT modemli, məsafədən oxunan yeni nəsil sayğac.",
    price: 3200,
    oldPrice: 3500,
    imgUrls: [img],
    category: "meters/smart-gas-meters",
  },
  {
    id: 2,
    badge: "endirimli",
    title: "Ultrasəs sayğac",
    subtitle: "Yüksək dəqiqlik, hərəkət edən hissə yoxdur.",
    price: 1800,
    oldPrice: 3500,
    imgUrls: [img],
    category: "meters/ultrasonic-gas-meters",
  },
  {
    id: 3,
    badge: "YENİ",
    title: "Qaz korrektoru",
    subtitle: "Həcmi təzyiq və temperatura görə standart şəraitə gətirir.",
    price: 400,
    imgUrls: [img],
    category: "meters/correctors",
  },
  {
    id: 4,
    badge: "SERTİFİKATLI",
    title: "Qaz tənzimləyicisi",
    subtitle: "Sabit çıxış təzyiqi, təhlükəsiz istismar.",
    price: 1000,
    imgUrls: [img],
    category: "gas-regulators",
  },
  {
    id: 5,
    badge: "endirimli",
    title: "Qaz detektoru",
    subtitle: "Qaz sızmasını erkən aşkar edir və siqnal verir.",
    price: 60,
    oldPrice: 500,
    imgUrls: [img],
    category: "gas-alarm-devices",
  },
  {
    id: 6,
    badge: "YENİ",
    title: "Qaz filtri",
    subtitle: "Xətti çirkdən qoruyur, avadanlığın ömrünü uzadır.",
    price: 450,
    imgUrls: [img],
    category: "gas-filters",
  },
  {
    id: 7,
    badge: "YENİ",
    title: "Nömrə Bir yapışdırıcı",
    subtitle: "Dözümlü tikinti yapışdırıcısı, daxili və xarici işlər üçün.",
    price: 12,
    imgUrls: [img],
    category: "adhesives",
  },
];

//! ANA SEHIFEDE-5-cu section | ServicesAndMoreSection Xidmətlər, çatdırılma və digər imkanlar
export  const servicesAndMoreSectionDatas: ServiceType[] = [
    {
      id: "delivery",
      label: "Çatdırılma",
      tone: "neutral",
      title: [
        { text: "Onlayn sifariş", accent: true },
        { text: " edin və obyektinizə çatdırılma əldə edin." },
      ],
    },
    {
      id: "installation",
      label: "Quraşdırma",
      tone: "blue",
      title: [
        { text: "Sertifikatlı mütəxəssislərlə " },
        { text: "peşəkar quraşdırma", accent: true },
        { text: " sifariş edin." },
      ],
    },
    {
      id: "installment",
      label: "Taksit və kredit",
      tone: "blue",
      title: [
        { text: "Xüsusi ödəniş şərtləri əldə edin. " },
        { text: "Faizsiz, hissə-hissə ödəyin.", accent: true },
      ],
    },
    {
      id: "sale",
      label: "Kampaniya",
      tone: "green",
      title: [
        { text: "Ən sərfəli qiymətləri tapın", accent: true },
        { text: " və alış-veriş edin." },
      ],
    },
    {
      id: "trade-in",
      label: "Trade in",
      tone: "blue",
      title: [
        { text: "Köhnə " },
        { text: "qaz sayğacınızı", accent: true },
        { text: " yenisi ilə dəyişin." },
      ],
    },
    {
      id: "service",
      label: "Servis və kalibrləmə",
      tone: "orange",
      title: [
        { text: "Avadanlığınızı " },
        { text: "təhlükəsizlik yoxlamasından", accent: true },
        { text: " keçirin." },
      ],
    },
    {
      id: "consulting",
      label: "Məsləhət",
      tone: "neutral",
      title: [
        { text: "Mütəxəssislə danışın, " },
        { text: "sizə uyğun avadanlığı", accent: true },
        { text: " seçin." },
      ],
    },
];

//! ANA SEHIFEDE-6-cu section | Fəaliyyət istiqamətlərinin məlumatları, Şirkətlərin fəaliyyət istiqamətləri 
export const businessAreasSectionDatas:BusinessAreaCardProps[] = [
         {
        variant: "large" as const,
        image: img,
        href:"https://bars.com.az",
        badge: "BARS",
        title: "Tikinti materialları",
        description:
            "Yapışdırıcılar və tikinti işləri üçün müxtəlif məhsulların satışı.",
        },
    {
      variant: "small" as const,
      image: img,
       href: "https://energyservis.az",
      badge: "ENERGY SERVIS",
      title: "Servis və texniki xidmət",
      description:
        "Sənaye və qaz avadanlıqlarının təmiri, texniki xidməti və diaqnostikası.",
    },
   
    {
      variant: "small" as const,
      image: img,
      href: "https://enerji-n.com",
      badge: "ENERJI-N MMC",
      title: "Qaz və sənaye avadanlıqları",
      description:
        "Qaz infrastrukturu üçün ölçmə, tənzimləmə və idarəetmə avadanlıqları.",
    },
];

//! ANA SEHIFEDE-7-cu section | BARS məhsullarının təqdimatı bolmesi
export const barsProductsDatas: ProductType[] = [
  {
    id: 13,
    badge: "ENDİRİM",
    title: "Montaj yapışdırıcısı",
    subtitle: "Müxtəlif səthlərin möhkəm yapışdırılması üçün.",
    description : "Bu mehsul descriptionudur. bacardigimiz qeder uzun tutmaga calismaliyiq",
    price: 6.5,
    oldPrice: 8.5,
    imgUrls: [img],
    category: "/category/adhesives/marble-adhesives",
  },
  {
    id: 1,
    badge: "POPULYAR",
    title: "Montaj yapışdırıcısı",
    subtitle: "Müxtəlif səthlərin möhkəm yapışdırılması üçün.",
    description : "Bu mehsul descriptionudur. bacardigimiz qeder uzun tutmaga calismaliyiq",
    price: 8.5,
    imgUrls: [img],
    category: "/category/adhesives/marble-adhesives",
  },
  {
    id: 12,
    badge: "endirim",
    title: "Montaj yapışdırıcısı",
    subtitle: "Müxtəlif səthlərin möhkəm yapışdırılması üçün.",
    description : "Bu mehsul descriptionudur. bacardigimiz qeder uzun tutmaga calismaliyiq",
    price: 4.5,
    oldPrice: 8.5,
    imgUrls: [img],
    category: "/category/adhesives/marble-adhesives",
  },
  {
    id: 1321,
    badge: "POPULYAR",
    title: "Montaj yapışdırıcısı",
    subtitle: "Müxtəlif səthlərin möhkəm yapışdırılması üçün.",
    description : "Bu mehsul descriptionudur. bacardigimiz qeder uzun tutmaga calismaliyiq",
    price: 8.5,
    imgUrls: [img],
    category: "/category/adhesives/marble-adhesives",
  },
  {
    id: 2,
    badge: "POPULYAR",
    title: "Silikon yapışdırıcı",
    subtitle: "Təmir və quraşdırma işləri üçün praktik həll.",
    description : "Bu mehsul descriptionudur. bacardigimiz qeder uzun tutmaga calismaliyiq",
    price: 6.5,
    imgUrls: [img],
    category: "/category/adhesives/silicones",
  },
  {
    id: 3,
    badge: "YENİ",
    title: "Universal yapışdırıcı",
    subtitle: "Müxtəlif məişət və təmir işlərində istifadə üçün.",
    description : "Bu mehsul descriptionudur. bacardigimiz qeder uzun tutmaga calismaliyiq",
    price: 10,
    imgUrls: [img],
    category: "/category/adhesives/universal-adhesives",
  },
];

//! ANA SEHIFEDE-8-cu section | Xəbərlər və faydalı məlumatlar
export const newsSectionDatas :NewsPostType[]= [
  {
    id: 1,
    title: "Qaz filtrlərinin qaz sistemlərində rolu",
    description:
      "Qaz filtrləri qaz xəttindəki toz və mexaniki hissəcikləri tutaraq avadanlıqların etibarlı və uzunmüddətli işləməsinə kömək edir.",
    category: "Faydalı məlumat",
    date: "2026-10-10",
    slug: "qaz-filtrlerinin-qaz-sistemlerinde-rolu",
    imgUrl:img
  },
  {
    id: 2,
    title: "Qaz tənzimləyicisi seçərkən nələrə diqqət edilməlidir?",
    description:
      "Qaz tənzimləyicisi seçərkən iş təzyiqi, tələb olunan qaz sərfi və sistemin texniki xüsusiyyətləri nəzərə alınmalıdır.",
    category: "Faydalı məlumat",
    date: "2026-10-12",
    slug: "qaz-tenzimleyicisi-secerken-diqqet-edilmeli-meqamlar",
    imgUrl:img
  },
  {
    id: 3,
    title: "BARS məhsul çeşidi ilə tanış olun",
    description:
      "Qaz və tikinti avadanlıqları, yapışdırıcılar və digər texniki məhsullarla bağlı çeşidimizi kəşf edin.",
    category: "Şirkət xəbərləri",
    date: "2026-10-14",
    slug: "bars-mehsul-cesidi",
    imgUrl:img
  },
  {
    id: 4,
    title: "Qaz detektorları nə üçün vacibdir?",
    description:
      "Qaz detektorları mühitdə qaz sızmasını aşkar etməyə və potensial təhlükələr barədə vaxtında xəbərdarlıq etməyə kömək edir.",
    category: "Faydalı məlumat",
    date: "2026-10-16",
    slug: "qaz-detektorlarinin-ehemiyyeti",
    imgUrl:img 
  },
  {
    id: 5,
    title: "Sənaye avadanlıqlarına düzgün texniki qulluq",
    description:
      "Müntəzəm texniki yoxlama və istehsalçının tələblərinə uyğun qulluq avadanlıqların iş etibarlılığını qorumağa kömək edir.",
    category: "Faydalı məlumat",
    date: "2026-10-18",
    slug: "senaye-avadanliqlarina-texniki-qulluq",
    imgUrl:img 
  },
];


//! ANA SEHIFEDE-9-cu section | ENERJİ-N qaz və sənaye avadanlıqları bolmesi
export const enerjiNProductsDatas: ProductType[] = [
  {
    id: 1,
    badge: "POPULYAR",
    title: "Qaz təzyiq tənzimləyicisi",
    subtitle: "Qaz təzyiqinin tələb olunan səviyyədə tənzimlənməsi üçün.",
    price: 2900,
    oldPrice: 3000,
    imgUrls: [img],
    category: "qaz-tezyiq-tenzimleyicisi",
  },
  {
    id: 2,
    badge: "POPULYAR",
    title: "Qaz filtri",
    subtitle: "Qaz xəttini mexaniki çirklərdən və hissəciklərdən qorumaq üçün.",
    price: 489,
    oldPrice: 1000,
    imgUrls: [img],
    category: "qaz-filtri",
  },
  {
    id: 3,
    badge: "YENİ",
    title: "Qaz sayğacı",
    subtitle: "Qaz sərfiyyatının dəqiq ölçülməsi üçün nəzərdə tutulmuş avadanlıq.",
    price: 489,
    oldPrice: 1000,
    imgUrls: [img],
    category: "qaz-saygaci",
  },
  {
    id: 4,
    badge: "POPULYAR",
    title: "Elektromaqnit klapan",
    subtitle: "Qaz axınının avtomatik idarə olunması və bağlanması üçün.",
    price: 489,
    oldPrice: 1000,
    imgUrls: [img],
    category: "elektromaqnit-klapan",
  },
  {
    id: 5,
    badge: "POPULYAR",
    title: "Qaz korrektorı",
    subtitle: "Qaz sərfiyyatının ölçülməsi üçün düzəlişlərin aparılmasına kömək edir.",
    price: 489,
    oldPrice: 1000,
    imgUrls: [img],
    category: "qaz-korrektoru",
  },
  {
    id: 12,
    badge: "YENİ",
    title: "Qaz tənzimləyici şkaf",
    subtitle: "Qaz təzyiqinin tənzimlənməsi üçün kompakt texniki həll.",
    price: 489,
    oldPrice: 1000,
    imgUrls: [img],
    category: "qaz-tenzimleyici-skaf",
  },
];

//! ANA SEHIFEDE-10-cu section | Tərəfdaş şirkətlərin məlumatları. Tərəfdaş brendlər 
import imgPartner from "@/images/third_section-img.webp";
export const partnershipsSectionDatas:PartnerType[] = [
    {
      id:157,name: "MADAS",
      imgUrl: imgPartner,
      description:
        "Qaz təzyiq tənzimləyiciləri və qaz avadanlıqları istehsalçısı.",
    },
    {
      id:71,name: "ELSTER",
      imgUrl: imgPartner,
      description: "Qazın ölçülməsi və ölçmə sistemləri sahəsində brend.",
    },
    {
      id:15,name: "STATÜGAS",
      imgUrl: imgPartner,
      description: "Qaz avadanlıqları sahəsində tərəfdaş brend.",
    },
    {
      id:17,name: "EUROMET",
      imgUrl: imgPartner,
      description: "Qaz sənayesi üçün avadanlıqlar sahəsində tərəfdaş.",
    },
    {
      id:133,name: "TORK",
      imgUrl: imgPartner,
      description: "Qaz detektorları və sənaye avadanlıqları brendi.",
    },
    {
      id:13,name: "ELGAS",
      imgUrl: imgPartner,
      description:
        "Qaz həcminin ölçülməsi və korrektorlar sahəsində ixtisaslaşmış brend.",
    },
    {
      id:21,name: "BROEN",
      imgUrl: imgPartner,
      description: "Sənaye və boru sistemləri üçün armatur həlləri.",
    },
];

import { FiPackage, FiHeadphones, FiTruck } from "react-icons/fi";

//! ANA SƏHİFƏDƏ - 11-ci section
export const benefitsSectionDatas = [
  {
    title: "Geniş məhsul çeşidi",
    description:
      "Tikinti materialları, yapışdırıcılar və qaz avadanlıqları ilə ehtiyaclarınıza uyğun həllər.",
    icon: FiPackage,
    href: "/products",
  },
  {
    title: "Peşəkar məsləhət",
    description:
      "Layihənizə və texniki tələblərinizə uyğun məhsulların seçilməsi üçün sizə dəstək oluruq.",
    icon: FiHeadphones,
    href: "/contact",
  },
  {
    title: "Topdan satış imkanları",
    description:
      "Biznesinizin ehtiyaclarına uyğun məhsul təchizatı və əməkdaşlıq imkanları.",
    icon: FiTruck,
    href: "/contact",
  },
];
//! ANA SEHIFEDE-12ci section | Quick Order section. Sürətli sifariş bölməsi "Sifarişinizi tez bir zamanda rəsmiləşdirin
export const quickOrderSectionDatas: ProductType[] = [
  {
    id: 1,
    badge: "POPULYAR",
    title: "Qaz təzyiq tənzimləyicisi",
    subtitle: "Qaz təzyiqinin tələb olunan səviyyədə tənzimlənməsi üçün.",
    price: 2900,
    oldPrice: 3000,
    imgUrls: [img],
    category: "qaz-tezyiq-tenzimleyicisi",
  },
  {
    id: 2,
    badge: "POPULYAR",
    title: "Qaz filtri",
    subtitle: "Qaz xəttini mexaniki çirklərdən və hissəciklərdən qorumaq üçün.",
    price: 850,
    oldPrice: 1240,
    imgUrls: [img],
    category: "qaz-filtri",
  },
  {
    id: 3,
    badge: "YENİ",
    title: "Qaz sayğacı",
    subtitle: "Qaz sərfiyyatının dəqiq ölçülməsi üçün nəzərdə tutulmuş avadanlıq.",
    price: 850,
    oldPrice: 1240,
    imgUrls: [img],
    category: "qaz-saygaci",
  },
  {
    id: 4,
    badge: "POPULYAR",
    title: "Elektromaqnit klapan",
    subtitle: "Qaz axınının avtomatik idarə olunması və bağlanması üçün.",
    price: 850,
    oldPrice: 1240,
    imgUrls: [img],
    category: "elektromaqnit-klapan",
  },
  {
    id: 5,
    badge: "POPULYAR",
    title: "Qaz korrektorı",
    subtitle: "Qaz sərfiyyatının ölçülməsi üçün düzəlişlərin aparılmasına kömək edir.",
    price: 850,
    oldPrice: 1240,
    imgUrls: [img],
    category: "qaz-korrektoru",
  },
  {
    id: 6,
    badge: "YENİ",
    title: "Qaz tənzimləyici şkaf",
    subtitle: "Qaz təzyiqinin tənzimlənməsi üçün kompakt texniki həll.",
    price: 850,
    oldPrice: 1240,
    imgUrls: [img],
    category: "qaz-tenzimleyici-skaf",
  },
];

//! ANA SEHIFEDE-13cu section | SparePartsSection Ehtiyat hissələrinin təqdimatı 
export const sparePartsSectionDatas: ProductType[] = [
  {
    id: 1,
    badge: "satisda var",
    title: "Qaz sayğacı ehtiyat hissələri",
    subtitle:
      "Qaz sayğaclarının təmiri və texniki xidməti üçün ehtiyat hissələri.",
    price: 2200,
    imgUrls: [img],
    category: "qaz-saygaci-ehtiyat-hisseleri",
  },
  {
    id: 2,
    badge: "pupulyar",
    title: "Qaz tənzimləyici hissələri",
    subtitle:
      "Qaz təzyiq tənzimləyiciləri üçün uyğun ehtiyat hissələri.",
    price: 500,
    imgUrls: [img],
    category: "qaz-tenzimleyici-ehtiyat-hisseleri",
  },
  {
    id: 3,
    badge: "pupulyar",
    title: "Qaz filtri hissələri",
    subtitle:
      "Qaz filtrlərinin texniki xidməti üçün ehtiyat detallar.",
    price: 1234,
    imgUrls: [img],
    category: "qaz-filtri-ehtiyat-hisseleri",
  },
  {
    id: 4,
    badge: "endirimli",
    title: "Klapan ehtiyat hissələri",
    subtitle:
      "Qaz klapanlarının təmiri və texniki xidməti üçün ehtiyat hissələri.",
    price: 230,
    oldPrice: 400,
    imgUrls: [img],
    category: "klapan-ehtiyat-hisseleri",
  },
  {
    id: 5,
    badge: "endirimli",
    title: "Sayğac aksesuarları",
    subtitle: "Qaz sayğaclarının quraşdırılması və istifadəsi üçün aksesuarlar.",
    price: 100,
    oldPrice: 230,
    imgUrls: [img],
    category: "saygac-aksesuarları",
  },
];

 //!---ESASLAR___________________------------------------------------------
export const navLinkDatas: NavLinkType[] = [
  {
    name: "Axtarış nəticələri",
    slug: "/search",
    showInNavbar: false,
    order: 100,
  },
  {
    name: "Ustalar üçün",
    slug: "/ustalar-ucun",
    showInNavbar: true,
    order: 200,
  },
    {
    name: "Seçilmişlər",
    slug: "/favorites",
    showInNavbar: false,
    order: 200,
  },
  {
    name: "Filiallar",
    slug: "/branches",
    showInNavbar: true,
    order: 300,
  },
  {
    name: "Texniki servis",
    slug: "/isupport",
    showInNavbar: true,
    order: 400,
  },
  {
    name: "Brendlər",
    slug: "/brands",
    showInNavbar: true,
    order: 500,
  },
  {
    name: "Əlaqə",
    slug: "/contact",
    showInNavbar: true,
    order: 600,
  },
];
export const categoryDatas: CategoryType[] = [
  {
    id: 1,
    name: "Yapışdırıcılar",
    slug: "adhesives",
    order: 1,
    imageUrl: img,
    showInNavbar: true,
    showInCategorySection: true,
    parentId: null,
    children: [
      {
        id: 2,
        name: "Bütün yapışdırıcılar",
        slug: "adhesives",
        order: 1,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 1,
        children: [],
      },
      {
        id: 3,
        name: "Mərmər yapışdırıcıları",
        slug: "marble-adhesives",
        order: 2,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 1,
        children: [],
      },
      {
        id: 4,
        name: "Silikonlar",
        slug: "silicones",
        order: 3,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 1,
        children: [],
      },
      {
        id: 5,
        name: "Penalar",
        slug: "construction-foams",
        order: 4,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 1,
        children: [],
      },
      {
        id: 6,
        name: "Universal yapışdırıcılar",
        slug: "universal-adhesives",
        order: 5,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 1,
        children: [],
      },
      {
        id: 7,
        name: "Sənaye yapışdırıcıları",
        slug: "industrial-adhesives",
        order: 6,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 1,
        children: [],
      },
    ],
  },
  {
    id: 8,
    name: "Qaz sayğacları",
    slug: "meters",
    order: 2,
    imageUrl: img,
    showInNavbar: true,
    showInCategorySection: true,
    parentId: null,
    children: [
      {
        id: 9,
        name: "Bütün sayğaclar",
        slug: "meters",
        order: 1,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 8,
        children: [],
      },
      {
        id: 10,
        name: "Turbin tipli qaz sayğacları",
        slug: "turbine-gas-meters",
        order: 2,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 8,
        children: [],
      },
      {
        id: 11,
        name: "Rotor tipli qaz sayğacları",
        slug: "rotary-gas-meters",
        order: 3,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 8,
        children: [],
      },
      {
        id: 12,
        name: "Ultrasəs tipli qaz sayğacları",
        slug: "ultrasonic-gas-meters",
        order: 4,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 8,
        children: [],
      },
      {
        id: 13,
        name: "Korrektorlar",
        slug: "correctors",
        order: 5,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 8,
        children: [],
      },
      {
        id: 14,
        name: "Mexaniki qaz sayğacları",
        slug: "mechanical-gas-meters",
        order: 6,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 8,
        children: [],
      },
      {
        id: 15,
        name: "Smart qaz sayğacları",
        slug: "smart-gas-meters",
        order: 7,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 8,
        children: [],
      },
    ],
  },
  {
    id: 16,
    name: "Qaz tənzimləyiciləri",
    slug: "gas-regulators",
    order: 3,
    imageUrl: img,
    showInNavbar: true,
    showInCategorySection: true,
    parentId: null,
    children: [],
  },
  {
    id: 17,
    name: "Qaz bağlayıcı klapanlar",
    slug: "gas-shut-off-valves",
    order: 4,
    imageUrl: img,
    showInNavbar: true,
    showInCategorySection: true,
    parentId: null,
    children: [
      {
        id: 18,
        name: "Bütün qaz bağlayıcı klapanlar",
        slug: "gas-shut-off-valves",
        order: 1,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 17,
        children: [],
      },
      {
        id: 19,
        name: "Maqnit bağlayıcı klapanlar",
        slug: "solenoid-valves",
        order: 2,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 17,
        children: [],
      },
      {
        id: 20,
        name: "Atıcı-bağlayıcı klapanlar",
        slug: "shut-off-valves",
        order: 3,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 17,
        children: [],
      },
      {
        id: 21,
        name: "Qoruyucu klapanlar",
        slug: "safety-valves",
        order: 4,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 17,
        children: [],
      },
      {
        id: 22,
        name: "Normalda bağlı klapanlar",
        slug: "normally-closed-valves",
        order: 5,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 17,
        children: [],
      },
    ],
  },
  {
    id: 23,
    name: "Qaz alarm cihazları",
    slug: "gas-alarm-devices",
    order: 5,
    imageUrl: img,
    showInNavbar: true,
    showInCategorySection: false,
    parentId: null,
    children: [
      {
        id: 24,
        name: "Bütün qaz alarm cihazları",
        slug: "gas-alarm-devices",
        order: 1,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 23,
        children: [],
      },
      {
        id: 25,
        name: "CO detektorları",
        slug: "co-detectors",
        order: 2,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 23,
        children: [],
      },
      {
        id: 26,
        name: "CH₄ detektorları",
        slug: "ch4-detectors",
        order: 3,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 23,
        children: [],
      },
      {
        id: 27,
        name: "CH₄ + CO detektorları",
        slug: "ch4-co-detectors",
        order: 4,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 23,
        children: [],
      },
    ],
  },
  {
    id: 28,
    name: "Qaz filtrləri",
    slug: "gas-filters",
    order: 6,
    imageUrl: null,
    showInNavbar: true,
    showInCategorySection: true,
    parentId: null,
    children: [],
  },
  {
    id: 29,
    name: "Digər",
    slug: "spare-parts",
    order: 7,
    imageUrl: null,
    showInNavbar: true,
    showInCategorySection: false,
    parentId: null,
    children: [
      {
        id: 30,
        name: "Bütün digər məhsullar",
        slug: "spare-parts",
        order: 1,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: false,
        parentId: 29,
        children: [],
      },
      {
        id: 31,
        name: "Su sayğacları",
        slug: "water-meters",
        order: 2,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 29,
        children: [],
      },
      {
        id: 32,
        name: "ŞQTM",
        slug: "gas-regulator-stations",
        order: 3,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 29,
        children: [],
      },
      {
        id: 33,
        name: "Ozon generatorları",
        slug: "ozone-generators",
        order: 4,
        imageUrl: img,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 29,
        children: [],
      },
      {
        id: 34,
        name: "Manometrlər",
        slug: "pressure-gauges",
        order: 5,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 29,
        children: [],
      },
      {
        id: 35,
        name: "Kranlar",
        slug: "valves",
        order: 6,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 29,
        children: [],
      },
      {
        id: 36,
        name: "Qaz sayğacı ehtiyat hissələri",
        slug: "gas-meter-spare-parts",
        order: 7,
        imageUrl: null,
        showInNavbar: true,
        showInCategorySection: true,
        parentId: 29,
        children: [],
      },
    ],
  },
  
];
  // Kateqoriyaları və adi linkləri birləşdirir.
export const allNavigationDatas: NavigationType[] = [
    ...categoryDatas,
    ...navLinkDatas,
  ].sort((a, b) => a.order - b.order);

 export const productDatas: ProductType[] = [
  // ───────── YAPIŞDIRICILAR ─────────
  { id: 1,isPublished:true, description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",badge: "POPULYAR", title: "Mərmər yapışdırıcısı", slug: "mermer-yapishdiricisi", subtitle: "Mərmər və təbii daş üçün yüksək möhkəmlikli yapışdırıcı.", price: 14.5, imgUrls: [img,img,img], category: "marble-adhesives" },
  { id: 2, isPublished:true,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",badge: "YENİ", title: "Ağ mərmər yapışdırıcısı", slug: "ag-mermer-yapishdiricisi", subtitle: "Açıq rəngli daşlarda iz qoymayan xüsusi tərkib.", price: 18, oldPrice: 21, imgUrls: [img,img,img], category: "marble-adhesives" },

  { id: 3, description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",badge: "POPULYAR", title: "Sanitar silikon", slug: "sanitar-silikon", subtitle: "Rütubətə davamlı, göbələk əleyhinə silikon.", price: 6.5, imgUrls: [img,img,img], category: "silicones" },
  { id: 4, description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",title: "Neytral silikon", slug: "neytral-silikon", subtitle: "Şüşə və metal səthlər üçün korroziya yaratmayan silikon.", price: 7.8, imgUrls: [img,img,img], category: "silicones" },

  { id: 5, description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",badge: "ENDİRİM", title: "Montaj penası", slug: "montaj-penasi", subtitle: "Pəncərə və qapı boşluqlarının doldurulması üçün.", price: 9, oldPrice: 11, imgUrls: [img,img,img], category: "construction-foams" },
  { id: 6, isPublished:true,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",title: "Peşəkar pena (tapançalı)", slug: "peshekar-pena-tapanchali", subtitle: "Tapança ilə istifadə üçün yüksək həcmli pena.", price: 12.5, imgUrls: [img,img,img], category: "construction-foams" },

  { id: 7, description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",badge: "POPULYAR", title: "Universal yapışdırıcı", slug: "universal-yapishdirici", subtitle: "Müxtəlif məişət və təmir işlərində istifadə üçün.", price: 10, imgUrls: [img,img,img], category: "universal-adhesives" },
  { id: 8,isPublished:true, description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",badge: "YENİ", title: "Şəffaf universal yapışdırıcı", slug: "sheffaf-universal-yapishdirici", subtitle: "Quruduqdan sonra şəffaf qalan sürətli yapışdırıcı.", price: 8.5, imgUrls: [img,img,img], category: "universal-adhesives" },

  { id: 9, description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir",badge: "SERTİFİKATLI", title: "Sənaye montaj yapışdırıcısı", slug: "senaye-montaj-yapishdiricisi", subtitle: "Ağır yüklər və sənaye istifadəsi üçün.", price: 24, imgUrls: [img,img,img], category: "industrial-adhesives" },
  { id: 10,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "İki komponentli epoksi", slug: "iki-komponentli-epoksi", subtitle: "Metal və beton səthlər üçün yüksək möhkəmlik.", price: 32, oldPrice: 38, imgUrls: [img,img,img], category: "industrial-adhesives" },

  // ───────── QAZ SAYĞACLARI ─────────
  { id: 11,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "SERTİFİKATLI", title: "Turbin tipli qaz sayğacı G100", slug: "turbin-tipli-qaz-saygaci-g100", subtitle: "Yüksək sərfli xətlər üçün turbin sayğacı.", price: 4200, imgUrls: [img,img,img], category: "meters/turbine-gas-meters" },
  { id: 12,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Turbin tipli qaz sayğacı G250", slug: "turbin-tipli-qaz-saygaci-g250", subtitle: "Sənaye obyektləri üçün geniş ölçmə diapazonu.", price: 6800, oldPrice: 7200, imgUrls: [img,img,img], category: "meters/turbine-gas-meters" },

  { id: 13,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Rotor tipli qaz sayğacı G65", slug: "rotor-tipli-qaz-saygaci-g65", subtitle: "Dəqiq ölçmə, davamlı iş üçün rotor sayğac.", price: 2600, imgUrls: [img,img,img], category: "meters/rotary-gas-meters" },
  { id: 14,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Rotor tipli qaz sayğacı G160", slug: "rotor-tipli-qaz-saygaci-g160", subtitle: "Orta və böyük sərf üçün kompakt həll.", price: 3900, imgUrls: [img,img,img], category: "meters/rotary-gas-meters" },

  { id: 15,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "Ultrasəs qaz sayğacı", slug: "ultrases-qaz-saygaci", subtitle: "Yüksək dəqiqlik, hərəkət edən hissə yoxdur.", price: 1800, oldPrice: 3500, imgUrls: [img,img,img], category: "meters/ultrasonic-gas-meters" },
  { id: 16,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Ultrasəs sayğac DN50", slug: "ultrases-saygac-dn50", subtitle: "Aşağı təzyiq itkisi ilə uzunmüddətli istismar.", price: 5400, imgUrls: [img,img,img], category: "meters/ultrasonic-gas-meters" },

  { id: 17,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "Qaz korrektoru", slug: "qaz-korrektoru", subtitle: "Həcmi təzyiq və temperatura görə standart şəraitə gətirir.", price: 400, imgUrls: [img,img,img], category: "meters/correctors" },
  { id: 18,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Elektron həcm korrektoru", slug: "elektron-hecm-korrektoru", subtitle: "Məlumat qeydiyyatı və ötürmə funksiyası ilə.", price: 780, imgUrls: [img,img,img], category: "meters/correctors" },

  { id: 19,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Mexaniki qaz sayğacı G4", slug: "mexaniki-qaz-saygaci-g4", subtitle: "Məişət istifadəsi üçün membranlı sayğac.", price: 120, imgUrls: [img,img,img], category: "meters/mechanical-gas-meters" },
  { id: 20,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Mexaniki qaz sayğacı G6", slug: "mexaniki-qaz-saygaci-g6", subtitle: "Kiçik kommersiya obyektləri üçün.", price: 165, oldPrice: 190, imgUrls: [img,img,img], category: "meters/mechanical-gas-meters" },

  { id: 21,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "ENDİRİMLİ", title: "Smart qaz sayğacı", slug: "smart-qaz-saygaci", subtitle: "NB-IoT modemli, məsafədən oxunan yeni nəsil sayğac.", price: 3200, oldPrice: 3500, imgUrls: [img,img,img], category: "meters/smart-gas-meters" },
  { id: 22,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "Smart sayğac G4 (ön ödənişli)", slug: "smart-saygac-g4-on-odenishli", subtitle: "Kart və ya tətbiq vasitəsilə balans idarəsi.", price: 340, imgUrls: [img,img,img], category: "meters/smart-gas-meters" },

  // ───────── QAZ TƏNZİMLƏYİCİLƏRİ ─────────
  { id: 23,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "SERTİFİKATLI", title: "Qaz tənzimləyicisi", slug: "qaz-tenzimleyicisi", subtitle: "Sabit çıxış təzyiqi, təhlükəsiz istismar.", price: 1000, imgUrls: [img,img,img], category: "gas-regulators" },
  { id: 24,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Qaz təzyiq tənzimləyicisi", slug: "qaz-tezyiq-tenzimleyicisi", subtitle: "Qaz təzyiqinin tələb olunan səviyyədə tənzimlənməsi üçün.", price: 2900, oldPrice: 3000, imgUrls: [img,img,img], category: "gas-regulators" },
  { id: 25,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Məişət qaz tənzimləyicisi", slug: "meishet-qaz-tenzimleyicisi", subtitle: "Evlər üçün aşağı təzyiqli tənzimləyici.", price: 45, imgUrls: [img,img,img], category: "gas-regulators" },

  // ───────── QAZ BAĞLAYICI KLAPANLAR ─────────
  { id: 26,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Elektromaqnit klapan DN25", slug: "elektromaqnit-klapan-dn25", subtitle: "Qaz axınının avtomatik idarə olunması və bağlanması üçün.", price: 489, oldPrice: 1000, imgUrls: [img,img,img], category: "gas-shut-off-valves/solenoid-valves" },
  { id: 27,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Elektromaqnit klapan DN50", slug: "elektromaqnit-klapan-dn50", subtitle: "Sənaye xətləri üçün sürətli işləyən klapan.", price: 720, imgUrls: [img,img,img], category: "gas-shut-off-valves/solenoid-valves" },

  { id: 28,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "Atıcı-bağlayıcı klapan", slug: "atici-baglayici-klapan", subtitle: "Təzyiq həddini aşanda qaz axınını avtomatik kəsir.", price: 560, imgUrls: [img,img,img], category: "gas-shut-off-valves/shut-off-valves" },
  { id: 29,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Atıcı-bağlayıcı klapan DN80", slug: "atici-baglayici-klapan-dn80", subtitle: "Tənzimləyici məntəqələr üçün.", price: 890, imgUrls: [img,img,img], category: "gas-shut-off-valves/shut-off-valves" },

  { id: 30,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "SERTİFİKATLI", title: "Qoruyucu klapan", slug: "qoruyucu-klapan", subtitle: "Artıq təzyiqi atmosferə buraxan qoruyucu klapan.", price: 430, imgUrls: [img,img,img], category: "gas-shut-off-valves/safety-valves" },
  { id: 31,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Yaylı qoruyucu klapan", slug: "yayli-qoruyucu-klapan", subtitle: "Tənzimlənən açılma təzyiqi ilə.", price: 510, oldPrice: 600, imgUrls: [img,img,img], category: "gas-shut-off-valves/safety-valves" },

  { id: 32,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Normalda bağlı klapan DN20", slug: "normalda-bagli-klapan-dn20", subtitle: "Elektrik kəsiləndə qaz xəttini avtomatik bağlayır.", price: 310, imgUrls: [img,img,img], category: "gas-shut-off-valves/normally-closed-valves" },
  { id: 33,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Normalda bağlı klapan DN40", slug: "normalda-bagli-klapan-dn40", subtitle: "Kommersiya və sənaye obyektləri üçün.", price: 470, imgUrls: [img,img,img], category: "gas-shut-off-valves/normally-closed-valves" },

  // ───────── QAZ ALARM CİHAZLARI ─────────
  { id: 34,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "CO detektoru", slug: "co-detektoru", subtitle: "Karbon monoksid qazını aşkar edir və siqnal verir.", price: 60, oldPrice: 90, imgUrls: [img,img,img], category: "gas-alarm-devices/co-detectors" },
  { id: 35,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "CO detektoru (batareyalı)", slug: "co-detektoru-batareyali", subtitle: "Quraşdırması asan, şəbəkəyə qoşulmadan işləyir.", price: 48, imgUrls: [img,img,img], category: "gas-alarm-devices/co-detectors" },

  { id: 36,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "CH₄ detektoru", slug: "ch4-detektoru", subtitle: "Təbii qaz sızmasını erkən aşkar edir.", price: 75, imgUrls: [img,img,img], category: "gas-alarm-devices/ch4-detectors" },
  { id: 37,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "CH₄ detektoru + klapan çıxışı", slug: "ch4-detektoru-klapan-chixishi", subtitle: "Elektromaqnit klapanı birbaşa idarə edə bilir.", price: 110, imgUrls: [img,img,img], category: "gas-alarm-devices/ch4-detectors" },

  { id: 38,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "CH₄ + CO detektoru", slug: "ch4-co-detektoru", subtitle: "Eyni cihazda həm təbii qaz, həm CO nəzarəti.", price: 130, imgUrls: [img,img,img], category: "gas-alarm-devices/ch4-co-detectors" },
  { id: 39,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "CH₄ + CO detektoru (smart)", slug: "ch4-co-detektoru-smart", subtitle: "Mobil bildiriş funksiyası ilə.", price: 175, oldPrice: 200, imgUrls: [img,img,img], category: "gas-alarm-devices/ch4-co-detectors" },

  // ───────── QAZ FİLTRLƏRİ ─────────
  { id: 40,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "Qaz filtri", slug: "qaz-filtri", subtitle: "Xətti çirkdən qoruyur, avadanlığın ömrünü uzadır.", price: 450, imgUrls: [img,img,img], category: "gas-filters" },
  { id: 41,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Qaz filtri DN50", slug: "qaz-filtri-dn50", subtitle: "Qaz xəttini mexaniki çirklərdən və hissəciklərdən qorumaq üçün.", price: 489, oldPrice: 1000, imgUrls: [img,img,img], category: "gas-filters" },
  { id: 42,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Məişət qaz filtri", slug: "meishet-qaz-filtri", subtitle: "Sayğac və qazanın qarşısında quraşdırılır.", price: 35, imgUrls: [img,img,img], category: "gas-filters" },

  // ───────── DİGƏR ─────────
  { id: 43,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Su sayğacı DN15", slug: "su-saygaci-dn15", subtitle: "Məişət suyu sərfiyyatının ölçülməsi üçün.", price: 28, imgUrls: [img,img,img], category: "water-meters" },
  { id: 44,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Su sayğacı DN20", slug: "su-saygaci-dn20", subtitle: "Çoxmənzilli və kommersiya obyektləri üçün.", price: 42, imgUrls: [img,img,img], category: "water-meters" },

  { id: 45,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "Qaz tənzimləyici şkaf", slug: "qaz-tenzimleyici-shkaf", subtitle: "Qaz təzyiqinin tənzimlənməsi üçün kompakt texniki həll.", price: 1950, imgUrls: [img,img,img], category: "gas-regulator-stations" },
  { id: 46,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "ŞQTM (iki xətli)", slug: "shqtm-iki-xetli", subtitle: "Ehtiyat xətti olan şkaf tipli tənzimləyici məntəqə.", price: 4800, imgUrls: [img,img,img], category: "gas-regulator-stations" },

  { id: 47,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "YENİ", title: "Ozon generatoru 5 q/saat", slug: "ozon-generatoru-5-q-saat", subtitle: "Hava və su təmizlənməsi üçün ozon generatoru.", price: 320, imgUrls: [img,img,img], category: "ozone-generators" },
  { id: 48,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Ozon generatoru 10 q/saat", slug: "ozon-generatoru-10-q-saat", subtitle: "Böyük həcmli məkanlar üçün.", price: 590, oldPrice: 650, imgUrls: [img,img,img], category: "ozone-generators" },

  { id: 49,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Manometr 0-6 bar", slug: "manometr-0-6-bar", subtitle: "Qaz və su xətləri üçün təzyiq ölçən cihaz.", price: 18, imgUrls: [img,img,img], category: "pressure-gauges" },
  { id: 50,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Manometr 0-16 bar (qliserinli)", slug: "manometr-0-16-bar-qliserinli", subtitle: "Vibrasiyalı mühitlər üçün davamlı model.", price: 34, imgUrls: [img,img,img], category: "pressure-gauges" },

  { id: 51,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "POPULYAR", title: "Kürəvi kran 1/2\"", slug: "kurevi-kran-1-2", subtitle: "Qaz və su xətləri üçün latun kürəvi kran.", price: 9, imgUrls: [img,img,img], category: "valves" },
  { id: 52,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Kürəvi kran 1\"", slug: "kurevi-kran-1", subtitle: "Geniş diametrli xətlər üçün möhkəm kran.", price: 16, oldPrice: 19, imgUrls: [img,img,img], category: "valves" },

  { id: 53,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", badge: "SATIŞDA VAR", title: "Qaz sayğacı ehtiyat hissələri", slug: "qaz-saygaci-ehtiyat-hisseleri", subtitle: "Qaz sayğaclarının təmiri və texniki xidməti üçün ehtiyat hissələri.", price: 220, imgUrls: [img,img,img], category: "spare-parts/gas-meter-spare-parts" },
  { id: 54,description:"Yüksək keyfiyyətli materiallardan hazırlanmış bu məhsul etibarlı istifadə və uzunmüddətli istismar üçün nəzərdə tutulub. Praktik quruluşu və funksional xüsusiyyətləri sayəsində müxtəlif istifadə sahələrində rahatlıq və effektivlik təmin edir", title: "Sayğac membran dəsti", slug: "saygac-membran-desti", subtitle: "Mexaniki sayğaclar üçün membran və qaskel dəsti.", price: 85, oldPrice: 110, imgUrls: [img,img,img], category: "spare-parts/gas-meter-spare-parts" },
];
//!BRANDS
export type BrandType = {
  id: number;
  name: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  isPublished: boolean;
  order: number;
  createdAt: string;
  updatedAt: string | null;
  country:string
};

export const brandDatas: BrandType[] = [
  {
    id: 1,
    name: "ELSTER",
    logoUrl: null,
    websiteUrl: null,
    isPublished: true,
    order: 1,
    createdAt: "2026-12-18T09:00:00",
    updatedAt: null,
    country: "Almaniya"
  },
  {
    id: 2,
    name: "MADAS",
    logoUrl: null,
    websiteUrl: null,
    isPublished: true,
    order: 2,
    createdAt: "2026-12-18T09:00:00",
    updatedAt: null,
    country: "Almaniya"
  },
  {
    id: 3,
    name: "FMG",
    logoUrl: null,
    websiteUrl: null,
    isPublished: true,
    order: 3,
    createdAt: "2026-12-18T09:00:00",
    updatedAt: null,
    country: "Almaniya"
  },
  {
    id: 4,
    name: "BAYPA",
    logoUrl: null,
    websiteUrl: null,
    isPublished: false,
    order: 4,
    createdAt: "2026-12-18T09:00:00",
    updatedAt: null,
    country: "Almaniya"
  },
  {
    id: 5,
    name: "TORK",
    logoUrl: null,
    websiteUrl: null,
    isPublished: true,
    order: 5,
    createdAt: "2026-12-18T09:00:00",
    updatedAt: null,
    country: "Almaniya"
  },
];
import someImage from "@/images/saygac-temiri-img.png"
export const categorieDatas: ProductCategoryType[] = [
  {
    id: 1,
    title: "Qaz sayğacları",
    image: someImage,
    href: "/category/qaz-saygaclari",
    order: 1
  },
];
 

//!PARTNEERS

 type PartnerType = {
  id: number;
  name: string;
  slug: string;
  legalName: string | null;
  logoUrl: string | null;
  websiteUrl: string | null;
  country: string | null;
  isPublished: boolean;
  order: number;
};
export const partnerDatas: PartnerType[] = [
  {
    id: 1,
    name: "Elster",
    slug: "elster",
    legalName: "Elster GmbH",
    logoUrl: "/images/partners/elster.png",
    websiteUrl: "https://www.elster.com",
    country: "Almaniya",
    isPublished: true,
    order: 1,
  },
  {
    id: 2,
    name: "MADAS",
    slug: "madas",
    legalName: "MADAS S.r.l.",
    logoUrl: "/images/partners/madas.png",
    websiteUrl: "https://www.madas.it",
    country: "İtaliya",
    isPublished: true,
    order: 2,
  },
  {
    id: 3,
    name: "TORK",
    slug: "tork",
    legalName: "TORK",
    logoUrl: "/images/partners/tork.png",
    websiteUrl: "https://www.tork.com",
    country: "Türkiyə",
    isPublished: true,
    order: 3,
  },
  {
    id: 4,
    name: "FMG",
    slug: "fmg",
    legalName: "FMG",
    logoUrl: "/images/partners/fmg.png",
    websiteUrl: "https://www.fmg.it",
    country: "İtaliya",
    isPublished: false,
    order: 4,
  },
  {
    id: 5,
    name: "Baypa",
    slug: "baypa",
    legalName: "Baypa",
    logoUrl: "/images/partners/baypa.png",
    websiteUrl: "https://www.baypa.com.tr",
    country: "Türkiyə",
    isPublished: true,
    order: 5,
  },
];
//!FILIALLAR


export const branchesDatas: BranchType[] = [
  {
    id: 1,
    order:1,
    isPublished:true,
    name: "ENERJİ-N MMC",
    address: "Bakı şəhəri, Nizami rayonu, Oqtay Vəliyev küç. 72",
    workingHours: "Bazar ertəsi – şənbə: 09:00–18:00",
    phones: "+994 50 280 10 50",
    imgUrl: img,
    district: "Nizami rayonu",
    url: "https://enerji-n.com",
    mapUrl: "https://maps.app.goo.gl/78eKRiRHRgGpo1mh8?g_st=ac",
    mapQuery: "Enerji-N MMC, Bakı",
    services: [
      "Qaz xətlərinin çəkilişi",
      "Qaz sızmalarının tapılması və təmiri",
      "Qaz avadanlıqlarının quraşdırılması və tənzimlənməsi",
      "Layihə və texniki şərtlərin yoxlanması",
    ],
  },
  {
    id: 2,
    order:2,
    name: "BARS",
    address: "EuroHome, Dərnəgül, 12 Ələsgər Qayıbov",
    workingHours: "Bazar ertəsi – cümə: 09:00–18:00, şənbə: 10:00–18:00",
    phones: "+994 99 795 10 50",
    imgUrl: img,
    district: "EuroHome, Dərnəgül",
    url: "https://bars.com.az",
    mapUrl: "https://maps.app.goo.gl/1KS14n8FiiPQd8H88?g_st=ac",
    mapQuery: "Bars İnshaat, 12 Alaskar Gayibov St, Baku",
    services: [
      "Sertifikatlı qaz avadanlıqlarının satışı",
      "Tikinti materialları və yapışdırıcıların satışı",
      "Məhsul seçimində peşəkar məsləhət",
      "15 gün ərzində geri qaytarma",
    ],
  },
  {
    id: 3,
    order:3,
    name: "EnergyServis",
    address: "Bakı şəhəri, Nizami rayonu, Oqtay Vəliyev küç. 72",
    workingHours: "Bazar ertəsi – şənbə: 09:00–18:00",
    phones: "+994 70 280 10 50",
    imgUrl: img,
    district: "Nizami rayonu",
    url: "https://energyservis.com",
    mapUrl: "https://maps.app.goo.gl/78eKRiRHRgGpo1mh8?g_st=ac",
    mapQuery: "EnergyServis, Bakı",
    services: [
      "Qaz tənzimləyici məntəqələrin (ŞQTM) istehsalı",
      "Yüksək təzyiqli qaz tənzimləyici və filtr istehsalı",
      "Satış sonrası montaj və kalibrləmə",
      "Qazanxana sistemlərinin layihələndirilməsi və quraşdırılması",
    ],
  },
];

//!-------------

//? --------------------------------------ANA SEHIFE BITDI--------------------------------------------------------------------------

//? --------------------------------------BRANCHES(FİLİALLAR) SEHIFE--------------------------------------------------------------------------

export const branchesSectionDatas: StoreType[] = [
  {
    id: 2,
    name: "ENERJİ-N MMC",
    address: "Bakı şəhəri, Nizami rayonu, Oqtay Vəliyev küç. 72",
    hours: "Bazar ertəsi – şənbə: 09:00–18:00",
    phones: "+994 50 280 10 50",
    imgUrl: img,
    district: "Nizami rayonu",  
   url:"https://enerj-n.com",  
mapUrl: "https://maps.app.goo.gl/78eKRiRHRgGpo1mh8?g_st=ac",
mapQuery: "Enerji-N MMC, Bakı",
    services: [
      "Qaz xətlərinin çəkilişi",
      "Qaz sızmalarının tapılması və təmiri",
      "Qaz avadanlıqlarının quraşdırılması və tənzimlənməsi",
      "Layihə və texniki şərtlərin yoxlanması",
    ],
  },
  {
    id: 3,
    name: "BARS",
    address: "EuroHome, Dərnəgül, 12 Ələsgər Qayıbov",
    hours: "Bazar ertəsi – cümə: 09:00–18:00, Şənbə: 10:00–18:00",
    phones: "+994 99 795 10 50",
    imgUrl: img,
   url:"https://bars.com.az", 
   mapUrl: "https://maps.app.goo.gl/1KS14n8FiiPQd8H88?g_st=ac",
mapQuery: "Bars İnshaat, 12 Alaskar Gayibov St, Baku",
   district: "EuroHome, Dərnəgül",
    services: [
      "Sertifikatlı qaz avadanlıqlarının satışı",
      "Tikinti materialları və yapışdırıcıların satışı",
      "Məhsul seçimində peşəkar məsləhət",
      "15 gün ərzində geri qaytarma",
    ],
  },
  {
    id: 4,
    name: "EnergyServis",
    address: "Bakı şəhəri, Nizami rayonu, Oqtay Vəliyev küç. 72",
    hours: "Bazar ertəsi – şənbə: 09:00–18:00",
    phones: "+994 70 280 10 50",
    imgUrl: img,
   url:"https://energyservis.com",
mapUrl: "https://maps.app.goo.gl/78eKRiRHRgGpo1mh8?g_st=ac",
   mapQuery: "EnergyServis, Bakı",
   district: "Nizami rayonu",
    services: [
      "Qaz tənzimləyici məntəqələrin (ŞQTM) istehsalı",
      "Yüksək təzyiqli qaz tənzimləyici və filtr istehsalı",
      "Satış sonrası montaj və kalibrləmə",
      "Qazanxana sistemlərinin layihələndirilməsi və quraşdırılması",
    ],
  },
];

//? --------------------------------------BRANCHES(FİLİALLAR) SEHIFE BITDI--------------------------------------------------------------------------
//? --------------------------------------BLOG blog SEHIFESI--------------------------------------------------------------------------
export type BlogSectionData = {
  id: string;
  sectionTitle: string;
  news: NewsItem[];
};

const lorem = [
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam voluptatibus, quod, quia, voluptate quae voluptates quibusdam accusantium nemo, atque inventore dolorum.",
  "Voluptatem, quos! Quisquam, voluptas quia magni nobis laboriosam. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, ex aliquid.",
  "Dolorum, quae. Eveniet, ut. Quasi eligendi minus dolor aperiam, voluptatibus ad ratione, sapiente dignissimos magnam.",
];
import imgNews from "@/images/newsImg.jpg"
export const blogSections: BlogSectionData[] = [
  {
    id: "news",
    sectionTitle: "Xəbərlər",
    news: [
      {
        id: 1,
        title: "ENERJİ-N MMC sənaye avadanlıqları sahəsində fəaliyyətini genişləndirir",
        category: "Xəbərlər",
        image: imgNews,
        date: "2026-11-12",
        text: lorem,
      },
      {
        id: 2,
        title: "Qaz sayğaclarının texniki baxışının əhəmiyyəti",
        category: "Xəbərlər",
        image: imgNews,
        date: "2026-11-10",
        text: lorem,
      },
      {
        id: 3,
        title: "Sənaye müəssisələri üçün yeni avadanlıq həlləri",
        category: "Xəbərlər",
        image: imgNews,
        date: "2026-11-08",
        text: lorem,
      },
      {
        id: 4,
        title: "Qaz tənzimləyiciləri və onların sistemlərdə rolu",
        category: "Xəbərlər",
        image: imgNews,
        date: "2026-11-05",
        text: lorem,
      },
      {
        id: 5,
        title: "Ölçmə və nəzarət avadanlıqlarında keyfiyyət standartları",
        category: "Xəbərlər",
        image: imgNews,
        date: "2026-11-03",
        text: lorem,
      },
      {
        id: 7,
        title: "ENERJİ-N MMC müştərilərinə texniki servis xidmətləri təqdim edir",
        category: "Xəbərlər",
        image: imgNews,
        date: "2026-11-01",
        text: lorem,
      },
    ],
  },
  {
    id: "articles",
    sectionTitle: "Faydalı məlumat",
    news: [
      {
        id: 6,
        title: "Qaz filtrlərinin təmizlənməsi və texniki qulluq qaydaları",
        category: "Faydalı məlumat",
        image: img,
        date: "2026-10-28",
        text: lorem,
      },
      {
        id: 17,
        title: "Qaz detektorları nə üçün istifadə olunur?",
        category: "Faydalı məlumat",
        image: img,
        date: "2026-10-25",
        text: lorem,
      },
      {
        id: 8,
        title: "Qaz sayğaclarının əsas növləri və fərqləri",
        category: "Faydalı məlumat",
        image: img,
        date: "2026-10-22",
        text: lorem,
      },
      {
        id: 9,
        title: "Qaz tənzimləyicisi seçərkən nələrə diqqət edilməlidir?",
        category: "Faydalı məlumat",
        image: img,
        date: "2026-10-19",
        text: lorem,
      },
      {
        id: 10,
        title: "Elektromaqnit klapanların iş prinsipi və tətbiq sahələri",
        category: "Faydalı məlumat",
        image: img,
        date: "2026-10-15",
        text: lorem,
      },
    ],
  },
];

// Bütün xəbərlər bir siyahıda
const allNews = blogSections.flatMap((s) => s.news);

export const getNewsById = (id: string) =>
  allNews.find((n) => String(n.id) === id);

export const getOtherNews = (id: string | number, limit = 6) =>
  allNews.filter((n) => n.id !== id).slice(0, limit);


//? --------------------------------------BLOG blog SEHIFESI  bitdi--------------------------------------------------------------------------