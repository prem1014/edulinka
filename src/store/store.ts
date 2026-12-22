import { configureStore } from '@reduxjs/toolkit'

import appReducer from './reducers/root.reducer'

const appStore = configureStore({ reducer: appReducer })

export default appStore
