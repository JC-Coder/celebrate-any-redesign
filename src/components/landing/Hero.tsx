import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { cn } from "../../lib/utils";
import { useState, useEffect } from "react";

const CARDS = [
  {
    id: 1,
    to: "Honour",
    from: "@hacksultan",
    amount: "$50.00",
    message: "Happy Birthday!",
    gradient: "from-primary to-pink-500",
    bg: "bg-linear-to-br from-indigo-50 to-pink-50",
    rotate: -6
  },
  {
    id: 2,
    to: "Sarah",
    from: "@jessica",
    amount: "$100.00",
    message: "Congrats on the new job! 🚀",
    gradient: "from-blue-500 to-cyan-400",
    bg: "bg-linear-to-br from-blue-50 to-cyan-50",
    rotate: 6
  },
  {
    id: 3,
    to: "Mom",
    from: "@david",
    amount: "$200.00",
    message: "Love you always ❤️",
    gradient: "from-amber-400 to-orange-500",
    bg: "bg-linear-to-br from-amber-50 to-orange-50",
    rotate: -3
  }
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CARDS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentCard = CARDS[index];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white pt-32 lg:pt-0 pb-20 lg:pb-0">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[100px]" />
      </div>

      <div className="container px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-semibold mb-6 border border-primary/10">
            ✨ Make every moment special
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight text-gray-900">
            The <span className="text-gradient">Magical Way</span> to Celebrate
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Design beautiful, personalized digital cards. Send cash gifts, create wishlists, and shop from trusted vendors.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
                to="/"
                className="px-8 py-4 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-all hover:scale-105 shadow-xl"
            >
                Create Your Card
            </Link>
            <Link
                to="/"
                className="px-8 py-4 rounded-full bg-white text-gray-900 border border-gray-200 font-semibold hover:bg-gray-50 transition-all hover:scale-105"
            >
                Join Vendor Waitlist
            </Link>
          </div>
        </motion.div>

        {/* Visual Content - Floating Card */}
        <div className="relative h-[500px] w-full flex items-center justify-center">
             <div className="relative w-full max-w-md h-[400px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentCard.id}
                        initial={{ opacity: 0, scale: 0.8, rotate: currentCard.rotate - 10, y: 50 }}
                        animate={{ opacity: 1, scale: 1, rotate: currentCard.rotate, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, rotate: currentCard.rotate + 10, y: -50 }}
                        transition={{ duration: 0.6, ease: "backOut" }}
                        className="absolute inset-0 z-10"
                    >
                         {/* The "Card" Mockup */}
                         <div className="glass p-6 rounded-3xl shadow-2xl relative overflow-hidden border border-white/60 h-full flex flex-col">
                            <div className="absolute top-0 right-0 p-4 opacity-50">
                                <div className={cn("w-16 h-16 rounded-full bg-gradient-to-tr blur-xl", currentCard.gradient)} />
                            </div>

                            <div className={cn("flex-1 rounded-2xl overflow-hidden relative group mb-0", currentCard.bg)}>
                                 <div className="absolute inset-0 flex items-center justify-center">
                                    <h3 className="font-display text-4xl text-gray-900/10 font-bold rotate-[-10deg] text-center px-4">
                                        {currentCard.message}
                                    </h3>
                                 </div>
                                 <div className="absolute bottom-0 left-0 w-full p-6 bg-white/90 backdrop-blur-sm">
                                    <p className="font-display text-xl font-bold text-gray-800 mb-1">To: {currentCard.to}</p>
                                    <p className="text-sm text-gray-500">From: {currentCard.from}</p>
                                    <div className="mt-3 flex items-center gap-2">
                                        <span className="text-2xl">🎁</span>
                                        <span className={cn("font-bold text-transparent bg-clip-text bg-gradient-to-r", currentCard.gradient)}>
                                            {currentCard.amount}
                                        </span>
                                    </div>
                                 </div>
                            </div>
                         </div>
                    </motion.div>
                </AnimatePresence>

                 {/* Decors */}
                 <motion.div 
                    animate={{ y: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-300 rounded-full blur-[40px] opacity-60 z-[-1]"
                 />
                 <motion.div 
                    animate={{ y: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                    className="absolute -bottom-5 -left-5 w-32 h-32 bg-pink-400 rounded-full blur-[50px] opacity-40 z-[-1]"
                 />
             </div>
        </div>
      </div>
    </section>
  );
}
