import { createSlice } from '@reduxjs/toolkit';

const orders = JSON.parse(sessionStorage.getItem('orders')) || {};

const initialState = {
    orderList: Object.values(orders).flat(),
    orgIds: Object.keys(orders)
}

const cartSlice = createSlice({
    name: 'cartSlice',
    initialState: initialState,
    reducers: {
        updateCart: (state, action) => {
            state.orderList = action.payload.orderList;
            state.orgIds = action.payload.orgIds;
        }
    }
});

export default cartSlice;