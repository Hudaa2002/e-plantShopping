
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
};

const CartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {

        // Add item to cart
        addItem: (state, action) => {
            const { name, image, cost } = action.payload;

            // Check if the item already exists in the cart
            const existingItem = state.items.find(
                item => item.name === name
            );

            if (existingItem) {
                // Increase quantity if item already exists
                existingItem.quantity++;
            } else {
                // Add new item with quantity 1
                state.items.push({
                    name,
                    image,
                    cost,
                    quantity: 1
                });
            }
        },

        // Remove item from cart
        removeItem: (state, action) => {
            state.items = state.items.filter(
                item => item.name !== action.payload
            );
        },

        // Update item quantity
        updateQuantity: (state, action) => {
            const { name, quantity } = action.payload;

            // Find the item in the cart
            const itemToUpdate = state.items.find(
                item => item.name === name
            );

            // Update quantity if item is found
            if (itemToUpdate) {
                itemToUpdate.quantity = quantity;
            }
        },

    },
});

// Export action creators
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// Export reducer
export default CartSlice.reducer;
