import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    staffs: []
}

const staffSlice = createSlice({
    name: 'staffSlice',
    initialState: initialState,
    reducers: {
        onGetStaffAPICompleted: (state, action) => {
            state.staffs = action.payload;
        },
    }
});

export default staffSlice;