
// Initial state for the cart
export const initialState = {
    items: [],
    totalAmount: 0
};

// Count Total Amount
const calculateTotal = (items) => {
    const rawTotal = items.reduce((acc, item) => {
        return acc + (Number(item.productPrice) * Number(item.quantity));
    }, 0);

    return Math.trunc(rawTotal * 100) / 100;
};

// Reducer
export const cartReducer = (state, action) => {
    switch (action.type) {
        case "ADD_TO_CART": {
            // Check items already exists if yes then increment it or add it
            const existingItemIndex = state.items.findIndex(item => item.id === action.payload.id);
            let newItems;

            if (existingItemIndex > -1) {
                newItems = [...state.items];
                newItems[existingItemIndex].quantity += 1;
            } else {
                newItems = [...state.items, { ...action.payload, quantity: 1 }];
            };

            return {
                ...state,
                items: newItems,
                totalAmount: calculateTotal(newItems)
            };
        }

        // {action.payload: {id: "" }}
        case "REMOVE_FROM_CART": {
            const updateItems = state.items.filter(item => item.id !== action.payload.id);
            return {
                ...state,
                items: updateItems,
                totalAmount: calculateTotal(updateItems)
            };
        }

        // {action.payload: {id: "", amount: 1 or -1 }}
        case "UPDATE_QUANTITY": {
            console.log(action.payload.amount);
            const updateItems = state.items.map((item) => item.id
                ? { ...item, quantity: Math.max(1, item.quantity + action.payload.amount) }
                : item
            );
            return {
                ...state,
                items: updateItems,
                totalAmount: calculateTotal(updateItems)
            };
        }

        case "CLEAR_CART":
            return initialState;

        default:
            return state;
    }
};