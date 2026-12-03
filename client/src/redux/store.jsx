import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import productSlice from "./productSlice";
import categorySlice from "./categorySlice";
import supplierSlice from "./supplierSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    product: productSlice,
    category: categorySlice,
    supplier: supplierSlice,
  },
});
