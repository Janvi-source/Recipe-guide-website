import React from "react";
import { Link } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

const Navbar = () => (
  <div className="navbar flex justify-between items-center p-4 bg-white shadow-md">
    <div className="logo text-2xl font-bold font-[Pacifico] text-green-600">
      Recipe Delight
    </div>
    <div className="nav-links flex gap-6 text-gray-700">
      <Link to="/" className="hover:scale-110 transition">Home 🏠</Link>
      <Link to="/recipes" className="hover:scale-110 transition">Recipes 🍴</Link>
      <Link to="/health" className="hover:scale-110 transition">Health 🏥</Link>
      <Link to="/about" className="hover:scale-110 transition">About Us 👥</Link>

      <SignedOut>
        <SignInButton mode="modal">
          <button className="hover:scale-110 transition">Login 🔒</button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <UserButton afterSignOutUrl="/" />
      </SignedIn>
    </div>
  </div>
);

export default Navbar;
