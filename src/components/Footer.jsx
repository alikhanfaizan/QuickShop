import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import qr from "../assets/Qr Code.png";
import appstore from "../assets/appstore.png";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-4 sm:px-6 md:px-16 py-10 text-sm sm:text-base">
      {/* Main Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
        {/* Column 1: QuickShop */}
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4">QuickShop</h3>
          <p className="mb-1 text-sm sm:text-base">Subscribe</p>
          <p className="mb-4 text-xs sm:text-sm text-white">
            Get 10% off your first order
          </p>
          <div className="flex flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 text-xs sm:text-sm text-black rounded-md sm:rounded-l-md sm:rounded-r-none mb-2 sm:mb-0 focus:outline-none"
            />
            <button className="bg-white text-black px-4 py-2 text-xs sm:text-sm font-medium rounded-md sm:rounded-l-none sm:rounded-r-md">
              →
            </button>
          </div>
        </div>

        {/* Column 2: Support */}
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4">Support</h3>
          <p className="text-xs sm:text-sm text-gray-400">
            111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.
          </p>
          <p className="mt-2 text-xs sm:text-sm text-white">exclusive@gmail.com</p>
          <p className="mt-2 text-xs sm:text-sm text-white">+88015-88888-9999</p>
        </div>

        {/* Column 3: Account */}
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4">Account</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-white">
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>

        {/* Column 4: Quick Link */}
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4">Quick Link</h3>
          <ul className="space-y-2 text-xs sm:text-sm text-white">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Column 5: App & Social */}
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4">Download App</h3>
          <p className="text-xs sm:text-sm text-white mb-2">
            Save $3 with App New User Only
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4 mb-4">
            <img src={qr} alt="QR Code" className="w-20 h-20 bg-white" />
            <div className="flex flex-col gap-2">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-8"
              />
              <img src={appstore} alt="App Store" className="h-8" />
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 text-white text-base sm:text-lg">
            <FaFacebookF className="cursor-pointer hover:text-[#F54A00]" />
            <FaTwitter className="cursor-pointer hover:text-[#F54A00]" />
            <FaInstagram className="cursor-pointer hover:text-[#F54A00]" />
            <FaLinkedinIn className="cursor-pointer hover:text-[#F54A00]" />
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-xs sm:text-sm text-gray-500">
        © Copyright Rimel 2022. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
