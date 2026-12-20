function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const item = state.find((i) => {
                return i.id === action.payload.id;
            })
            if (item) {
                return state.map((i) => {
                    if (i.id === action.payload.id) {
                        return { ...i, quantity: i.quantity + 1 };
                    } else {
                        return i;
                    }
                });
            }
            else {
                const newItem = { ...action.payload, quantity: 1 };
                return [...state, newItem]
            }
        }
        case "REMOVE_ITEM": {
            return state.filter((i) => {
                return i.id !== action.payload
            })
        }
        case "INCREASE": {
            return state.map((i) => {
                if (i.id === action.payload) {
                    return { ...i, quantity: i.quantity + 1 };
                } else {
                    return i;
                }
            });
        }
        case "DECREASE": {
            return state.map((i) => {
                if (i.id === action.payload && i.quantity > 1) {
                    return { ...i, quantity: i.quantity - 1 };
                } else {
                    return i;
                }
            });
        }
        case "CLEAR_CART":{
            return [];
        }
        default:
            return state;
    }
}
export default cartReducer;