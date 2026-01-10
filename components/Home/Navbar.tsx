"use client";

import { useEffect, useState } from "react";
import { Search, X, Menu, Bell } from "lucide-react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Discover", href: "/Discover" },
    { name: "Release", href: "/Release" },
    { name: "AnimeList", href: "#" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-bg-tertiary/80 backdrop-blur-md border-white/5 shadow-2xl"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN BAR */}
        <div className="relative flex items-center h-16">
          {/* LEFT — LOGO */}
          <div className="flex-1 flex items-center">
            <div className="w-14 h-14 ml-4 md:w-16 md:h-16 flex items-center justify-center">
              <img
                src="/icon.svg"
                alt="Logo"
                className="absolute w-30 h-30 md:w-36 md:h-36 ml-2 max-w-none transition-transform duration-300 hover:scale-110 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              />
            </div>
          </div>

          {/* CENTER — NAV LINKS */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium text-gray-300 hover:text-white transition-colors relative group ${
                    isActive ? "text-white" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full
            ${isActive ? "w-full" : "w-0 group-hover:w-full"}
          `}
                  />
                </a>
              );
            })}
          </div>

          {/* RIGHT — ACTIONS */}
          <div className="ml-auto flex items-center gap-3">
            {/* SEARCH */}
            <div className="relative flex items-center">
              <div
                className={`flex items-center overflow-hidden transition-all duration-300 ${
                  isSearchOpen ? "w-64 opacity-100 mr-2" : "w-0 opacity-0"
                }`}
              >
                <form className="w-full flex items-center bg-white/10 border border-white/10 rounded-full px-3 py-1.5">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search anime..."
                    className="bg-transparent text-sm text-white placeholder-gray-400 outline-none w-full px-2"
                  />
                </form>
              </div>

              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-gray-300 hover:text-white p-2 rounded-full hover:bg-white/10"
              >
                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
            </div>

            {/* NOTIFICATION */}
            <button className="hidden sm:block text-gray-300 hover:text-white p-2 rounded-full hover:bg-white/10 relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            </button>

            {/* AVATAR */}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold cursor-pointer hover:ring-2 hover:ring-white/50 transition-all">
              A
            </div>

            {/* MOBILE MENU */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-gray-300 hover:text-white p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAV */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-1 bg-bg-tertiary/90 backdrop-blur-xl border-b border-white/10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-md"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
