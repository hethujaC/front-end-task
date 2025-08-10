import LogoIcon from "../assets/Logo.png";
import { useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);

  const toggleNav = () => setNavOpen(!navOpen);

  return (
    <nav className="bg-violet-700 text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
        <img src={LogoIcon} alt="" className="" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          <li>SERVICES</li>
          <li>ABOUT US</li>
          <li>CONTACT US</li>
          <li>CAREERS</li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={toggleNav}>
          {navOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {navOpen && (
        <div className="md:hidden bg-white text-black px-4 py-6 space-y-4">
          <p>Home</p>
          <p>Services</p>
          <p>About Us</p>
          <p>Contact Us</p>
          <p>Careers</p>
        </div>
      )}
    </nav>
  );
}
