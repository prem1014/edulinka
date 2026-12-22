import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    loading: false,
    message: '',
    toasterType: 'success'
}

const appCommonSlice = createSlice({
    name: 'appCommonSlice',
    initialState: initialState,
    reducers: {
        apiRequestStarted: (state, action) => {
            state.loading = action.payload?.loading;
        },
        apiRequestCompleted: (state, action) => {
            state.loading = action.payload?.loading;
            state.message = action?.payload.message;
            state.toasterType = action?.payload.success ? 'success' : 'error';
        },
        apiRequestFailed: (state, action) => {
            state.loading = action.payload?.loading;
            state.message = action?.payload.message;
            state.toasterType = 'error';
        },
        logout: (state, action) => {
            state.message = action?.payload.message;
            state.toasterType = 'success'
        }
    }
})

export default appCommonSlice;