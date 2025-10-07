import React from "react";
import { useCart } from "../context/UseCart";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount } =
    useCart();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white px-8 py-10 font-sans">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-400 mb-10">
        <span>Home</span> <span className="mx-2">/</span>
        <span className="text-gray-800 font-semibold">Cart</span>
      </div>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600 text-lg mt-20">
          Your cart is empty 🛒
        </p>
      ) : (
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          {/* ---------- LEFT SIDE (Table + Buttons) ---------- */}
          <div className="w-full lg:w-2/3">
            {/* Cart Table */}
            <table className="w-full border-collapse text-gray-800">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 font-semibold">Product</th>
                  <th className="text-left py-3 font-semibold">Price</th>
                  <th className="text-left py-3 font-semibold">Quantity</th>
                  <th className="text-left py-3 font-semibold">Subtotal</th>
                </tr>
              </thead>

              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} className="border-b">
                    {/* Product */}
                    <td className="py-5 flex items-center gap-3">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-xl font-bold mr-2 hover:text-red-600"
                      >
                        ×
                      </button>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-contain"
                      />
                      <span className="font-medium">{item.name}</span>
                    </td>

                    {/* Price */}
                    <td className="py-5 font-medium">${item.price}</td>

                    {/* Quantity */}
                    <td className="py-5">
                      <select
                        className="border border-gray-300 rounded px-2 py-1 focus:outline-none"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, parseInt(e.target.value))
                        }
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                          <option key={num} value={num}>
                            {num.toString().padStart(2, "0")}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Subtotal */}
                    <td className="py-5 font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Buttons Section */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
              <button
                onClick={() => navigate("/")}
                className="border border-gray-400 px-6 py-3 font-semibold hover:bg-gray-50"
              >
                Return To Shop
              </button>

              <div className="flex w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Coupon Code"
                  className="border border-gray-400 px-4 py-3 w-full md:w-64 focus:outline-none"
                />
                <button className="bg-orange-600 text-white px-6 py-3 font-semibold hover:bg-orange-700">
                  Apply Coupon
                </button>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT SIDE (Cart Total Box) ---------- */}
          <div className="w-full lg:w-1/3 border border-gray-300 p-6">
            <h2 className="text-xl font-semibold mb-6">Cart Total</h2>

            <div className="flex justify-between border-b py-3">
              <span className="text-gray-700 font-medium">Subtotal:</span>
              <span className="text-gray-800 font-semibold">
                ${totalAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between border-b py-3">
              <span className="text-gray-700 font-medium">Shipping:</span>
              <span className="text-gray-800 font-semibold">Free</span>
            </div>

            <div className="flex justify-between py-3">
              <span className="text-gray-700 font-medium">Total:</span>
              <span className="text-gray-800 font-semibold">
                ${totalAmount.toFixed(2)}
              </span>
            </div>

            <button className="bg-orange-600 text-white w-full py-3 mt-6 font-semibold text-lg hover:bg-orange-700"
            onClick={() => navigate("/checkout")}>
              Process to checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
