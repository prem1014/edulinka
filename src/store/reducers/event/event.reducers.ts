import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    events: []
}

const eventSlice = createSlice({
    name: 'eventSlice',
    initialState: initialState,
    reducers: {
        getEventsAPICompleted: (state, action) => {
            state.events = action.payload;
        },
    }
});

export default eventSlice;