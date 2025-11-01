import { useState, useRef, useEffect } from "react";
import { Sparkles, User, LogOut } from "lucide-react";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 bg-gray-800 backdrop-blur-md border-b border-border">
      <div className="w-screen mx-4 flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2 ">
            <div className="rounded-lg flex items-center justify-center shadow-sm">
              <Sparkles className="text-white" />
            </div>
            <span className="text-xl text-white bg-clip-text font-extrabold">
              Lovable
            </span>
          </div>
          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 text-sm text-white ">
            <a
              href="#examples"
              className="hover:text-foreground transition-colors"
            >
              Examples
            </a>
            <a href="#docs" className="hover:text-foreground transition-colors">
              Docs
            </a>
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4 relative" ref={dropdownRef}>
          {/* Profile Circle */}
          <div
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-9 h-9 rounded-full bg-linear-to-br from-blue-400 to-purple-500 text-white flex items-center justify-center cursor-pointer select-none"
          >
            <span className="text-sm font-medium">TG</span>
          </div>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className="absolute right-0 top-12 bg-card border border-border rounded-lg shadow-lg w-40 py-2 animate-fade-in">
              <button className="w-full flex items-center px-3 py-2 text-sm text-left hover:bg-accent transition">
                <User className="w-4 h-4 mr-2" /> Profile
              </button>
              <hr className="border-border" />
              <button className="w-full flex items-center px-3 py-2 text-sm text-left text-red-500 hover:bg-accent transition">
                <LogOut className="w-4 h-4 mr-2" /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
