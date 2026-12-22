import { createSlice } from '@reduxjs/toolkit';
import ApiConfig from '../../../Services/api.config';

const token = ApiConfig.getAuthToken();

let initialState = {
    isAuthenticated: false,
    user: null,
    token: token,
    logggedout: false
}

const authSlice = createSlice({
    name: 'authSlice',
    initialState: initialState,
    reducers: {
        authenticationReqCompleted: (state, action) => {
            state.isAuthenticated = action.payload.isAuthenticated;
            state.user = action.payload.user;
            state.token = action.payload.token;
        },
        authenticationReqFailed: (state, action) => {
            state.isAuthenticated = action.payload.isAuthenticated;
            state.user = action.payload.user;
            state.token = action.payload.token;
        }
    }
});

export default authSlice;