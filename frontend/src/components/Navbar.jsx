import React, { useState, useEffect } from "react";
import { Link } from "react-router";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { title: "Work", href: "#projects" },
    { title: "Stack", href: "#stack" },
    { title: "Journey", href: "#journey" },
    { title: "Contact me", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-100">
      {/* Background */}
      <div
        className={`absolute inset-0 bg-white/75 backdrop-blur-[15px] shadow-md transition-opacity duration-500 ease-out-cubic ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      ></div>

      {/* Content */}
      <div className="relative max-w-[1200px] mx-auto px-5">
        <div className="flex items-center justify-between py-4">
          <h2 className="text-2xl font-bold">Sachin.</h2>

          {/* Desktop Menu */}
          <ul className="hidden sm:flex items-center gap-10 text-lg font-medium text-gray-700">
            {links.map((link) => (
              <li key={link.title}>
                <a
                  href={link.href}
                  className="hover:text-gray-950 transition-colors"
                >
                  {link.title}
                </a>
              </li>
            ))}
            <li>
              <Link to="https://drive.google.com/uc?export=download&id=1A1SIOf45XAo38MqS_cvJYTSVN65k8m9D">
                <button className="bg-blue-400 text-white px-7 py-3 rounded-lg hover:bg-blue-600 transition-colors">
                  Get Resume
                </button>
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="sm:hidden p-2">
            <svg width="20" height="20" fill="none">
              <path stroke="#0F0C0C" strokeWidth="2" d="M3 6h14M3 14h14"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
