import { create } from "zustand"

import { immer } from "zustand/middleware/immer"

import { devtools } from "zustand/middleware"

import { persist } from "zustand/middleware"

import axios from "axios"

export const categoryStore = create(
  devtools(
    immer((set) => ({
      category: [],
      fetchCategory: async () => {
        const { data } = await axios(
          "https://fakestoreapi.com/products/categories"
        );
        set((state) => {
          state.category = data;
        });
      },
    }))
  )
);

export const cartStore = create(
  persist(
    devtools(
      immer((set) => ({
        cartList: [],

        addCart: (product) => {
          set((state) => {
            const item = state.cartList.find(
              (el) => el.id === product.id
            );

            if (item) {
              item.count++;
            } else {
              state.cartList.unshift({
                ...product,
                count: 1,
              });
            }
          });
        },

        decrementCart: (product) => {
          set((state) => {
            const item = state.cartList.find(
              (el) => el.id === product.id
            );
            if (item && item.count > 1) {
              item.count--;
            }
          });
        },

        deleteCart: (product) => {
          set((state) => {
            state.cartList = state.cartList.filter(
              (el) => el.id !== product.id
            );
          });
        },
      }))
    ),
    {
      name: "cart-storage",
    }
  )
);
