import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    expense: []
}

const expenseSlice = createSlice({
    name: 'expenseSlice',
    initialState: initialState,
    reducers: {
        getExpenseAPICompleted: (state, action) => {
            state.expense = action.payload;
        },
    }
});

export default expenseSlice;