import { Link } from "@tanstack/react-router";
import { cn } from "../../lib/utils";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className={cn(
        "max-w-7xl mx-auto flex items-center justify-between",
        "bg-white/70 backdrop-blur-xl border border-white/40",
        "rounded-full px-6 py-3 shadow-sm transition-all duration-300",
        "hover:shadow-md hover:bg-white/80"
      )}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display font-bold text-xl tracking-tight text-gray-900">
            Celebrate Anyday<span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-sans font-medium text-sm text-gray-600">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <Link to="/vendors" className="hover:text-primary transition-colors">Vendors</Link>
          <Link to="/wishlists" className="hover:text-primary transition-colors">Wishlists</Link>
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden md:block text-sm font-medium text-gray-700 hover:text-primary transition-colors">
            Login
          </Link>
          <Link 
            to="/signup" 
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-semibold text-white",
              "bg-linear-to-r from-primary to-pink-500",
              "hover:opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            )}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
