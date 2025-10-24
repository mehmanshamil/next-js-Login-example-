import { configureStore } from '@reduxjs/toolkit'
import  productSlice  from '../feature/product/productSlice'

export const store = configureStore({
  reducer: {
    product : productSlice
  },
})