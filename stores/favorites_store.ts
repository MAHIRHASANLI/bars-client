import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ProductCard } from "@/types/product";

 
//* ZUSTAND FAVORITES STORE TYPE-I
type FavoritesStoreType = {
  favoritesDatas: ProductCard[];
  addFavoriteItem: (item: ProductCard) => void;
  removeFavoriteItem: (id: number) => void;
  clearFavorites: () => void;
  isFavorite: (id: number) => boolean;
};

//* ZUSTAND: FAVORITES STATE-İNİN YARADILMASI
export const useFavoritesStore = create<FavoritesStoreType>()(
  persist(
    (set, get) => ({
      //* SEÇİLMİŞ MƏHSULLARIN İLKİN MƏLUMATLARI
      favoritesDatas: [],

      //* MƏHSULU SEÇİLMİŞLƏRƏ ƏLAVƏ ETMƏK
    addFavoriteItem: (newFavorite) =>
  set((state) => {
    const isExists = state.favoritesDatas.some(
      (item) => item.id === newFavorite.id
    );

    if (isExists) {
      return {
        favoritesDatas: state.favoritesDatas.filter(
          (item) => item.id !== newFavorite.id
        ),
      };
    }

    return {
      favoritesDatas: [...state.favoritesDatas, newFavorite],
    };
  }),

      //* MƏHSULU SEÇİLMİŞLƏRDƏN SİLMƏK
      removeFavoriteItem: (id) =>
        set((state) => ({
          favoritesDatas: state.favoritesDatas.filter(
            (item) => item.id !== id,
          ),
        })),

      //* BÜTÜN SEÇİLMİŞ MƏHSULLARI SİLMƏK
      clearFavorites: () => set({ favoritesDatas: [] }),

      //* MƏHSULUN SEÇİLMİŞLƏRDƏ OLUB-OLMADIĞINI YOXLAMAQ
      isFavorite: (id) =>
        get().favoritesDatas.some((item) => item.id === id),
    }),
    {
      //* SEÇİLMİŞ MƏHSULLARIN LOCALSTORAGE-DA SAXLANILMASI
      name: "favorites-storage",
    },
  ),
);