// components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/", name: "Course Home" },
    { path: "/lecturer", name: "Lecturer" },
    { path: "/assignments", name: "Assignments" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-[#e8e8e8]/10 backdrop-blur-md shadow-sm" : "bg-[#efefef]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div>
            <h1 className="font-bold text-lg">
              SWE112 2025/2026
            </h1>

            <p className="text-xs font-light text-gray-500">
              Unofficial student-created informational website
            </p>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to={"/"}
              className={`relative px-5 py-2 text-sm font-medium transition-all duration-300 rounded-lg text-[#5a5a5a] hover:text-[#2a2a2a] hover:bg-[#e0e0e0]
              ${location.pathname === "/" ? "hidden" : ""}`}
            >
              Course Home
            </Link>
            <Link
              to={"lecturer"}
              className={`relative px-5 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                location.pathname.includes("lecturer")
                  ? "text-[#2a2a2a] bg-[#d8d8d8]"
                  : "text-[#5a5a5a] hover:text-[#2a2a2a] hover:bg-[#e0e0e0]"
              } `}
            >
              Lecturer
              {location.pathname.includes("lecturer") && (
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-10 h-0.5 bg-[#7a7a7a] rounded-full"></span>
              )}
            </Link>
            <Link
              to={"assignments"}
              className={`relative px-5 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                location.pathname.includes("assignments")
                  ? "text-[#2a2a2a] bg-[#d8d8d8]"
                  : "text-[#5a5a5a] hover:text-[#2a2a2a] hover:bg-[#e0e0e0]"
              } `}
            >
              Assignments
              {location.pathname.includes("assignments") && (
                <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-10 h-0.5 bg-[#7a7a7a] rounded-full"></span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            aria-label="Toggle navigation menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#4a4a4a] focus:outline-none p-2 rounded-lg hover:bg-[#e0e0e0] transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#c8c8c8] animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-medium rounded-lg mb-1 ${
                  location.pathname === link.path
                    ? "text-[#2a2a2a] bg-[#d8d8d8]"
                    : "text-[#5a5a5a] hover:text-[#2a2a2a] hover:bg-[#e0e0e0]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
