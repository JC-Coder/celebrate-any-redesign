import { Link } from "@tanstack/react-router";

export default function Footer() {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="font-display font-bold text-2xl tracking-tight text-gray-900 block mb-4">
              Celebrate Anyday<span className="text-primary">.</span>
            </span>
            <p className="text-gray-500 text-sm leading-relaxed">
              Making every occasion special with thoughtful gift-giving, curated vendors, and magical moments.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/gift" className="hover:text-primary">Send a Gift</Link></li>
              <li><Link to="/wishlist" className="hover:text-primary">Create Wishlist</Link></li>
              <li><Link to="/vendors" className="hover:text-primary">Browse Vendors</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
              <li><Link to="/careers" className="hover:text-primary">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4">Join the Magic</h4>
            <p className="text-sm text-gray-500 mb-4">
              Sign up for our newsletter to get celebration ideas and vendor spotlight.
            </p>
            {/* Simple Subscribe Form */}
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-primary bg-white"
              />
              <button className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2025 Celebrate AnyDay. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-600">Privacy</a>
            <a href="#" className="hover:text-gray-600">Terms</a>
            <a href="#" className="hover:text-gray-600">Twitter</a>
            <a href="#" className="hover:text-gray-600">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
