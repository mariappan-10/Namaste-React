import { useState, useContext } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");
  const logo = new URL("../../assets/app_logo.png", import.meta.url);
  const onlineStatus = useOnlineStatus();
  const { user } = useContext(UserContext);

  const cartItems = useSelector((store) => store.cart.items);

  return (
    <div className="flex justify-between items-center bg-white shadow-md px-8 py-3 sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <Link to="/">
          <img
            className="w-16 h-16 hover:scale-105 transition-transform"
            src={logo.href}
            alt="App Logo"
          />
        </Link>
      </div>
      <div>
        <ul className="flex items-center space-x-8">
          <li className="flex items-center gap-2 text-sm text-gray-600">
            <span className={onlineStatus ? "text-green-500" : "text-red-500"}>
              ●
            </span>
            {onlineStatus ? "Online" : "Offline"}
          </li>
          <li className="text-gray-700 hover:text-swiggy-orange font-medium transition-colors">
            <Link to="/">Home</Link>
          </li>
          <li className="text-gray-700 hover:text-swiggy-orange font-medium transition-colors">
            <Link to="/about">About</Link>
          </li>
          <li className="text-gray-700 hover:text-swiggy-orange font-medium transition-colors">
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link
              to="/cart"
              className="text-gray-700 hover:text-swiggy-orange font-medium transition-colors"
            >
              Cart{cartItems.length > 0 ? ` (${cartItems.length})` : ""}
            </Link>
          </li>
          <li className="text-gray-700 hover:text-swiggy-orange font-medium transition-colors">
            <Link to="/grocery">Grocery</Link>
          </li>
          <li className="px-4 font-bold">{user.name}</li>
          <button
            className="px-6 py-2 bg-swiggy-orange hover:bg-swiggy-dark-orange text-white rounded-lg font-semibold transition-colors shadow-sm hover:shadow-md"
            onClick={() => {
              btnName === "Login" ? setBtnName("Logout") : setBtnName("Login");
            }}
          >
            {btnName}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
