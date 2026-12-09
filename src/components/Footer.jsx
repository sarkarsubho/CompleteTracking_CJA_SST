import React, { useContext } from "react";
import { GlobalContext } from "../App";

const Footer = () => {
  const { cookieBannerVisible, setCookieBannerVisible } =
    useContext(GlobalContext);
  return (
    <div>
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between">
            <div className="w-full md:w-1/3 mb-4 md:mb-0">
              <h2 className="text-xl font-bold mb-2">Company Logo</h2>
              <p className="text-gray-400">
                We are a leading company in providing quality products and
                services to our customers.
              </p>
            </div>
            <div className="w-full md:w-1/3 mb-4 md:mb-0">
              <h2 className="text-xl font-bold mb-2">Follow Us</h2>
              <ul className="flex space-x-4">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/3">
              <h2 className="text-xl font-bold mb-2">Legal</h2>
              <ul>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white"
                    onClick={() => setCookieBannerVisible(true)}
                  >
                    Manage Cookies
                  </a>
                </li>
                <button className="cookie-settings" type="button">
                  Cookie settings
                </button>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
