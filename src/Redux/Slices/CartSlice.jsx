import {createSlice} from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name: "cart",
    // each item: { id, title, price, image, description, qty }
    initialState: [],
    reducers: {
        addCart: (state, action) => {
            const item = action.payload;
            const existing = state.find((p) => p.id === item.id);
            if (existing) {
                // if already exists, increase qty
                existing.qty = (existing.qty || 1) + 1;
            } else {
                state.push({ ...item, qty: 1 });
            }
        },
        removeCart: (state, action) => {
            // remove whole item by id
            return state.filter((item) => item.id !== action.payload);
        },
        increaseQty: (state, action) => {
            const id = action.payload;
            const existing = state.find((p) => p.id === id);
            if (existing) existing.qty = (existing.qty || 1) + 1;
        },
        decreaseQty: (state, action) => {
            const id = action.payload;
            const existing = state.find((p) => p.id === id);
            if (existing) {
                existing.qty = (existing.qty || 1) - 1;
                if (existing.qty <= 0) {
                    return state.filter((item) => item.id !== id);
                }
            }
        },
    },
});

export const { addCart, removeCart, increaseQty, decreaseQty } = CartSlice.actions;
export default CartSlice.reducer;
