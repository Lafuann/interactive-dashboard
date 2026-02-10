"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  closeSnackbar,
  clearTempCart,
  setCartFromApi,
  setCheckoutModal,
} from "@/store/features/cartSlice";
import axios from "axios";
import { useRouter } from "next/navigation";
import { CartProduct } from "@/types";

export default function GlobalSnackbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { snackbarOpen, snackbarMessage, tempCartItems } = useAppSelector((state) => state.cart);

  if (!snackbarOpen) return null;

  const handleSaveToCart = async () => {
    try {
      const payload = {
        userId: 1,
        products: tempCartItems.map((item) => ({
          id: item.id,
          quantity: item.quantity,
        })),
      };

      const res = await axios.post("https://dummyjson.com/carts/add", payload);

      const items = res.data.products.map((p: CartProduct) => ({
        id: p.id,
        title: p.title,
        price: p.price,
        quantity: p.quantity,
        thumbnail: p.thumbnail,
        checked: true,
      }));

      dispatch(setCartFromApi(items));
      dispatch(clearTempCart());
      dispatch(setCheckoutModal(true));
      router.push("/carts");
    } catch (error) {
      console.error(error);
    } finally {
      dispatch(closeSnackbar());
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-full max-w-lg -translate-x-1/2 px-4">
      <div className="flex items-center justify-between gap-4 rounded-lg bg-gray-900 p-4 text-white shadow-lg">
        <div className="text-sm">{snackbarMessage}</div>

        <div className="flex shrink-0 gap-2">
          {tempCartItems.length > 0 && (
            <button
              onClick={handleSaveToCart}
              className="rounded bg-blue-600 px-3 py-1.5 text-xs font-bold hover:bg-blue-500"
            >
              Save to Cart
            </button>
          )}

          <button
            onClick={() => dispatch(closeSnackbar())}
            className="text-gray-400 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
