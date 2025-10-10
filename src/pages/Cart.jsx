import React from "react";
import { useCart } from "../context/UseCart";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount } = useCart();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white px-4 sm:px-6 lg:px-8 py-10 font-sans">
      {/* Breadcrumb */}
      <div className="text-xs sm:text-sm text-gray-400 mb-10">
        <span>Home</span>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium sm:font-semibold">Cart</span>
      </div>

      {cart.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-base sm:text-lg text-gray-600 font-normal">
            Your cart is empty 🛒
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-6 px-6 py-3 bg-orange-600 text-white rounded hover:bg-orange-700 text-sm sm:text-base font-medium"
          >
            Return to Shop
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          {/* ---------- LEFT SIDE ---------- */}
          <div className="w-full lg:w-2/3">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-gray-800 text-sm sm:text-base">
                <thead className="bg-gray-100">
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-xs sm:text-sm md:text-base">
                      Product
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-xs sm:text-sm md:text-base">
                      Price
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-xs sm:text-sm md:text-base">
                      Quantity
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-xs sm:text-sm md:text-base">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} className="border-b hover:bg-gray-50">
                      <td className="py-5 px-4 flex items-center gap-3 text-sm sm:text-base">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-red-500 text-lg sm:text-xl font-bold hover:text-red-600"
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
                      <td className="py-5 px-4 font-medium text-sm sm:text-base">
                        ${item.price}
                      </td>
                      <td className="py-5 px-4">
                        <select
                          className="border border-gray-300 rounded px-2 py-1 focus:outline-none text-sm sm:text-base"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.id, parseInt(e.target.value))
                          }
                        >
                          {[...Array(10)].map((_, idx) => (
                            <option key={idx} value={idx + 1}>
                              {(idx + 1).toString().padStart(2, "0")}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-5 px-4 font-medium text-sm sm:text-base">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col md:flex-row justify-between items-center mt-8 gap-4">
              <button
                onClick={() => navigate("/")}
                className="border border-gray-400 px-6 py-3 rounded text-sm sm:text-base font-semibold hover:bg-gray-50"
              >
                Return To Shop
              </button>

              <div className="flex w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Coupon Code"
                  className="border border-gray-400 px-4 py-3 w-full md:w-64 focus:outline-none rounded-l-md text-sm sm:text-base"
                />
                <button className="bg-orange-600 text-white px-6 py-3 text-sm sm:text-base font-semibold rounded-r-md hover:bg-orange-700">
                  Apply Coupon
                </button>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT SIDE ---------- */}
          <div className="w-full lg:w-1/3 border border-gray-300 rounded-md shadow-sm p-6 bg-gray-50">
            <h2 className="text-lg sm:text-xl font-semibold mb-6 text-gray-800">
              Cart Total
            </h2>

            <div className="flex justify-between border-b py-3 text-sm sm:text-base">
              <span className="text-gray-700 font-medium">Subtotal:</span>
              <span className="text-gray-800 font-semibold">
                ${totalAmount.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between border-b py-3 text-sm sm:text-base">
              <span className="text-gray-700 font-medium">Shipping:</span>
              <span className="text-gray-800 font-semibold">Free</span>
            </div>

            <div className="flex justify-between py-3 text-base sm:text-lg">
              <span className="text-gray-700 font-medium">Total:</span>
              <span className="text-gray-800 font-semibold">
                ${totalAmount.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="bg-orange-600 text-white w-full py-3 mt-6 text-base sm:text-lg font-semibold rounded hover:bg-orange-700"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
