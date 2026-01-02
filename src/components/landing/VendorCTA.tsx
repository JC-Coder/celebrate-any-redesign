import { Link } from "@tanstack/react-router";

export default function VendorCTA() {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="container px-6 mx-auto text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Are you a vendor or gift creator?
          </h2>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed">
            Join our marketplace and showcase your unique gifts, handmade crafts, or services to celebrate life's special moments. Be part of making every celebration extraordinary!
          </p>
          <Link 
            to="/" 
            className="inline-block px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-all hover:scale-105 shadow-xl"
          >
            Join Vendor Waitlist →
          </Link>
        </div>
      </div>
    </section>
  );
}
