import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CartItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
  checked: boolean;
};

export type TempCartItem = Omit<CartItem, 'checked'>;

type CartState = {
  items: CartItem[];
  tempCartItems: TempCartItem[];
  snackbarOpen: boolean;
  snackbarMessage: string;
  showCheckoutModal: boolean;
};

const initialState: CartState = {
  items: [],
  tempCartItems: [],
  snackbarOpen: false,
  snackbarMessage: '',
  showCheckoutModal: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {

    addOrUpdateTempCartItem: (state, action: PayloadAction<TempCartItem>) => {
      const item = action.payload;
      const existing = state.tempCartItems.find(i => i.id === item.id);

      if (existing) {
        existing.quantity = item.quantity;
      } else {
        state.tempCartItems.push(item);
      }

      const totalQty = state.tempCartItems.reduce(
        (sum, i) => sum + i.quantity,
        0
      );

      state.snackbarMessage = `${ state.tempCartItems.length } product • ${ totalQty } item selected`;
      state.snackbarOpen = true;
    },

    clearTempCart: (state) => {
      state.tempCartItems = [];
    },

    setCartFromApi: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
    },

    clearCart: (state) => {
      state.items = [];
    },

    closeSnackbar: (state) => {
      state.snackbarOpen = false;
    },

    setCheckoutModal: (state, action: PayloadAction<boolean>) => {
      state.showCheckoutModal = action.payload;
    },
  },
});

export const {
  addOrUpdateTempCartItem,
  clearTempCart,
  setCartFromApi,
  clearCart,
  closeSnackbar,
  setCheckoutModal,
} = cartSlice.actions;

export default cartSlice.reducer;
