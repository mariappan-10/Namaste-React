import { useState } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");
  const logo = new URL("../../assets/app_logo.png", import.meta.url);
  const onlineStatus = useOnlineStatus();

  return (
    <div className="flex justify-between bg-orange-100 shadow-lg mb-2 font-bold text-lg">
      <div className="logo-container">
        <header>
          <img className="w-40" src={logo.href} alt="App Logo" />
        </header>
      </div>
      <div>
        <ul className="flex m-4 p-4 space-x-7 align-items-center">
          <li>{onlineStatus ? "🟢 Online" : "🔴 Offline"}</li>
          <li className="font-bold text-lg">
            <Link to="/">Home</Link>
          </li>
          <li className="font-bold text-lg">
            <Link to="/about">About</Link>
          </li>
          <li className="font-bold text-lg">
            <Link to="/contact"> Contact</Link>
          </li>
          <li className="font-bold text-lg">
            <Link to="/grocery"> Grocery</Link>
          </li>
          <button
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:shadow-lg hover:cursor-pointer"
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
