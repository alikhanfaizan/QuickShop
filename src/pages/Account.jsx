import React from "react";

const AccountPage = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      {/* Breadcrumb + Welcome */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6">
        <p className="text-gray-500">
          Home <span className="mx-2">/</span>
          <span className="font-medium">My Account</span>
        </p>
        <p className="text-gray-700">
          Welcome! <span className="text-[#F54A00] font-medium">Md Rimel</span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full lg:w-1/4">
          <h3 className="text-gray-800 font-semibold mb-4">Manage My Account</h3>
          <ul className="mb-6 space-y-2">
            <li className="text-[#F54A00] font-medium cursor-pointer">My Profile</li>
            <li className="text-gray-600 cursor-pointer hover:text-[#F54A00]">
              Address Book
            </li>
            <li className="text-gray-600 cursor-pointer hover:text-[#F54A00]">
              My Payment Options
            </li>
          </ul>
          <h3 className="text-gray-800 font-semibold mb-4">My Orders</h3>
          <ul className="mb-6 space-y-2">
            <li className="text-gray-600 cursor-pointer hover:text-[#F54A00]">
              My Returns
            </li>
            <li className="text-gray-600 cursor-pointer hover:text-[#F54A00]">
              My Cancellations
            </li>
          </ul>
          <h3 className="text-gray-800 font-semibold mb-4">My Wishlist</h3>
        </div>

        {/* Profile Form */}
        <div className="w-full lg:w-3/4 bg-white">
          <h2 className="text-lg font-semibold text-[#F54A00] mb-6">
            Edit Your Profile
          </h2>

          <form className="space-y-6">
            {/* First + Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-800 mb-2">First Name</label>
                <input
                  type="text"
                  defaultValue="Md"
                  className="w-full p-3 rounded-md bg-gray-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-800 mb-2">Last Name</label>
                <input
                  type="text"
                  defaultValue="Rimel"
                  className="w-full p-3 rounded-md bg-gray-100 outline-none"
                />
              </div>
            </div>

            {/* Email + Address */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-800 mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="rimel1111@gmail.com"
                  className="w-full p-3 rounded-md bg-gray-100 outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-800 mb-2">Address</label>
                <input
                  type="text"
                  defaultValue="Kingston, 5236, United State"
                  className="w-full p-3 rounded-md bg-gray-100 outline-none"
                />
              </div>
            </div>

            {/* Password Change */}
            <div>
              <label className="block text-gray-800 mb-3">Password Changes</label>
              <input
                type="password"
                placeholder="Current Password"
                className="w-full mb-4 p-3 rounded-md bg-gray-100 outline-none"
              />
              <input
                type="password"
                placeholder="New Password"
                className="w-full mb-4 p-3 rounded-md bg-gray-100 outline-none"
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                className="w-full p-3 rounded-md bg-gray-100 outline-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-4">
              <button
                type="button"
                className="px-6 py-3 border rounded-md text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-[#F54A00] text-white rounded-md font-semibold hover:bg-[#d83d00]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
