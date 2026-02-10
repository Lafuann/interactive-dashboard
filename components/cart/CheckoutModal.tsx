"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearCart, setCheckoutModal } from "@/store/features/cartSlice";
import Swal from "sweetalert2";

export default function CheckoutModal() {
  const dispatch = useAppDispatch();
  const { items, showCheckoutModal } = useAppSelector((state) => state.cart);
  const checkedItems = items.filter((item) => item.checked);

  const totalQuantity = checkedItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = checkedItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!showCheckoutModal) return null;

  const handleConfirmCheckout = () => {
    dispatch(setCheckoutModal(false));
    dispatch(clearCart());

    Swal.fire({
      title: "Checkout Successful!",
      text: `You have successfully purchased ${totalQuantity} items for $${totalPrice.toFixed(2)}.`,
      icon: "success",
      confirmButtonColor: "#3b82f6",
    });
  };

  const handleClose = () => {
    dispatch(setCheckoutModal(false));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md space-y-4 rounded-lg bg-white p-6 shadow-xl">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        <h2 className="border-b pb-2 text-xl font-bold text-gray-900">Checkout Confirmation</h2>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto">
          {checkedItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900">{item.quantity}x</span>
                <span className="max-w-37.5 truncate text-gray-700">{item.title}</span>
              </div>
              <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2 border-t pt-4">
          <div className="flex justify-between text-base font-bold text-gray-900">
            <span>Total Payment</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <button
            onClick={handleConfirmCheckout}
            className="w-full rounded-md bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Confirm Purchase
          </button>
        </div>
      </div>
    </div>
  );
}
