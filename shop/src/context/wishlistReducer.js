function wishlistReducer(state, action) {
    switch (action.type) {
        case "TOGGLE": {
            const exist = state.some((i) =>
                i.id === action.payload.id
            );

            if (exist) {
                return state.filter((s) =>
                    s.id !== action.payload.id
                );
            }

            return [...state, action.payload];
        }

        default: {
            return state;
        }
    }
}

export default wishlistReducer;