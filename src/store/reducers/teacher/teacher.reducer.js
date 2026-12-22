import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    teachers: []
}

const teacherSlice = createSlice({
    name: 'teacherSlice',
    initialState: initialState,
    reducers: {
        getTeachersAPICompleted: (state, action) => {
            state.teachers = action.payload;
        },
    }
});

export default teacherSlice;