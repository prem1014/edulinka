import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    list: []
}

const orgSlice = createSlice({
    name: 'orgSlice',
    initialState: initialState,
    reducers: {
        getOrgAPICompleted: (state, action) => {
            state.list = action.payload;
        },
    }
});

export default orgSlice;