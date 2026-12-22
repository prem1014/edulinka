import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    students: []
}

const studentSlice = createSlice({
    name: 'studentSlice',
    initialState: initialState,
    reducers: {
        getStudentsAPICompleted: (state, action) => {
            state.students = action.payload;
        },
    }
});

export default studentSlice;