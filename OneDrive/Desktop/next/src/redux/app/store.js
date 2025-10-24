import { configureStore } from '@reduxjs/toolkit'
import userSlice  from '../features/user/useSlice'

export const store = configureStore({
  reducer: {
    auth :  userSlice
  }
})