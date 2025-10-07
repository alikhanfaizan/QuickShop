import React, { useState } from "react";
import { useCart } from "../context/UseCart";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [formData, setFormData] = useState({
    company: "",
    address: "",
    apartment: "",
    city: "",
    phone: "",
    email: "",
    saveInfo: false,
    coupon: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleOrder = () => {
    if (!formData.address || !formData.city || !formData.phone || !formData.email) {
      alert("Please fill in all required fields before placing the order.");
      return;
    }
    alert("Order placed successfully! 🎉");
    clearCart();
    navigate("/");
  };

  return (
    <div className="max-full mx-auto py-12 px-4 md:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
      {/* LEFT SIDE - BILLING DETAILS */}
      <div>
        <h2 className="text-xl font-semibold mb-8">CheckOut</h2>

        <form className="space-y-4">
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company Name"
            className="w-full bg-gray-100 py-3 px-4 outline-none"
          />

          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Street Address*"
            required
            className="w-full bg-gray-100 py-3 px-4 outline-none"
          />

          <input
            type="text"
            name="apartment"
            value={formData.apartment}
            onChange={handleChange}
            placeholder="Apartment, floor, etc. (optional)"
            className="w-full bg-gray-100 py-3 px-4 outline-none"
          />

          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Town/City*"
            required
            className="w-full bg-gray-100 py-3 px-4 outline-none"
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number*"
            required
            className="w-full bg-gray-100 py-3 px-4 outline-none"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address*"
            required
            className="w-full bg-gray-100 py-3 px-4 outline-none"
          />

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="saveInfo"
              checked={formData.saveInfo}
              onChange={handleChange}
              className="accent-orange-500"
            />
            Save this information for faster check-out next time
          </label>
        </form>
      </div>

      {/* RIGHT SIDE - ORDER SUMMARY */}
      <div>
        {/* Product List */}
        {cart.map((item) => (
          <div key={item.id} className="flex items-center mb-4">
            <div className="relative">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs px-2 rounded-full">
                {item.quantity}
              </span
              >
            </div>
            <p className="ml-3 text-gray-800 font-medium">{item.name}</p>
          </div>
        ))}

        {/* Totals */}
        <div className="border-t border-gray-300 mt-4 pt-3 space-y-1">
          <div className="flex justify-between text-gray-700">
            <p>Subtotal:</p>
            <p>${totalAmount.toFixed(2)}</p>
          </div>
          <div className="flex justify-between text-gray-700">
            <p>Shipping:</p>
            <p>Free</p>
          <div className="flex justify-between font-semibold text-gray-900 mt-2">
            <p>Total:</p>
            <p>${totalAmount.toFixed(2)}</p>
          </div>
        </div>

        {/* Payment Options */}
        <div className="mt-6 space-y-2 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paymentMethod"
              checked={paymentMethod === "bank"}
              onChange={() => setPaymentMethod("bank")}
            />
            <span>Bank</span>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paymentMethod"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            />
            <span className="font-semibold">Cash on delivery</span>
          </label>
        </div>

        {/* Coupon Section */}
        <div className="mt-4 flex">
          <input
            type="text"
            name="coupon"
            value={formData.coupon}
            onChange={handleChange}
            placeholder="Coupon Code"
            className="w-full border border-gray-300 px-3 py-2"
          />
          <button
            type="button"
            className="bg-orange-600 text-white px-5 hover:bg-orange-700 transition"
          >
            Apply Coupon
          </button>
        </div>

        {/* Payment Icons */}
        <div className="mt-4 flex items-center gap-3">
          <img src="https://upload.wikimedia.org/wikipedia/commons/1/1f/BKash_Logo.svg" alt="bKash" className="h-5" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5a/Visa_Inc._logo.svg" alt="Visa" className="h-5" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="MasterCard" className="h-5" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/Nagad_Logo.png" alt="Nagad" className="h-5" />
        </div>

        {/* Place Order Button */}
        <button
          onClick={handleOrder}
          className="mt-6 w-full bg-orange-600 text-white py-3 text-lg font-medium hover:bg-orange-700 transition"
        >
          Place Order
        </button>
      </div>
    </div>
    </div>
  );
};

export default Checkout;
