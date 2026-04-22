import React from "react";
import { create } from "zustand";
import axios from "axios";

const useZustand = create((set) => ({
  categoryData: "",
  setCategory: (data: string) => {
    set({ categoryData: data });
  },

  productData: "",
  setProductData: (data: string) => {
    set({ productData: data });
  },
}));

export default useZustand;
